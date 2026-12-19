---
feature: Site de divulgação na raiz do domínio
slug: site-divulgacao
descricao: A raiz fielddesk.com.br apresenta o Field Desk, mostra planos e leva ao cadastro; as páginas públicas saem do app para o site
data: 2026-12-19
status: parcial
areas: [apps/site, apps/web, apps/api, packages/contracts, packages/ui]
decisoes: [AD-308, AD-339, AD-363, AD-377, AD-378, AD-379, AD-380, AD-381, AD-382, AD-383, AD-385, AD-393, AD-396, AD-399, AD-403, AD-406, AD-407]
spec: [.specs/features/site-divulgacao]
---

# Site de divulgação na raiz do domínio

**Status**: parcial · **Atualizado**: 2026-12-19 · **Áreas**: `apps/site`, `apps/web`, `apps/api`, `packages/contracts`, `packages/ui`

> Documento vivo. A intenção está em `.specs/features/site-divulgacao/spec.md`.
> Correlação com o git: `git log --oneline -i --grep='site-divulgacao'`.

## O que foi feito

- `apps/site`: site estático em Astro com ilhas React (AD-377), no ar em `https://fielddesk.com.br` (projeto
  `fielddesk-site` na Vercel, `www` redirecionando para a raiz).
- **Página de apresentação** (`/`): é a da feature `pagina-marketing`, no ar desde 2026-12-18 (AD-399). A primeira versão,
  com capturas de tela e ilustrações, saiu.
- Fotos das páginas Sobre e Segurança, do Unsplash, guardadas no repositório (AD-403).
- **Páginas públicas** que saíram do app para o site, com o mesmo texto: Sobre (sem a grade de parceiros), Novidades,
  Segurança, Suporte, Contato, Termos de uso e Política de privacidade, mais a página 404.
- O rodapé do app (Entrar, convite, planos) leva às páginas do site; as rotas antigas saíram do app, sem
  redirecionamento (AD-381).
- Dicionário (`packages/i18n`, AD-378) e identidade visual com as fontes (`packages/ui`, AD-379) servem o app e o site.

## Por que

A raiz `fielddesk.com.br` não abre, e a verificação de marca do Google (`google-agenda`) pede página inicial pública no
domínio que descreva o app e linke a privacidade. O site também é a vitrine que faltava para quem ainda não usa o
sistema.

## Como

- `apps/site/src/pages/` — uma página `.astro` por endereço; `index.astro` é a apresentação.
- `apps/site/src/layouts/` — `page.astro` (menu, rodapé, título, descrição e Open Graph por página) e
  `document.astro` (molde das páginas de texto) e `legal.astro` (termos e privacidade, com índice das seções).
- `apps/site/src/components/` — `contact-form.tsx` (ilha do Contato), `site-menu.tsx`, `site-footer.astro` e `brand.tsx`;
  as seções da apresentação, com os planos a partir de `BILLING_PLAN_CENTS`, ficam em `home/`.
- `apps/site/public/images/` — a ilustração da página Segurança e as fotos calculadas da apresentação.
- `apps/site/vercel.json` — repasse de `/api/*` para `api.fielddesk.com.br`: o Contato fala com a mesma origem, sem
  CORS (AD-380). Em desenvolvimento o `astro.config.mjs` faz o mesmo para a API local.
- `packages/contracts/src/site.ts` — `SITE_URL`, `APP_URL` e `SITE_FOOTER`, o rodapé comum do app e do site.
- Gate: `pnpm --filter site run build` entra no `pnpm run check` do CI.

## Como testar

- `apps/site/src/components/home/plans.unit.test.tsx` — preços do contrato e "Começar" levando ao cadastro.
- `apps/site/src/components/contact-form.unit.test.tsx` — envio e erro traduzido do Contato.
- `apps/web/src/routes/_public/route.unit.test.tsx` — rodapé do app com os endereços do site.
- `packages/i18n/src/index.unit.test.ts` — chave usada no app e no site (inclusive `.astro`) existe no dicionário.
- Manual: `pnpm --filter site run dev` (porta 14321, com a API local na 18080), abrir cada página em 360 px e no
  desktop e enviar o Contato (com `CONTACT_EMAIL` no `.env` a mensagem aparece no log da API).

## Pendências

- [x] 2026-12-15 — Usuário aceitou os padrões das perguntas 1 a 8 da spec.
- [x] 2026-12-16 — Agente: `design.md` e `tasks.md` escritos (AD-377 a AD-381 propostas).
- [x] 2026-12-16 — Usuário aprovou o design, pedindo a troca direta, sem fases nem redirecionamentos.
- [x] 2026-12-16 — Agente: T1 a T9 (pacotes, site, páginas, apresentação, telas, ilustrações, conferência e registro).
- [x] 2026-12-16 — Usuário: projeto `fielddesk-site` na Vercel e DNS no registro.br; site no ar.
- [x] 2026-12-16 — Usuário: endereços do Google Cloud na raiz e o `www` com 308.
- [x] 2026-12-18 — Página de apresentação refeita a partir do clickup.com e seção de parceiros no ar (`pagina-marketing`).

## Histórico

- 2026-12-19 — Sitemap, `robots.txt`, imagem de prévia, ícones e um endereço só por página (sem barra no fim), no checklist de lançamento; detalhe em `paginas-publicas`. Lighthouse no celular, em produção: 99 de desempenho e 100 nos demais.
- 2026-12-18 — A página de apresentação nova (`pagina-marketing`) entrou no ar, e todas as páginas ganharam o menu fixo, o
  fundo branco e o rodapé em bloco (AD-399). O índice dos termos e da privacidade para abaixo do menu fixo.
- 2026-12-18 — As páginas Início, Segurança, Novidades e Suporte deixam de citar o serviço de pagamento pelo nome (AD-396).
- 2026-12-18 — O logo do cabeçalho e do rodapé passa a ser a placa `field-desk-tab.svg` com o nome ao lado, por escolha do
  usuário (AD-393).
- 2026-12-18 — Logo das páginas no ar trocado pela versão horizontal oficial, no cabeçalho e no rodapé (detalhe em
  `docs/features/pagina-marketing/feature.md`).
- 2026-12-18 — O usuário escolheu o clickup.com como base da página de apresentação. O estudo e a spec da página nova ficam em `pagina-marketing`; esta feature segue com o site em volta dela.
- 2026-12-17 — Textos de serviço em geral (AD-385): título "Seus serviços técnicos, da contratação ao recebimento, num lugar só."; público como Profissional técnico, Trabalho em campo e Equipe do escritório (fotos renomeadas para `professional.webp` e `field.webp`); Sobre com "Para todo serviço técnico" e "Da contratação ao recebimento", sem "perito" na história nem na missão.
- 2026-12-16 — Marca sempre marinho e âmbar (AD-384): o Linho virou o tema padrão do app e do site, e a logo quadrada de 120 px para o Google foi gerada do ícone da aba. As ilustrações e as capturas ainda têm violeta, para o refazer do site.
- 2026-12-16 — `www` passou a redirecionar com 308 e o Branding do Google Cloud aponta para a raiz (inicial, privacidade e termos). O Google pede nova verificação da marca, que espera o texto final da privacidade e dos termos.
- 2026-12-16 — Site no ar em `https://fielddesk.com.br` (Vercel e DNS pelo usuário). Conferido por fora: páginas, 404, imagens e o repasse `/api` chegando à API de produção. O `www` redireciona com 307; fica a troca para 308.
- 2026-12-16 — Usuário reprovou a estética da página de marketing: ficou simples, crua e sem inspiração. Será recriada começando por um modelo base e por um site de referência, e não do zero; antes vem o resto do lançamento. A estrutura técnica do site continua.
- 2026-12-16 — Site implementado (T1 a T9) e conferido em 360 px e no desktop, com o build de produção (prova em `validation.md`), o Contato pela API local e o rodapé do app. Divergências do design: o quarto bloco da apresentação mostra Notificações no lugar da Automação processual, porque o escritório de demonstração não tem consultas ao tribunal e a tela sai zerada; o Contato exige telefone, como já exigia no app.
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
