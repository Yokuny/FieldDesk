# Site de divulgação — Tasks

**Design**: `.specs/features/site-divulgacao/design.md`. Um commit por task na `main`, gate verde em cada uma:
`pnpm run check`, mais `(cd apps/web && pnpm run build)` quando o web muda e `pnpm --filter site run build` quando o
site muda (a partir da T4). Sem fases nem redirecionamentos (AD-381): o MVP não tem usuário real.

### T1 — Dicionário em `packages/i18n` (D2)
- Criar `packages/i18n` (`@fielddesk/i18n`) com o conteúdo de `apps/web/src/lib/helpers/translate.helper.ts` e o
  teste-guarda, que varre os apps que usam o dicionário.
- Trocar todos os imports do web; apagar o arquivo antigo. Atualizar `apps/web/CLAUDE.md`, `AGENTS.md` (caminho do
  dicionário) e as skills que citam o caminho.
- Gate: `pnpm run check` + build do web.

### T2 — Identidade visual em `packages/ui` (D3)
- `theme.css` e as fontes → `packages/ui/src/`, `@font-face` por caminho relativo; sai o preload do `index.html` e o
  `/fonts/` do `sw.js`.
- `field-desk-mark.tsx` e `faq-list.tsx` → `packages/ui/src/components/`; apagar `packages/ui/src/styles.css`.
- `packages/ui/README.md` atualizado.
- Gate: `pnpm run check` + build do web; conferir no navegador que o app abre igual (tema, fonte e marca).

### T3 — Endereços e rodapé no contrato (D5)
- `packages/contracts/src/site.ts`: `SITE_URL`, `APP_URL`, `SITE_FOOTER`.
- `PublicFooter` do app lê `SITE_FOOTER` com `SITE_URL`; `billing-faq.tsx` leva a `SITE_URL/contact`; sai
  `@consts/footer.ts`.
- Gate: `pnpm run check` + build do web.

### T4 — Esqueleto do `apps/site` (D1, D7, D8)
- `package.json`, `astro.config.mjs` (estático, React, Tailwind, proxy `/api` local), `tsconfig.json`, `vercel.json`,
  CSS de entrada.
- Layout (título, descrição, cabeçalho com marca, Entrar e Começar, rodapé de `SITE_FOOTER`), `404`.
- CI com `pnpm --filter site run build`; `AGENTS.md` (gate e mapa do monorepo), `apps/site/README.md`,
  `.claude/launch.json` com o site.
- Gate: `pnpm run check` + build do site.

### T5 — Páginas no site, fora do app (SIT-03, SIT-04)
- `/about` (sem parceiros), `/news`, `/security`, `/support`, `/terms`, `/privacy` e `/contact` (formulário como ilha,
  enviando para `/api/contact`).
- No mesmo commit, sair do app: as sete rotas, `public-document.tsx`, `public-nav.tsx`, `USE_FAQ`, `partners.ts`,
  `apps/web/public/partners/` e as chaves que só a grade de parceiros usava; testes do app ajustados e testes do site.
- Gate: `pnpm run check` + builds do web e do site.

### T6 — Página de apresentação (SIT-01, SIT-02, SIT-05)
- Seções do design, textos novos no dicionário (primeira versão para revisão do usuário e da perita, AD-308).
- Planos: preços de `BILLING_PLAN_CENTS`, nomes e benefícios do dicionário.
- Gate: `pnpm run check` + build do site.

### T7 — Capturas e imagens geradas (SIT-01 AC-02, D9)
- `seed:demo` no banco local; capturas pelo navegador do app em `apps/site/public/screens/`.
- Ilustrações pelo MCP da ElevenLabs com um prompt base de estilo, em `apps/site/public/images/`; `alt` no
  dicionário; `docs/partners.md`.
- Gate: build do site.

### T8 — Conferência no navegador
- Site em 360 px e no computador: início e as sete páginas, envio do contato contra a API local; rodapé do app
  levando ao site.

### T9 — Registro
- `docs/features/site-divulgacao/feature.md`, `docs/features/paginas-publicas/feature.md`, `docs/roadmap.md`,
  `pnpm docs:sync`.

## Com o usuário

- Criar o projeto na Vercel (passo a passo na entrega) e o DNS no registro.br (A da raiz, CNAME do `www`, sem tocar no
  TXT `google-site-verification`).
- Com o site no ar: página inicial, privacidade e termos do Google na raiz e "Verificar marca".
