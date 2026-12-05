import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { createClient } from '@supabase/supabase-js';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
  query?: Record<string, string | string[] | undefined>;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

interface MercadoPagoWebhookBody {
  id?: string | number;
  type?: string;
  topic?: string;
  action?: string;
  data?: {
    id?: string | number;
  };
}

interface MercadoPagoPreapproval {
  id: string;
  status?: string;
  external_reference?: string;
  payer_email?: string;
}

interface MercadoPagoAuthorizedPayment {
  id: string;
  preapproval_id?: string;
  external_reference?: string;
  status?: string;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function getHeader(req: VercelRequest, name: string): string {
  const value = req.headers[name.toLowerCase()];
  if (Array.isArray(value)) return value[0] ?? '';
  return typeof value === 'string' ? value : '';
}

function getQueryParam(req: VercelRequest, key: string): string {
  const fromQuery = req.query?.[key];
  if (Array.isArray(fromQuery)) return fromQuery[0] ?? '';
  if (typeof fromQuery === 'string') return fromQuery;

  const url = req.url ?? '';
  const queryStart = url.indexOf('?');
  if (queryStart === -1) return '';
  const params = new URLSearchParams(url.slice(queryStart + 1));
  return params.get(key) ?? '';
}

async function readJsonBody(req: VercelRequest): Promise<MercadoPagoWebhookBody> {
  if (req.body && typeof req.body === 'object') {
    return req.body as MercadoPagoWebhookBody;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as MercadoPagoWebhookBody;
    } catch {
      return {};
    }
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};

  try {
    return JSON.parse(raw) as MercadoPagoWebhookBody;
  } catch {
    return {};
  }
}

function parseSignatureHeader(signatureHeader: string): { ts: string; v1: string } {
  const parts = signatureHeader.split(',');
  let ts = '';
  let v1 = '';

  for (const part of parts) {
    const [rawKey, rawVal] = part.split('=');
    const key = rawKey?.trim();
    const val = rawVal?.trim();
    if (key === 'ts' && val) ts = val;
    if (key === 'v1' && val) v1 = val;
  }

  return { ts, v1 };
}

function verifyMercadoPagoSignature(params: {
  secret: string;
  signatureHeader: string;
  requestId: string;
  dataId: string;
}): boolean {
  const { secret, signatureHeader, requestId, dataId } = params;
  const { ts, v1 } = parseSignatureHeader(signatureHeader);

  if (!ts || !v1 || !requestId || !dataId) {
    return false;
  }

  const normalizedId = /^[a-z0-9]+$/i.test(dataId) ? dataId.toLowerCase() : dataId;
  const manifest = `id:${normalizedId};request-id:${requestId};ts:${ts};`;

  const expectedHash = crypto
    .createHmac('sha256', secret)
    .update(manifest)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedHash, 'hex');
  const receivedBuf = Buffer.from(v1, 'hex');

  if (expectedBuf.length === 0 || expectedBuf.length !== receivedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

async function fetchMercadoPagoJson<T>(url: string, accessToken: string): Promise<T | null> {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const bodyText = await response.text().catch(() => '');
    console.error(`Mercado Pago API error (${response.status}) for ${url}:`, bodyText);
    return null;
  }

  return (await response.json()) as T;
}

function sendJson(res: VercelResponse, statusCode: number, payload: unknown): void {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method Not Allowed' });
    return;
  }

  const webhookSecret = process.env.MERCADOPAGO_WEBHOOK_SECRET;
  const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!webhookSecret || !accessToken || !supabaseUrl || !supabaseServiceKey) {
    console.error('Missing required environment variables for Mercado Pago webhook.');
    sendJson(res, 500, { error: 'Webhook configuration incomplete' });
    return;
  }

  const body = await readJsonBody(req);
  const notificationType =
    body.type || body.topic || getQueryParam(req, 'type') || getQueryParam(req, 'topic');

  const rawDataId =
    getQueryParam(req, 'data.id') ||
    getQueryParam(req, 'id') ||
    (body.data?.id !== undefined ? String(body.data.id) : '') ||
    (body.id !== undefined ? String(body.id) : '');

  const signatureHeader = getHeader(req, 'x-signature');
  const requestId = getHeader(req, 'x-request-id');

  const isValidSignature = verifyMercadoPagoSignature({
    secret: webhookSecret,
    signatureHeader,
    requestId,
    dataId: rawDataId,
  });

  if (!isValidSignature) {
    console.warn('Invalid Mercado Pago webhook signature', { requestId, notificationType });
    sendJson(res, 401, { error: 'Invalid webhook signature' });
    return;
  }

  const isSubscriptionEvent =
    notificationType === 'subscription_preapproval' ||
    notificationType === 'subscription_authorized_payment' ||
    notificationType === 'preapproval';

  if (!isSubscriptionEvent || !rawDataId) {
    sendJson(res, 200, { received: true, ignored: true });
    return;
  }

  try {
    let preapprovalId = rawDataId;

    // Quando o evento for subscription_authorized_payment, o data.id refere-se ao pagamento autorizado.
    // Consultamos /authorized_payments/{id} para obter o preapproval_id correspondente.
    if (notificationType === 'subscription_authorized_payment') {
      const authorizedPayment = await fetchMercadoPagoJson<MercadoPagoAuthorizedPayment>(
        `https://api.mercadopago.com/authorized_payments/${encodeURIComponent(rawDataId)}`,
        accessToken
      );

      if (authorizedPayment?.preapproval_id) {
        preapprovalId = authorizedPayment.preapproval_id;
      }
    }

    const preapproval = await fetchMercadoPagoJson<MercadoPagoPreapproval>(
      `https://api.mercadopago.com/preapproval/${encodeURIComponent(preapprovalId)}`,
      accessToken
    );

    if (!preapproval) {
      sendJson(res, 200, { received: true, status: 'preapproval_not_found' });
      return;
    }

    const externalReference = preapproval.external_reference?.trim() ?? '';
    const mpStatus = preapproval.status?.trim().toLowerCase() ?? '';

    if (!UUID_REGEX.test(externalReference)) {
      console.warn('Webhook preapproval missing valid user UUID in external_reference:', {
        preapprovalId: preapproval.id,
        externalReference,
      });
      sendJson(res, 200, { received: true, skipped: 'invalid_external_reference' });
      return;
    }

    let updatePayload: {
      plan: 'FREE' | 'PLANO_ORCAMENTO_PRO';
      subscription_status: 'active' | 'cancelled' | 'paused';
      mercadopago_preapproval_id: string;
      subscription_updated_at: string;
    } | null = null;

    if (mpStatus === 'authorized') {
      updatePayload = {
        plan: 'PLANO_ORCAMENTO_PRO',
        subscription_status: 'active',
        mercadopago_preapproval_id: preapproval.id,
        subscription_updated_at: new Date().toISOString(),
      };
    } else if (mpStatus === 'cancelled' || mpStatus === 'paused') {
      updatePayload = {
        plan: 'FREE',
        subscription_status: mpStatus,
        mercadopago_preapproval_id: preapproval.id,
        subscription_updated_at: new Date().toISOString(),
      };
    }

    if (updatePayload) {
      const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      });

      const { error: updateError } = await supabaseAdmin
        .from('profiles')
        .update(updatePayload)
        .eq('user_id', externalReference);

      if (updateError) {
        console.error('Supabase admin profile update failed:', updateError);
      }
    }

    sendJson(res, 200, { received: true });
  } catch (error) {
    console.error('Unexpected error processing Mercado Pago webhook:', error);
    sendJson(res, 200, { received: true, error: 'handled_internally' });
  }
}
