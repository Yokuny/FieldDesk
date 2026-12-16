# Site de divulgação — Design

**Spec**: `.specs/features/site-divulgacao/spec.md` (respostas 1 a 8 aceitas em 2026-12-15, registro em
`docs/features/site-divulgacao/feature.md`). Escrito em 2026-12-16. Decisões: AD-377 a AD-381 e AD-383 (propostas até o OK do
usuário).

## Overview

```
apps/site (Astro, HTML pronto na publicação)          apps/web (Vite, SPA)
  /  /about /news /security /support /contact            /auth /invite /billing ... (sem as 7 páginas)
  /terms /privacy                                          rodapé → https://fielddesk.com.br/<página>
        │  imports                                         vercel.json: /about … /privacy → 308 para o site
        ▼
packages/i18n      dicionário pt-BR único + t()  ← também o apps/web
packages/ui        componentes + theme.css + FieldDeskMark + FaqList  ← também o apps/web
packages/contracts BILLING_PLAN_CENTS (preços) + SITE_URL/APP_URL e colunas do rodapé  ← também o apps/web

Contato: navegador → fielddesk.com.br/api/contact → (repasse da Vercel) → api.fielddesk.com.br/contact
```

## Decisões

### D1 — Astro 6.4.8 com ilhas React (AD-377)

Confirmado no Context7 (`/withastro/docs`) e no npm em 2026-12-16: a versão atual é o **Astro 7.5.2**, que exige
**Vite 8**. O repositório trava o Vite em 7.3.6 (`pnpm-workspace.yaml`, `overrides`) porque o Vite 8 quebra o dev server
do `apps/web` com os imports `.js` → `.tsx`, que o `packages/ui` também usa.

Teste descartável feito nesta sessão (revertido, nada commitado), com uma página que renderiza o `Button` do
`packages/ui`, o `theme.css` e um preço de `BILLING_PLAN_CENTS`:

| Opção | Resultado |
| --- | --- |
| Astro 7.5.2 + `@astrojs/react` 7.1.10 (Vite travado em 7) | `astro build` falha ao carregar |
| **Astro 6.4.8 + `@astrojs/react` 5.0.7** (Vite 7) | build em ~2 s; HTML com o texto e o preço, CSS com os tokens do tema |
| Vite 7 + React com pré-renderização feita à mão | não testado: exigiria escrever a geração das páginas e a hidratação das partes com JavaScript, mais conceitos que o Astro |

- Saída **estática** (`output: 'static'`): cada página é HTML pronto; o texto aparece sem JavaScript (SIT-05).
- Partes com JavaScript são ilhas React: o formulário de contato (`client:load`) e as perguntas que abrem
  (`FaqList`, `client:visible`). O resto é React renderizado só na publicação (sem JS no navegador).
- Imagens das telas são arquivos em `apps/site/public/screens/` com `<img>` comum: o otimizador de imagem do Astro
  pediria o `sharp` com script de instalação, que o repositório não libera.
- **Trade-off**: o Astro 6 deixa de ser a linha mais nova. Subir para o 7 entra no roadmap junto com o Vite 8 do
  repositório inteiro.

### D2 — Textos: o dicionário sai do `apps/web` para `packages/i18n` (AD-378)

Das 121 chaves que as páginas migradas usam, 101 só existem nelas, e 20 o app também usa (`sign_in`, `name`,
`email`, `privacy_policy`, `security`…). A página de apresentação ainda vai mostrar planos (`billing_*`), as perguntas
de planos (`billing_faq_*`, que a tela `/billing` mantém) e as mensagens de erro da API do contato. Um dicionário
próprio do site copiaria parte do do app.

- `apps/web/src/lib/helpers/translate.helper.ts` vira `packages/i18n/src/index.ts` (`@fielddesk/i18n`), com `t`,
  `translationKeys`, `WEEKDAY_KEYS` e os tipos. Os ~330 imports do app trocam `@/lib/helpers/translate.helper.js` por
  `@fielddesk/i18n` numa troca mecânica, sem shim nem reexport no lugar antigo.
- O teste-guarda (`translate.helper.unit.test.ts`) vai junto e passa a varrer `apps/web/src` e `apps/site/src`.
- Os textos novos da página de apresentação entram no mesmo dicionário, pela regra de chave genérica.
- O `t()` do `packages/ui/src/lib/labels.ts` (seis rótulos dos primitivos) fica como está: o `packages/ui` não depende de
  outro pacote de texto.
- **Trade-off**: um diff grande e mecânico num commit só; o app passa a carregar as chaves das páginas do site (texto,
  ~10 kB antes de compactar).

### D3 — Identidade visual em `packages/ui` (AD-379)

- `apps/web/src/theme.css` → `packages/ui/src/theme.css`, exportado como `@fielddesk/ui/theme.css`. Os dois apps
  importam do pacote. Sai a frase do `packages/ui/README.md` "o pacote não importa CSS de marca".
- O bloco `@font-face` (Geist servida de `/fonts/` com preload no `index.html`) fica no CSS de entrada do `apps/web`,
  igual a hoje. O site carrega a mesma fonte pelo `@fontsource-variable/geist` (mesmo arquivo, mesma versão 5.3.0 que o
  web já tem), sem copiar binário.
- `apps/web/src/components/field-desk-mark.tsx` (marca e faixa do menu) → `packages/ui/src/components/`.
- `apps/web/src/routes/_public/@components/faq-list.tsx` → `packages/ui/src/components/faq-list.tsx` (usado pela tela
  `/billing` e pelo site).
- Sai `packages/ui/src/styles.css`: cópia antiga do CSS do web que ninguém importa e aponta para um `theme.css`
  inexistente.

### D4 — Contato pelo repasse `/api` da Vercel, sem CORS (AD-380, diverge do padrão da pergunta 2)

A pergunta 2 da spec aceitou "a API passa a aceitar a origem `https://fielddesk.com.br` só na rota do contato". O
design propõe outro caminho, mais simples:

- O `apps/site/vercel.json` repassa `/api/:path*` para `https://api.fielddesk.com.br/:path*`, como o `vercel.json` do
  app já faz. O formulário chama `/api/contact` na própria origem do site; para o navegador não há outra origem e,
  portanto, não há CORS.
- A API não muda: sem rota com CORS própria, sem variável nova na Railway e sem teste novo de preflight. O limite de 5
  envios por IP a cada 15 minutos vale do mesmo jeito que vale hoje para o contato do app.
- Em desenvolvimento, o `astro.config.mjs` repassa `/api` para a API local (`server.proxy`, como o Vite do web).
- **Ponto a conferir (já existe hoje, não é deste trabalho)**: a API confia em um proxy (`trust proxy 1`, AD-249), mas
  pelo repasse da Vercel são dois (Vercel e Railway). Se for isso, o limite por IP conta o IP da Vercel, não o do
  visitante, no app e no site. Fica no roadmap para conferir no log da Railway.
- O que muda no spec aceito: a frase do `apps/site/README.md` "o site não fala com a API" vira "o site só envia o
  formulário de contato, pelo repasse `/api`".

### D5 — Endereços, rodapé e redirecionamentos (AD-381)

- `packages/contracts/src/site.ts`: `SITE_URL = 'https://fielddesk.com.br'`, `APP_URL = 'https://app.fielddesk.com.br'`
  e `SITE_FOOTER`, as três colunas (Produto, Ajuda, Legal) com o caminho e a chave do rótulo de cada página. O rodapé
  do site e o do app leem a mesma lista; o site usa o caminho, o app usa `SITE_URL + caminho` em `<a>`.
- No app, o `PublicFooter` (o único rodapé com esses links; o `FieldDeskFooter` da Automação é só o desenho do mapa)
  passa a usar `SITE_FOOTER`; o botão "Fale conosco" da ajuda dos planos (`billing-faq.tsx`) leva a
  `SITE_URL/contact`. Sai `apps/web/src/routes/_public/@consts/footer.ts`.
- **Redirecionamentos** no `vercel.json` da raiz (projeto do app): `redirects` permanentes de `/about`, `/news`,
  `/security`, `/support`, `/contact`, `/terms` e `/privacy` para o mesmo caminho em `SITE_URL`. A Vercel aplica
  `redirects` antes dos `rewrites`, então o "tudo para `index.html`" não os engole. O service worker do app busca a
  navegação na rede primeiro (`apps/web/public/sw.js`), então o app instalado também recebe o redirecionamento.
- "Começar" e cada plano levam a `APP_URL/auth`: a tela não tem modo de criar conta, o cadastro começa pelo e-mail
  (diverge do texto da resposta 6, mesma tela). "Entrar" também vai a `APP_URL/auth`.
- `www.fielddesk.com.br` redireciona para a raiz pela configuração de domínio da Vercel (sem código).

### D6 — Ordem da troca: duas fases

Cada envio à `main` publica o app. Se as rotas saírem do app antes de `https://fielddesk.com.br` responder, os sete
endereços apontam para um domínio que não abre, inclusive a página inicial (`app.fielddesk.com.br/about`) e a
privacidade cadastradas hoje no Google.

- **Fase A** (nesta sessão): pacotes, site completo, gate e configuração da Vercel. O app só muda por dentro (imports),
  o visitante não percebe nada.
- **Fase B** (depois de você publicar o site e o DNS valer): rodapé do app para o site, redirecionamentos, remoção das
  rotas e componentes que só as páginas migradas usavam.

### D7 — Gate e build

- O `apps/site` entra no workspace com `package.json` próprio; `pnpm -r exec tsc --noEmit` passa a checar os `.ts` e
  `.tsx` dele. Os `.astro` ficam só com marcação e chamadas; a lógica (planos, listas) fica em `.ts`.
- O Biome já lê `.astro` (conferido no teste).
- Os `.astro` não passam pelo `tsc`: o build do site cobre a compilação deles. Entra no CI (`.github/workflows/ci.yml`)
  um passo `pnpm --filter site run build` (~3 s) e o gate do `AGENTS.md` ganha "e `pnpm --filter site run build`
  quando o site mudou", ao lado do build do web.
- Testes do site em `apps/site/src/**/*.unit.test.ts(x)`, já cobertos pelo projeto `unit` do `vitest.config.ts`; o
  site usa imports relativos (o alias `@` da raiz aponta para o web).

### D8 — Projeto na Vercel (AD-381)

- Projeto novo ligado ao mesmo repositório, **Root Directory** `apps/site`, framework Astro, build `pnpm run build`,
  saída `dist` (a Vercel instala o workspace a partir da raiz). Configuração no `apps/site/vercel.json` (repasse
  `/api`, `cleanUrls`).
- Sem região: só arquivos estáticos e um repasse, como o app (AD-339 já registra isso para a web).
- Domínios: `fielddesk.com.br` (principal) e `www.fielddesk.com.br` (redireciona). DNS no registro.br pelo usuário.
- O passo a passo vai na entrega final e no `apps/site/README.md`.

### D9 — Imagens geradas pela ElevenLabs no conteúdo da página (AD-383, acrescentado em 2026-12-16)

Pedido do usuário depois do design: a página de apresentação aproveita a geração de imagens do MCP da ElevenLabs
(conta Starter, plugin no harness, skill `fielddesk-mcp`). A narração em áudio (AD-382) foi recusada.

- **Onde entram**: as ilustrações que dão clima e contexto, onde uma captura de tela não serve:
  - topo: cena do trabalho de campo e de escritório de quem presta serviço técnico (vistoria, pasta, notebook);
  - o problema: prazos, papéis e honorários espalhados;
  - para quem é: uma imagem por perfil (perito judicial, assistente técnico, equipe do escritório);
  - chamada final.
- **Onde não entram**: os quatro blocos do que o sistema faz continuam com as **capturas reais** das telas do
  escritório de demonstração (SIT-01 AC-02). Imagem gerada nunca finge ser tela do sistema.
- **Regras de conteúdo das imagens**: sem texto escrito na imagem, sem logo ou marca de terceiro, sem rosto de pessoa
  real reconhecível, sem brasão ou símbolo oficial de tribunal; estilo único entre todas (mesma paleta do tema Snow,
  luz e enquadramento), escrito uma vez no prompt base e repetido em cada pedido.
- **Fluxo**: o agente gera cada imagem pelo MCP (`creative_generate_image`), escolhe a variação, converte para `.webp`
  e versiona em `apps/site/public/images/`. O usuário revê as imagens junto com os textos antes de a página ir ao ar.
  Gerar gasta créditos do plano Starter: uma geração por imagem, sem repetir chamada para "tentar de novo".
- O site continua estático: `<img>` com `alt` descritivo (texto no dicionário), `width`/`height` e `loading="lazy"`
  fora do topo. Nada da ElevenLabs roda no navegador do visitante.
- A ElevenLabs entra em `docs/partners.md` quando as imagens forem ao ar, sem crédito em texto de tela.

## Páginas

| Caminho | Conteúdo | Origem |
| --- | --- | --- |
| `/` | Topo (frase do que resolve, "Começar", "Entrar"), o problema (prazos, vistorias, honorários), quatro blocos com imagem da tela (serviços e prazos, agenda e vistorias, financeiro e honorários, automação processual), para quem é, planos (preço de `BILLING_PLAN_CENTS`, nomes e benefícios do dicionário), perguntas frequentes, chamada final | nova; textos a partir do `PRODUCT.md`, das páginas atuais e do glossário, falando de **serviço** (AD-308) |
| `/about` | Igual à de hoje, **sem a grade de parceiros** (pergunta 3) | `apps/web/src/routes/_public/about/` |
| `/news`, `/security`, `/terms`, `/privacy` | Iguais (molde de documento) | idem |
| `/support` | Igual, botão para `/contact` | idem |
| `/contact` | Igual, formulário como ilha | idem + `contact/@hooks`, `@components` |
| `/404` | "Página não encontrada" com volta ao início | nova |

Cada página tem `<title>` e `<meta name="description">` próprios e `lang="pt-BR"`. Um layout único (`page.astro`)
monta cabeçalho (marca + Entrar/Começar) e rodapé.

**Imagens das telas**: do escritório **Perícias Demo** do `pnpm --filter api run seed:demo`, só no banco local, com
dados inventados. Capturas pelo navegador do app em `http://localhost:15173`, salvas em `.webp`. Nada de produção nem
de escritório real; a Tamires fica fora.

## O que sai do app (fase B)

- Rotas `apps/web/src/routes/_public/{about,news,security,support,contact,terms,privacy}/` inteiras, com
  `about/@consts/partners.ts` e `apps/web/public/partners/`.
- `@components/public-document.tsx`, `@consts/footer.ts`, `USE_FAQ` de `@consts/faq.ts` (o `BILLING_FAQ` fica para a
  tela `/billing`).
- `public-nav.tsx` sai se nenhuma tela que fica o usar (hoje só as páginas migradas).
- As chaves `about_partners_*` e `partners` saem do dicionário; as demais das páginas migradas ficam (o site usa).
- `apps/web/src/routes/_public/route.unit.test.tsx`: os testes do rodapé passam a conferir os endereços do site; os
  de Sobre, Segurança, Termos e Contato vão para os testes do site.

## Riscos

- O diff do D2 toca ~330 arquivos do web: um commit só, gate verde, nenhuma mudança além do import.
- O `@astrojs/react` 5 hidrata React 19: conferir o formulário de contato (Select do Base UI) no navegador.
- Até a fase B, as páginas existem nos dois lugares (site publicado e app); a fase B é curta e depende só do DNS.
