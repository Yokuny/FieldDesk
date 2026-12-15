# Site de divulgação — Specification

**Origem**: pedido do usuário em 2026-12-15, ao publicar o app no Google (`google-agenda`): a verificação de marca do
Google pede uma página inicial pública no domínio que descreva o app e linke a política de privacidade, e a raiz
`fielddesk.com.br` não abre (sem registro A). O usuário confirmou a proposta do agente (página única de divulgação,
estática, com planos lidos do contrato, "Começar" levando ao cadastro e o mesmo rodapé de hoje) e acrescentou: **o
rodapé do `app.fielddesk.com.br` passa a levar às páginas do site de divulgação**. Prefixo de requisito: `SIT`. Spec
escrita em 2026-12-15; **sem design** até o usuário responder a tabela "Assumptions & Open Questions".

## Problem Statement

O Field Desk não tem vitrine. Quem ouve falar dele e digita `fielddesk.com.br` não chega a lugar nenhum; o que existe de
público (Sobre, Novidades, Segurança, Suporte, Contato, Termos de uso, Política de privacidade) mora dentro do sistema,
em `app.fielddesk.com.br`, ao lado da tela de entrar. Isso trava três coisas:

- **Google**: a verificação de marca (nome e logo na tela de permissão do Google Agenda) recusa página inicial que não
  abre ou que seja só login, e quer a política de privacidade no mesmo domínio da página inicial.
- **Busca**: páginas montadas no navegador, dentro do app, aparecem mal em buscadores.
- **Venda**: não há uma página que explique, em poucos segundos, o que o Field Desk resolve para quem presta serviço
  técnico (perícia, assistência técnica, serviços próprios do escritório, AD-308) e leve ao cadastro.

O pedido é um site na raiz do domínio (AD-363), com a página de apresentação e as páginas públicas, e o sistema
apontando para ele.

## Goals

- [ ] `https://fielddesk.com.br` abre uma página que diz o que o Field Desk faz, para quem é, quanto custa e leva ao
      cadastro em um clique.
- [ ] As páginas públicas (Sobre, Novidades, Segurança, Suporte, Contato, Termos de uso, Política de privacidade)
      passam a morar no site; o rodapé do app leva a elas.
- [ ] O site atende aos requisitos de página inicial da verificação de marca do Google (pública, descreve o app, linka
      a privacidade no mesmo domínio).
- [ ] O site abre rápido no celular e é legível por buscadores (HTML pronto no servidor, título e descrição por
      página).
- [ ] Planos e preços nunca divergem entre o site e o sistema.

## Out of Scope

- Blog, área de conteúdo, materiais para download.
- Login, conta ou qualquer dado do escritório no site (ele não sabe quem está visitando).
- Texto final de Termos de uso e Política de privacidade (é do advogado; já no roadmap). O site só passa a hospedá-los.
- Ferramentas de análise de visitas, pixels de anúncio e banner de cookies (entram com uma decisão própria, se vierem).
- Mudar as telas de entrar, convite e planos (`/auth`, `/invite`, `/billing`): seguem no app.
- Versão em outro idioma.

## Assumptions & Open Questions

### Decididas pelo usuário (2026-12-15)

| # | Decisão |
| --- | --- |
| 1 | Uma página de apresentação, rolando: o que resolve (prazos, vistorias, honorários), três ou quatro blocos do que o sistema faz com imagens das telas, para quem é, planos e preços, perguntas frequentes, botão "Começar" e o rodapé. |
| 2 | Site estático (HTML pronto na publicação), na raiz `fielddesk.com.br`, projeto próprio na Vercel ligado a este repositório (AD-363). |
| 3 | Planos e preços lidos do mesmo contrato do sistema (`packages/contracts/src/schemas/billing.schema.ts`), sem cópia. |
| 4 | "Começar" leva ao cadastro no `app.`. |
| 5 | O rodapé do app (páginas sem login e onde mais ele aparece) leva às páginas do site. |

### Para o usuário

| # | Pergunta | Padrão proposto pelo agente |
| --- | --- | --- |
| 1 | Com o rodapé do app indo para o site, as páginas Sobre, Novidades, Segurança, Suporte, Contato, Termos e Privacidade **saem do app** e passam a existir só no site? | Sim. O app perde as sete rotas; os endereços antigos (`app.fielddesk.com.br/privacy` etc.) redirecionam para os novos no site, para não quebrar link salvo nem o que está cadastrado no Google e no Asaas. |
| 2 | O formulário de Contato vai junto para o site. Ele envia pela API do Field Desk (até 5 envios por IP a cada 15 minutos). Pode o site chamar a API só para isso? | Sim. A API passa a aceitar a origem `https://fielddesk.com.br` só na rota do contato; muda a frase do `apps/site/README.md` "o site não fala com a API". |
| 3 | A grade de parceiros do Sobre mostra logos de marcas reais que não são parceiras do Field Desk. No site, que é vitrine e vai para a análise do Google, elas ficam? | Não vão para o site. O bloco de parceiros some até haver parceiros de verdade (a seção de parceiros no marketing, prevista no `AGENTS.md`). |
| 4 | As imagens das telas: de onde vêm os dados que aparecem nelas? | De um escritório de demonstração com dados inventados, nunca de um escritório real (a Tamires fica de fora). O agente monta o escritório e as capturas. |
| 5 | Textos da página: quem escreve? | O agente escreve a primeira versão a partir do `PRODUCT.md`, das páginas atuais e do glossário, falando de **serviço** e não só de perícia (AD-308); a perita e o usuário revisam antes de ir ao ar. |
| 6 | "Começar" leva a qual tela? | À tela de cadastro do app (a mesma de hoje em `/auth`, no modo de criar conta), que segue para os planos. |
| 7 | Endereço do site: `fielddesk.com.br` e `www.fielddesk.com.br`, os dois? | Sim: a raiz é o endereço principal e o `www` redireciona para ela. O DNS no registro.br (registro A da raiz e CNAME do `www`, valores da Vercel) é feito pelo usuário, sem mexer no TXT do Google. |
| 8 | Depois de o site estar no ar, a página inicial, a privacidade e os termos cadastrados no Google voltam para a raiz? | Sim: `https://fielddesk.com.br`, `https://fielddesk.com.br/privacy` e `https://fielddesk.com.br/terms`, e só então "Verificar marca". |

### Restrições que já valem

- AD-363: site em `apps/site`, projeto próprio na Vercel, identidade visual de `packages/ui`, planos de
  `packages/contracts`.
- AD-308: o produto é gestor de serviços; texto de vitrine não pode servir só a perito.
- AD-339: recurso de nuvem em São Paulo; a Vercel já é exceção registrada para o `apps/web` (o site segue o mesmo
  caminho, a confirmar no design).
- Parceiros (`AGENTS.md`): serviço de terceiro não ganha crédito em texto de tela; o site também segue isso.
- Marca: o app mostra hoje um ícone diferente do enviado ao Google (`brand/logo/`); o site usa a marca do app, e a
  logo do Google é trocada para ela antes da verificação (pendência em `docs/roadmap.md`).

## User Stories

### P1: Página de apresentação — SIT-01

Quem chega em `fielddesk.com.br` entende em uma rolagem o que o Field Desk faz e se é para ele.

- **AC-01**: o topo diz em uma frase o que o Field Desk resolve e tem o botão "Começar" e o link "Entrar" (para quem já
  tem conta, leva ao `app.`).
- **AC-02**: há blocos do que o sistema faz (serviços e prazos, agenda e vistorias, financeiro e honorários, automação
  processual), cada um com uma imagem real da tela com dados de demonstração.
- **AC-03**: há o bloco "para quem é" (perito judicial, assistente técnico, equipe do escritório).
- **AC-04**: há perguntas frequentes.
- **AC-05**: no celular (360 px) nada transborda e o botão "Começar" fica ao alcance logo no topo.

### P1: Planos e preços — SIT-02

- **AC-01**: o site mostra os mesmos planos, valores e condições da tela `/billing`, lidos do contrato; mudar o
  contrato muda os dois no mesmo envio.
- **AC-02**: cada plano leva ao cadastro.

### P1: Páginas públicas no site — SIT-03

- **AC-01**: Sobre, Novidades, Segurança, Suporte, Contato, Termos de uso e Política de privacidade abrem em
  `fielddesk.com.br/<página>` com o mesmo conteúdo de hoje (sem a grade de parceiros, pergunta 3).
- **AC-02**: o rodapé do site tem as mesmas colunas de hoje (Produto, Ajuda, Legal) e o "© ano Field Desk".
- **AC-03**: o formulário de Contato envia a mensagem como hoje e mostra "Mensagem enviada".

### P1: Rodapé do app leva ao site — SIT-04

- **AC-01**: todo link do rodapé do app (páginas sem login e as telas internas que usam o rodapé) abre a página
  correspondente no site.
- **AC-02**: os endereços antigos das páginas no app redirecionam para o site (pergunta 1).

### P1: Pronto para o Google e para busca — SIT-05

- **AC-01**: a página inicial e a privacidade ficam no mesmo domínio e a página inicial linka a privacidade.
- **AC-02**: cada página tem título e descrição próprios e o HTML já vem com o texto (sem depender de JavaScript para
  aparecer).

## Notas para o design

- Tecnologia: a escolha do agente é um gerador de site estático que aceite os componentes React de `packages/ui` e o
  tema de `apps/web/src/theme.css` (ex.: Astro com ilhas React); a confirmar no design com a versão atual pelo
  Context7. O que precisa de JavaScript na página (carrossel, formulário de contato) é ilha; o resto sai como HTML.
- Textos: o site não tem o dicionário `t()` do app; o design decide se os textos das páginas migradas vêm do mesmo
  dicionário (compartilhado) ou ficam no site, sem duplicar.
- Gate: o site entra no `pnpm run check` e ganha build próprio.
- O app perde as rotas migradas e os componentes que só elas usavam (sem deixar a estrutura antiga ao lado).

## Success Criteria

- [ ] `https://fielddesk.com.br` abre a página de apresentação, no celular e no computador.
- [ ] Os sete endereços antigos no app chegam às páginas novas.
- [ ] O Google aceita a página inicial e a privacidade na verificação de marca.
- [ ] Planos e preços iguais no site e em `/billing`.
