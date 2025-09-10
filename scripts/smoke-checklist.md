# Smoke Test (MVP)

## Pré-deploy
- [ ] Rodar `scripts/rls_audit.sql` no Supabase (SQL Editor) e confirmar:
  - [ ] RLS habilitado: campaigns, campaign_drafts, onboarding, approvals_log
  - [ ] Policies de select/insert/update conforme definido
- [ ] Conferir `.env` de produção na Vercel:
  - [ ] NEXT_PUBLIC_SUPABASE_URL
  - [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY
  - [ ] NEXT_PUBLIC_SITE_URL (ex.: https://seuapp.vercel.app)

## Pós-deploy
1) **Login**
   - [ ] Acessar `/login` e autenticar
   - [ ] Visitar `/api/health` → `{"ok":true,"auth":true,...}`

2) **Campanhas**
   - [ ] Criar “Nova campanha” → redireciona para `/campaigns/{id}/edit`
   - [ ] Digitar título/brief → autosave OK (sem travar)
   - [ ] Duplicar → item novo aparece na listagem
   - [ ] Arquivar → status muda para `archived`

3) **Aprovações**
   - [ ] Enviar rascunho para aprovação (`submitted`)
   - [ ] Aprovar com comentário → vira `approved` e aparece no histórico
   - [ ] Rejeitar com comentário → vira `rejected` + histórico

4) **Onboarding**
   - [ ] Preencher 4 etapas → Dashboard mostra “Concluído”
   - [ ] Recomeçar onboarding → volta para “Pendente”

5) **Relatórios**
   - [ ] KPIs carregam (últimos 30 dias / todos os tempos)
   - [ ] Export CSV baixa arquivo com colunas esperadas

6) **Navegação & Proteção**
   - [ ] Rotas em `(protected)` pedem login se deslogada
   - [ ] Botão “Sair” encerra sessão e redireciona

Observações:
- Se `/api/health` retorna `auth:false`, checar cookies/domínio na Vercel (configurar domínio do site em NEXT_PUBLIC_SITE_URL).