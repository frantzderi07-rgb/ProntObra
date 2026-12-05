-- Suporte à assinatura "Plano Orçamento PRO" via Mercado Pago na tabela public.profiles

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS plan text NOT NULL DEFAULT 'FREE',
  ADD COLUMN IF NOT EXISTS subscription_status text NOT NULL DEFAULT 'inactive',
  ADD COLUMN IF NOT EXISTS mercadopago_preapproval_id text,
  ADD COLUMN IF NOT EXISTS subscription_updated_at timestamptz;

ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_plan_check;

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_plan_check
  CHECK (plan IN ('FREE', 'PLANO_ORCAMENTO_PRO'));

ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_subscription_status_check;

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_subscription_status_check
  CHECK (subscription_status IN ('inactive', 'pending', 'authorized', 'active', 'paused', 'cancelled'));

CREATE INDEX IF NOT EXISTS profiles_plan_status_idx
  ON public.profiles (plan, subscription_status);

-- Segurança: apenas o backend (service_role via webhook) pode alterar colunas de assinatura
GRANT UPDATE (
  plan,
  subscription_status,
  mercadopago_preapproval_id,
  subscription_updated_at
) ON public.profiles TO service_role;
