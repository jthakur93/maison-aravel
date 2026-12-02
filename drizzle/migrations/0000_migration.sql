CREATE TABLE public.shopper_states (
  token uuid PRIMARY KEY,
  bag jsonb NOT NULL DEFAULT '[]'::jsonb,
  wishlist jsonb NOT NULL DEFAULT '[]'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.shopper_states TO service_role;
ALTER TABLE public.shopper_states ENABLE ROW LEVEL SECURITY;
-- No policies: only server code (service role) reads/writes, keyed by the shopper's private browser token.