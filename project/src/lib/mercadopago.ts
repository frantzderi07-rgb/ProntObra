export const MERCADOPAGO_PRO_CHECKOUT_URL = 'https://mpago.la/1mTxxsa';

export function buildProCheckoutUrl(userId: string): string {
  const url = new URL(MERCADOPAGO_PRO_CHECKOUT_URL);
  url.searchParams.set('external_reference', userId);
  return url.toString();
}
