CREATE TABLE public.sexing_helper_usage (
  user_id uuid NOT NULL,
  usage_day date NOT NULL,
  uses integer NOT NULL DEFAULT 1 CHECK (uses BETWEEN 1 AND 10),
  PRIMARY KEY (user_id, usage_day)
);
GRANT SELECT ON public.sexing_helper_usage TO authenticated;
GRANT ALL ON public.sexing_helper_usage TO service_role;
ALTER TABLE public.sexing_helper_usage ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read own helper usage" ON public.sexing_helper_usage FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE FUNCTION public.claim_sexing_helper_use() RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  caller uuid := auth.uid();
  claimed integer;
BEGIN
  IF caller IS NULL THEN
    RAISE EXCEPTION 'Sign in required' USING ERRCODE = '42501';
  END IF;
  INSERT INTO public.sexing_helper_usage AS usage (user_id, usage_day, uses)
  VALUES (caller, (statement_timestamp() AT TIME ZONE 'UTC')::date, 1)
  ON CONFLICT (user_id, usage_day) DO UPDATE SET uses = usage.uses + 1
  WHERE usage.uses < 10
  RETURNING uses INTO claimed;
  RETURN claimed IS NOT NULL;
END;
$$;
REVOKE ALL ON FUNCTION public.claim_sexing_helper_use() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.claim_sexing_helper_use() TO authenticated;