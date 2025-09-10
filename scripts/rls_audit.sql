-- Lista RLS + policies das tabelas críticas
select
  t.tablename,
  t.rowsecurity as rls_enabled,
  p.policyname,
  p.cmd,
  p.permissive,
  p.qual,
  p.with_check
from pg_tables t
left join pg_policies p on p.schemaname = t.schemaname and p.tablename = t.tablename
where t.schemaname = 'public'
  and t.tablename in ('campaigns','campaign_drafts','onboarding','approvals_log')
order by t.tablename, p.policyname;

-- Sanidade: tenta contar linhas visíveis para auth.uid()
-- (rode logada; deve retornar só seus dados)
-- select count(*) from public.campaigns;
-- select count(*) from public.campaign_drafts;
-- select count(*) from public.onboarding;
-- select count(*) from public.approvals_log;