---
feature: Página de marketing a partir do clickup.com
slug: pagina-marketing
descricao: A página inicial do site refeita com o produto em movimento, em componentes HTML, tendo o clickup.com como base
data: 2026-12-18
status: planejado
areas: [apps/site, packages/i18n]
decisoes: [AD-308, AD-377, AD-379, AD-383, AD-384, AD-385]
spec: [.specs/features/pagina-marketing]
---

# Página de marketing a partir do clickup.com

**Status**: planejado · **Atualizado**: 2026-12-18 · **Áreas**: `apps/site`, `packages/i18n`

> Documento vivo. A intenção está em `.specs/features/pagina-marketing/spec.md`.
> Correlação com o git: `git log --oneline -i --grep='pagina-marketing'`.

## O que foi feito

- Estudo do clickup.com (`.specs/features/pagina-marketing/reference.md`): mapa da página, medidas de texto, cor e
  espaço, curvas e tempos, roteiro de cada animação, componentes, celular, páginas internas e jeito de escrever. Cada
  dado diz se foi medido, visto ou inferido.
- Spec da página nova (`.specs/features/pagina-marketing/spec.md`): o que cada seção da base vira no Field Desk,
  textos, roteiro das cenas, regras de movimento, celular e a proposta de tecnologia. Sem código.

## Por que

A página publicada em 2026-12-16 foi reprovada por ficar simples, crua e sem inspiração (`site-divulgacao`). O usuário
escolheu o clickup.com como base e liberou trocar a tecnologia. Aproveitam-se estrutura, ritmo, interação e animação;
textos, desenhos, logo e cores são do Field Desk. O que a base prova com números, logos, prêmios e depoimentos não
entra, porque o Field Desk não tem; essas seções viram outra coisa verdadeira ou saem.

## Como

Sem código ainda. O design começa depois das respostas da tabela "Para o usuário" da spec e traz as ADs novas: telas em
HTML no lugar das capturas e ilustrações (supersede a AD-383) e a biblioteca de animação.

As imagens do estudo ficam só no computador do usuário, em `.specs/features/pagina-marketing/clickup-prints.local/`
(`*.local` está no `.gitignore`): são telas de outra empresa e o repositório é público.

## Como testar

A definir no design. A spec pede conferência em 360, 390, 768, 1024 e 1440 px, com "reduzir movimento" ligado, e
Lighthouse no celular.

## Pendências

- [ ] Usuário: responder as 7 perguntas da spec (cena presa, fundo, título, segundo botão, depoimento, busca, automação
      do serviço que não é judicial).
- [ ] `design.md` e `tasks.md` depois das respostas, e então o código.

## Histórico

- 2026-12-18 — Estudo da base e spec escritos. Achado no ClickUp: com "reduzir movimento" ligado, a janela do topo e
  os logos continuam passando sozinhos e a cena presa continua prendendo a rolagem; aqui isso é requisito (MKT-05).
  Conferindo as cenas no código: no tipo próprio o cadastro não marca a vistoria e concluir o laudo não baixa o prazo
  da entrega, então o roteiro do topo mostra essas duas ações feitas pela pessoa (pergunta 7).

## Referências

- Spec e estudo: `.specs/features/pagina-marketing/`
- Relacionadas: `site-divulgacao` (o site em volta da página), `nome-field-desk` (marca e bordão), `temas` (tokens)
