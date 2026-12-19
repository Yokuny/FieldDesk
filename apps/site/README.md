# Site do Field Desk

Página inicial e páginas públicas (Sobre, Novidades, Segurança, Suporte, Contato, Termos de uso, Política de
privacidade), na raiz `fielddesk.com.br` (AD-363). Features: `docs/features/site-divulgacao/feature.md` e, para a página
inicial, `docs/features/pagina-marketing/feature.md`.

- O sistema fica em `app.fielddesk.com.br` (`apps/web`) e a API em `api.fielddesk.com.br` (`apps/api`).
- Astro 6 estático com ilhas React (AD-377): cada página sai como HTML pronto na publicação; o JavaScript do
  navegador fica para o menu, o formulário de contato, as perguntas que abrem e as cenas da inicial, que sem ele aparecem
  prontas.
- O que o site divide com o sistema vem dos pacotes, sem cópia: identidade visual, marca e componentes do
  `packages/ui` (AD-379), textos do `packages/i18n` (AD-378), planos, preços, endereços e rodapé do
  `packages/contracts` (`SITE_FOOTER`, AD-381).
- O site não tem login. Fala com a API só para enviar o formulário de contato, por `/api/contact` na própria origem:
  a Vercel repassa `/api/*` para a API (`vercel.json`, AD-380); em desenvolvimento o `astro.config.mjs` repassa para
  a API local.
- As páginas `.astro` montam marcação e textos do dicionário; o que tem cálculo ou estado (planos, contato) é
  componente React em `src/components/`, que o `tsc` e os testes conferem. As seções da inicial ficam em
  `src/components/home/`, e as telas do sistema desenhadas em HTML, em `src/components/screens/`.

## Desenvolver

```bash
pnpm --filter site run dev     # http://localhost:14321 (com a API local em 18080 para o contato)
pnpm --filter site run build   # gera dist/; também roda no CI
```

## Publicar na Vercel

Projeto próprio, ligado a este repositório:

1. Add New → Project → importar o repositório do Field Desk.
2. **Root Directory**: `apps/site`. Framework: Astro (o `vercel.json` desta pasta já define build `pnpm run build`,
   saída `dist`, `cleanUrls` e o repasse `/api`). A Vercel instala o workspace a partir da raiz.
3. Sem variáveis de ambiente.
4. Domains: `fielddesk.com.br` (principal) e `www.fielddesk.com.br` redirecionando para a raiz. No registro.br, o
   registro A da raiz e o CNAME do `www` com os valores que a Vercel mostrar; o TXT `google-site-verification` fica.
   Se a Vercel disser que o domínio já está em outro projeto (o do app), remova-o de lá antes; o app fica só em
   `app.fielddesk.com.br`.
