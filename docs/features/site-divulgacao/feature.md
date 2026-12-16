---
feature: Site de divulgação na raiz do domínio
slug: site-divulgacao
descricao: A raiz fielddesk.com.br apresenta o Field Desk, mostra planos e leva ao cadastro; as páginas públicas saem do app para o site
data: 2026-12-15
status: planejado
areas: [apps/site, apps/web, apps/api, packages/contracts, packages/ui]
decisoes: [AD-308, AD-339, AD-363, AD-377, AD-378, AD-379, AD-380, AD-381, AD-382, AD-383]
spec: [.specs/features/site-divulgacao]
---

# Site de divulgação na raiz do domínio

**Status**: planejado · **Atualizado**: 2026-12-16 · **Áreas**: `apps/site`, `apps/web`, `apps/api`, `packages/contracts`, `packages/ui`

> Documento vivo. A intenção está em `.specs/features/site-divulgacao/spec.md`.
> Correlação com o git: `git log --oneline -i --grep='site-divulgacao'`.

## O que foi feito

- Spec escrita, sem código: página de apresentação estática na raiz, planos do contrato, "Começar" levando ao cadastro,
  páginas públicas migrando do app para o site e o rodapé do app apontando para elas.

## Por que

A raiz `fielddesk.com.br` não abre, e a verificação de marca do Google (`google-agenda`) pede página inicial pública no
domínio que descreva o app e linke a privacidade. O site também é a vitrine que faltava para quem ainda não usa o
sistema.

## Como

Sem código ainda. Design em `.specs/features/site-divulgacao/design.md` (Astro 6 estático, dicionário e tema em pacotes, contato pelo repasse `/api`, troca no app em duas fases) e tasks em `tasks.md`, aprovados em 2026-12-16.

## Como testar

A definir no design.

## Pendências

- [x] 2026-12-15 — Usuário aceitou os padrões das perguntas 1 a 8 da spec.
- [x] 2026-12-16 — Agente: `design.md` e `tasks.md` escritos (AD-377 a AD-381 propostas).
- [x] 2026-12-16 — Usuário aprovou o design, pedindo a troca direta, sem fases nem redirecionamentos.

## Histórico

- 2026-12-16 — Usuário aprovou o design e pediu a troca direta: sem fases e sem redirecionar os endereços antigos do app (MVP sem usuário real; diverge da resposta 1 da spec). As fontes vão para o `packages/ui` com o tema, sem segunda forma de carregá-las. ADs ativas.
- 2026-12-16 — Usuário recusou a narração (AD-382 superada): a página de apresentação usa ilustrações geradas pelo MCP da ElevenLabs no topo, no problema, nos perfis e na chamada final, e as capturas reais seguem nos blocos do sistema (D9, AD-383 proposta).
- 2026-12-16 — ElevenLabs no harness (plugin no usuário e no `.claude/settings.json`, servidor no `.vscode/mcp.json`, skill `fielddesk-mcp`) e, no design, a narração da apresentação gerada uma vez e versionada (D9, AD-382 proposta).
- 2026-12-16 — Design e tasks. Divergências da spec: o contato vai pelo repasse `/api` da Vercel em vez de CORS na API (AD-380) e "Começar" leva ao `/auth` comum, que não tem modo de criar conta. Astro 7 recusado pelo Vite travado em 7 (AD-377).
- 2026-12-15 — Usuário aceitou os padrões das perguntas 1 a 8 (a spec congelada segue com a coluna "Padrão proposto"; vale este registro). Design, tasks e código numa sessão nova.
- 2026-12-15 — Spec escrita. O usuário confirmou a proposta (página única estática, planos do contrato, "Começar" para
  o cadastro, mesmo rodapé) e pediu que o rodapé do app leve às páginas do site.

## Referências

- Spec (congelada): `.specs/features/site-divulgacao/`
- Relacionadas: `paginas-publicas` (páginas que migram), `cadastro-checkout` (planos e cadastro), `google-agenda`
  (verificação de marca), `nome-field-desk` (endereços, AD-363)
