CREATE INDEX IF NOT EXISTS idx_cron_runs_started_at ON public.cron_runs (started_at DESC);

CREATE OR REPLACE FUNCTION public.prune_operational_logs()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  DELETE FROM public.cron_runs WHERE started_at < now() - interval '14 days';
  DELETE FROM public.integration_events WHERE created_at < now() - interval '14 days';
END;
$$;

REVOKE EXECUTE ON FUNCTION public.prune_operational_logs() FROM public, anon, authenticated;

SELECT cron.schedule('prune-operational-logs', '15 3 * * *', $$select public.prune_operational_logs();$$);