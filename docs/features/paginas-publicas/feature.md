---
feature: Páginas públicas do rodapé
slug: paginas-publicas
descricao: Rodapé comum das páginas sem login com Sobre, Novidades, Segurança, Suporte, Contato, Termos de uso e Política de privacidade
data: 2026-11-21
status: parcial
areas: [apps/site, apps/web, apps/api, packages/contracts]
decisoes: [AD-248, AD-249, AD-308, AD-381, AD-403, AD-406, AD-407]
spec: [.specs/features/paginas-publicas]
---

# Páginas públicas do rodapé

**Status**: parcial · **Atualizado**: 2026-12-19 · **Áreas**: `apps/site`, `apps/web`, `apps/api`, `packages/contracts`

> Documento vivo. Spec do formulário de contato em `.specs/features/paginas-publicas/spec.md` e plano em
> `.specs/features/paginas-publicas/plans/` (congelados).
> Correlação com o git: `git log --oneline -i --grep='paginas-publicas'`.

## O que foi feito

- Desde 2026-12-16 as páginas vivem no site de divulgação (`apps/site`, feature `site-divulgacao`), em
  `fielddesk.com.br/<página>`; o app mantém só o rodapé, que leva a elas (AD-381).
- O rodapé fecha as páginas sem login do app (Entrar, convite, planos) e todas as do site: marca, promessa do produto,
  colunas **Produto** (Sobre, Novidades, Segurança), **Ajuda** (Suporte, Contato) e **Legal** (Termos de uso,
  Política de privacidade) e o "© ano Field Desk".
- **Sobre** e **Segurança** usam o mesmo modelo, `apps/site/src/layouts/story.astro`: título, foto, dois fatos ao lado do
  texto e uma grade de três cartões. As fotos são do Unsplash, guardadas no repositório (`docs/partners.md`).
- **Sobre**: a história do Field Desk e a grade "Para quem é o Field Desk" (profissional técnico, trabalho em campo, equipe
  do escritório). Os fundadores esperam o material da usuária de validação.
- **Segurança**: entrada sem senha com passkey, dados separados por escritório, papéis conferidos no servidor, arquivos
  privados por escritório e pagamento na fatura do Asaas.
- **Suporte**: perguntas de uso e as mesmas perguntas de planos da tela `/billing` do app numa lista só, e o link para o
  Contato.
- **Contato**: endereço e e-mail do Field Desk no topo e o formulário (nome, e-mail, telefone, assunto e mensagem) que envia a mensagem por e-mail à caixa do
  Field Desk (`CONTACT_EMAIL`) e mostra "Mensagem enviada" (AD-249). Até 5 envios por visitante
  a cada 15 minutos e um campo isca contra robôs (AD-406).
- Link compartilhado com imagem de prévia, ícones em todos os tamanhos, sitemap e `robots.txt`; o app fica fora dos
  buscadores. Sem análise de visitas e sem banner de cookies, por decisão do usuário (AD-407).
- **Novidades**: o que mudou no Field Desk, do mais novo ao mais antigo.
- **Termos de uso** e **Política de privacidade**: versão final escrita a partir do que o sistema faz (dados, parceiros,
  retenção, cookie de sessão, direitos da LGPD), em vigor desde 2026-12-16. O controlador é o MEI do usuário (CNPJ
  52.611.729/0001-06, com o endereço), com o titular como encarregado e o foro de Itapemirim/ES.

## Por que

Pedido do usuário em 2026-11-21, depois da página de planos no modelo shadcnblocks: o rodapé do modelo leva a essas
páginas e elas valem para qualquer visitante, logado ou não (AD-248).

## Como

- `packages/contracts/src/site.ts` — `SITE_FOOTER` (colunas e links) e `SITE_URL`, usados pelo rodapé do app e do site.
- `apps/web/src/routes/_public/@components/public-footer.tsx` — rodapé do app, com links para o site.
- `apps/site/src/pages/{about,news,security,support,contact,terms,privacy}.astro` — as páginas; as de texto usam
  `apps/site/src/layouts/document.astro`, e Sobre e Segurança, `apps/site/src/layouts/story.astro`.
- `apps/site/src/components/contact-form.tsx` — formulário do Contato, enviado a `/api/contact` (repasse da Vercel
  para a API, AD-380).
- `packages/i18n/src/index.ts` — textos (`about_*`, `security_*`, `support_faq_*`) e `BILLING_FAQ`, comum ao Suporte e
  à tela de planos do app.
- `packages/contracts/src/schemas/contactMessage.schema.ts` — `contactMessageSchema`, `CONTACT_SUBJECTS`.
- `apps/api/src/modules/contact/` — `POST /contact` público: limite por visitante (`contactRateLimit`) e por conexão
  (`publicMailRateLimit`), campo isca `website` e e-mail à `CONTACT_EMAIL` com o texto escapado.
- `apps/site/src/layouts/page.astro` — endereço canônico, Open Graph e ícones de toda página; a imagem é
  `apps/site/public/images/share.png`, feita a partir de `brand/logo/share.html`.
- `apps/site/astro.config.mjs` — sitemap e um endereço só por página, sem barra no fim (com `apps/site/vercel.json`).
- `apps/site/src/pages/news.astro` — lista das novidades: entrega que o escritório percebe ganha uma linha aqui.

## Como testar

- `apps/web/src/routes/_public/route.unit.test.tsx` — links do rodapé do app para o site.
- `apps/site/src/components/contact-form.unit.test.tsx` — envio e erro do Contato.
- `apps/api/src/modules/contact/contact.router.e2e.test.ts` — envio só à caixa configurada, 400, 503, 502 e 429 por visitante e campo isca.
- Manual: `CONTACT_EMAIL` no `.env` (com `MAIL_PROVIDER=log` a mensagem aparece no log da API), `pnpm --filter site run
  dev` e enviar pelo `/contact`.

## Pendências

- [x] 2026-12-09 — `CONTACT_EMAIL` na Railway em `contato@fielddesk.com.br`, com uma mensagem de produção recebida.
- [x] 2026-12-16 — Grade de parceiros com marcas de outras empresas removida na ida para o site; a seção de parceiros reais fica no `site-divulgacao`.
- [x] 2026-12-19 — Foto do topo da página Sobre, escolhida pelo usuário.
- [ ] Fundadores (foto, nome e cargo) na página Sobre — a usuária de validação envia.

Limites aceitos (AD-406):

- O teto de 100 pedidos em 15 minutos por conexão soma todos os visitantes que saem pelo mesmo endereço da Vercel: um
  ataque grande pelo site pode segurar por alguns minutos o Contato e o pedido de chave de todos.
- Se o navegador ou o gerenciador de senhas preencher sozinho o campo isca, a mensagem some sem aviso.

## Histórico

- 2026-12-19 — Checklist de lançamento: imagem de prévia, `favicon.ico`, ícone do iPhone, sitemap e `robots.txt`; `/about/` leva a `/about`, e a página 404 deixou de declarar um endereço que não existe (era o único link quebrado, em 335). Plano em `plans/2026-12-19-checklist-lancamento.md`.
- 2026-12-19 — Limite de envios: em produção todos os visitantes dividiam o mesmo, porque a API via o endereço da Railway. Passa a contar o visitante, e o Contato ganha um campo isca (AD-406). Conferido em produção: o mesmo visitante tem a mesma contagem pelo app e direto na API, mesmo inventando o `X-Real-IP`; dois visitantes ao mesmo tempo não foram testados.
- 2026-12-19 — Análise de visitas e banner de cookies ficam de fora até o sistema próprio de marketing do usuário, com UTM (AD-407).
- 2026-12-19 — Pedido do usuário: foto aérea de campos no topo da Sobre, no lugar do degradê, e Segurança no mesmo modelo da
  Sobre, num layout só, com o título acima da foto. Em Segurança, os seis assuntos continuam: dois viraram os fatos com o
  texto ao lado, três foram para a grade, e "Encontrou uma falha?" fecha o texto. Saiu a linha "Field Desk · Atualizado
  em", que o modelo da Sobre não tem.
- 2026-12-19 — Segurança com foto real no lugar da ilustração gerada (AD-403).
- 2026-12-16 — Segurança no modelo de artigo do shadcnblocks: título, descrição e "Field Desk · Atualizado em" centralizados, a ilustração larga (`apps/site/public/images/security.webp`, gerada uma vez na ElevenLabs, já em marinho e âmbar) e as seções abaixo. A descrição passou a falar em serviços (AD-308).
- 2026-12-16 — Contato e Suporte nos modelos do shadcnblocks que o usuário escolheu. Contato: endereço e e-mail no topo, campos só com a linha de baixo e o nome dentro (o rótulo fica para leitor de tela), assunto ao lado do telefone e "Enviar agora". Suporte: título e o caminho para o Contato à esquerda, as perguntas de uso e de planos numa lista só à direita, a primeira aberta, com `<details>` sem script; saíram as chaves `support_use_title` e `support_talk_text`.
- 2026-12-16 — Termos e Privacidade num molde próprio, `apps/site/src/layouts/legal.astro`, do modelo que o usuário escolheu: data de atualização no topo, índice das seções ao lado no desktop marcando a que está sendo lida, e um quadro de dúvidas com o e-mail no fim. Saiu a frase de vigência das seções de alterações (a data agora fica no topo), e o título "Dados das perícias" virou "Dados dos serviços" (AD-308).
- 2026-12-16 — Termos e Privacidade publicados como versão final por decisão do usuário, sem esperar o advogado: saiu o aviso de rascunho (a prop `draft` do `document.astro` e a chave `document_draft_notice` foram apagadas), entrou o endereço do MEI no controlador e nos termos, e a data de vigência nas seções de alterações.
- 2026-12-16 — Colchetes preenchidos pelo certificado do MEI do usuário: razão social e CNPJ, o titular como encarregado e o foro de Itapemirim/ES (sede do MEI). CPF e endereço não foram publicados.
- 2026-12-16 — Rascunho de Termos de uso e Política de privacidade escrito para a revisão do advogado: o controlador e o papel de operador nos dados do escritório, dados coletados (inclusive o relato de problema), parceiros e a transferência internacional (Railway, Google, Vercel), retenção pelos prazos do banco, cookie único de sessão, direitos e canal; nos termos, o serviço como apoio que não substitui a consulta oficial, planos e cobrança como na tela de planos, uso permitido e os dados do escritório.
- 2026-12-16 — As sete páginas saíram do `apps/web` para o site de divulgação (`site-divulgacao`, AD-381), sem redirecionar os endereços antigos; a grade de parceiros ficou de fora e o rodapé do app passou a levar ao site.
- 2026-12-09 — Rodapé das páginas públicas: a promessa passa de "Mais perícias" para "Mais serviços, menos tempo com burocracia." (AD-308), achado no teste da página de contato em produção.
- 2026-11-21 — Criadas as seis páginas e o rodapé comum do `_public`; o rodapé próprio da tela de planos sai (AD-248).
- 2026-11-21 — Contato no modelo `contact.html` da usuária de validação (o arquivo de referência fica fora do commit): formulário com envio por e-mail à `CONTACT_EMAIL`, módulo `contact` na API e `trust proxy` (AD-249). Saem `CONTACT_CHANNELS` e o aviso "canais em breve"; Suporte, Segurança e a ajuda dos planos levam ao formulário.
- 2026-11-21 — Página Sobre (`/about`) no modelo `design.html` da usuária de validação (o arquivo de referência fica fora do commit), com link na coluna Produto do rodapé. Sem foto, fundadores e parceiros reais, o topo usa o gradiente do tema e a grade de fundadores vira "Para quem é o Field Desk"; a grade de logos fica de fora até a usuária de validação enviar o material.
- 2026-11-21 — Grade de parceiros na página Sobre com os logos do modelo, a pedido da usuária de validação, que vai trocá-los pelos parceiros corretos. Os SVGs do modelo são marcas reais, não fictícias; a usuária de validação foi avisada e preferiu mantê-los. Cada SVG ganhou `<title>` com o nome da marca (regra de acessibilidade do Biome).
