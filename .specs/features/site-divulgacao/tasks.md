# Site de divulgação — Tasks

**Design**: `.specs/features/site-divulgacao/design.md`. Um commit por task na `main`, gate verde em cada uma:
`pnpm run check`, mais `(cd apps/web && pnpm run build)` quando o web muda e `pnpm --filter site run build` quando o
site muda (a partir da T4).

## Fase A — site pronto, app igual para o visitante

### T1 — Dicionário em `packages/i18n` (SIT-03, D2)
- Criar `packages/i18n` (`@fielddesk/i18n`) com o conteúdo de `apps/web/src/lib/helpers/translate.helper.ts` e o
  teste-guarda, que passa a varrer `apps/web/src` e `apps/site/src` (este último ignorado enquanto não existe).
- Trocar todos os imports do web; apagar o arquivo antigo. Atualizar `apps/web/CLAUDE.md`, `AGENTS.md` (caminho do
  dicionário) e `.agents/skills/fielddesk-web-standards/references/i18n-dates.md`.
- Gate: `pnpm run check` + build do web.

### T2 — Identidade visual em `packages/ui` (D3)
- `theme.css` → `packages/ui/src/theme.css` (export `./theme.css`), `@font-face` fica no `apps/web/src/index.css`.
- `field-desk-mark.tsx` e `faq-list.tsx` → `packages/ui/src/components/`; apagar `packages/ui/src/styles.css`.
- `packages/ui/README.md` atualizado.
- Gate: `pnpm run check` + build do web; conferir no navegador que o app abre igual (tema e marca).

### T3 — Endereços e rodapé no contrato (D5)
- `packages/contracts/src/site.ts`: `SITE_URL`, `APP_URL`, `SITE_FOOTER`; teste unitário dos sete caminhos.
- Gate: `pnpm run check`.

### T4 — Esqueleto do `apps/site` (D1, D7, D8)
- `package.json` (Astro 6.4.8, `@astrojs/react` 5.0.7, Tailwind 4, `@fontsource-variable/geist{,-mono}`),
  `astro.config.mjs` (estático, React, Tailwind, proxy `/api` local), `tsconfig.json`, `vercel.json`, `src/styles/site.css`.
- Layout `page.astro` (título, descrição, cabeçalho com marca, Entrar e Começar, rodapé de `SITE_FOOTER`), `404.astro`.
- CI com `pnpm --filter site run build`; `AGENTS.md` (gate e mapa do monorepo) e `apps/site/README.md`.
- `.claude/launch.json` com o `astro dev` do site para a conferência.
- Gate: `pnpm run check` + build do site.

### T5 — Páginas migradas no site (SIT-03)
- `/about` (sem parceiros), `/news`, `/security`, `/support`, `/terms`, `/privacy` com o molde de documento do site.
- `/contact` com o formulário como ilha, enviando para `/api/contact`; erro traduzido por `t()`.
- Testes do site: rodapé, Sobre sem parceiros, aviso dos Termos, envio do Contato (simulado).
- Gate: `pnpm run check` + build do site.

### T6 — Página de apresentação (SIT-01, SIT-02, SIT-05)
- Seções do design, textos novos no dicionário (primeira versão para revisão do usuário e da perita, AD-308).
- Planos: preços de `BILLING_PLAN_CENTS`, nomes e benefícios do dicionário; teste que confere os valores do contrato.
- Gate: `pnpm run check` + build do site.

### T7 — Imagens das telas (SIT-01 AC-02)
- `seed:demo` no banco local; capturas pelo navegador do app; `.webp` em `apps/site/public/screens/`.
- Gate: build do site.

### T7b — Imagens geradas para a página (D9)
- Prompt base de estilo; gerar pelo MCP da ElevenLabs as imagens do topo, do problema, dos três perfis e da chamada
  final; escolher a variação; `.webp` em `apps/site/public/images/`; `alt` no dicionário; `docs/partners.md`.
- Gate: build do site.

### T8 — Conferência no navegador
- Site em 360 px e no computador: início e as sete páginas, envio do contato contra a API local (`MAIL_PROVIDER=log`).

## Fase B — troca no app (só depois de `https://fielddesk.com.br` responder)

### T9 — App aponta para o site (SIT-04)
- `PublicFooter` com `SITE_FOOTER` e `SITE_URL`; `billing-faq.tsx` para `SITE_URL/contact`.
- Redirecionamentos no `vercel.json` da raiz.
- Remover rotas, componentes, `partners` e chaves listados em "O que sai do app"; ajustar `route.unit.test.tsx`.
- Gate: `pnpm run check` + build do web; conferir no navegador o rodapé do app levando ao site.

### T10 — Registro
- `docs/features/site-divulgacao/feature.md`, `docs/features/paginas-publicas/feature.md` (páginas foram para o site),
  `docs/roadmap.md`, ADs de propostas para ativas, `pnpm docs:sync`.

## Com o usuário

- Criar o projeto na Vercel (passo a passo na entrega) e o DNS no registro.br (A da raiz, CNAME do `www`, sem tocar no
  TXT `google-site-verification`).
- Depois da fase B: página inicial, privacidade e termos do Google na raiz e "Verificar marca".
