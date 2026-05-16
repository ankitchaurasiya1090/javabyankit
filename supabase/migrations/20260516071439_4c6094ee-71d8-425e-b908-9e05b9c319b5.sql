CREATE TABLE public.pro_unlocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  email text,
  utr text NOT NULL,
  amount integer NOT NULL DEFAULT 49,
  status text NOT NULL DEFAULT 'pending',
  note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT pro_unlocks_status_check CHECK (status IN ('pending','approved','rejected')),
  CONSTRAINT pro_unlocks_utr_unique UNIQUE (utr)
);

CREATE INDEX idx_pro_unlocks_user ON public.pro_unlocks(user_id);

ALTER TABLE public.pro_unlocks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own unlocks" ON public.pro_unlocks
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users insert own unlocks" ON public.pro_unlocks
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE TRIGGER set_pro_unlocks_updated_at
  BEFORE UPDATE ON public.pro_unlocks
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();