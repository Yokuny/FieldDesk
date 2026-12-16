# Site de divulgação — validation

**Slug**: `site-divulgacao` · **Data**: 2026-12-16 · Spec: `.specs/features/site-divulgacao/spec.md` · Design: `design.md`

Tasks T1 a T9 executadas na `main`, uma por commit. O site está pronto para publicar; o projeto na Vercel, o DNS e os
endereços do Google Cloud ficam com o usuário.

## Gate

`pnpm run check` verde em cada task (no fim, 194 arquivos de teste, 1217 testes), `(cd apps/web && pnpm run build)`
quando o web mudou e `pnpm --filter site run build` (9 páginas) quando o site mudou. Durante o trabalho, o CI da `main`
caiu ao baixar a imagem do Mongo do Docker Hub (429 e "authentication required", antes de qualquer passo do código);
a nova execução do último commit (`7ef6a91c`) passou inteira.

## Por requisito

| Requisito | Evidência |
| --- | --- |
| SIT-01 AC-01 | Topo com a frase, "Começar" e "Entrar" levando a `https://app.fielddesk.com.br/auth` (`apps/site/src/components/site-header.tsx`, conferido na árvore da página) |
| SIT-01 AC-02 | Quatro blocos com telas reais do escritório de demonstração local (`seed:demo`): serviços, agenda, financeiro e **notificações**. Divergência: a Automação processual ficou de fora porque o escritório de demonstração não tem consultas ao tribunal e a tela sai zerada |
| SIT-01 AC-03 e AC-04 | "Para quem é" com os três perfis e ilustrações (AD-383); perguntas frequentes com a ilha `FaqList`, aberta e fechada no build de produção |
| SIT-01 AC-05 | Capturas de página inteira em 360 px de todas as páginas, sem rolagem lateral (`scrollWidth` igual à largura); "Começar" no cabeçalho e no topo |
| SIT-02 AC-01 e AC-02 | `apps/site/src/components/plans.unit.test.tsx`: preços mensais, anual por mês e teste lidos de `BILLING_PLAN_CENTS`, e todo "Começar" leva ao cadastro |
| SIT-03 AC-01 | As sete páginas em `apps/site/src/pages/`, com os textos do dicionário de antes; Sobre sem a grade de parceiros. Conferidas em 360 px e 1440 px |
| SIT-03 AC-02 | Rodapé do site a partir de `SITE_FOOTER` (`packages/contracts/src/site.ts`), o mesmo do app |
| SIT-03 AC-03 | `contact-form.unit.test.tsx` (sucesso e erro traduzido). Na tela local, o envio passou pelo repasse `/api` até a API, que respondeu `contact_not_configured` por falta de `CONTACT_EMAIL` no `.env` e a tela mostrou a tradução; o caso de sucesso ficou só no teste |
| SIT-04 AC-01 | `apps/web/src/routes/_public/route.unit.test.tsx`; na tela, os sete links do rodapé do `/auth` local apontam para `https://fielddesk.com.br/<página>` |
| SIT-04 AC-02 | Não feito por decisão do usuário: troca direta, sem redirecionamento (AD-381). `/about` no app local responde "Not Found" |
| SIT-05 AC-01 | Página inicial e `/privacy` no mesmo domínio; o rodapé da inicial linka a privacidade |
| SIT-05 AC-02 | Título, descrição, canonical e Open Graph por página (`apps/site/src/layouts/page.astro`); HTML estático gerado no build, texto sem depender de JavaScript |

## Na tela (local, 2026-12-16)

- Build de produção (`astro preview`): página inicial em 1440 px e todas as páginas em 360 px e 1440 px, sem erro no
  console (só o 404 esperado da página inexistente).
- Servidor de desenvolvimento: Contato pelo repasse até a API local; o primeiro carregamento depois de trocar o
  `astro.config.mjs` dá 504 "Outdated Optimize Dep" até reiniciar o servidor (só em desenvolvimento).
- No celular as telas do sistema aparecem pequenas: são capturas de desktop, que servem como visão geral.
