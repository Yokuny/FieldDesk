---
feature: Página de marketing a partir do clickup.com
slug: pagina-marketing
descricao: A página inicial do site refeita com o produto em movimento, em componentes HTML, tendo o clickup.com como base
data: 2026-12-18
status: planejado
areas: [apps/site, packages/i18n]
decisoes: [AD-308, AD-377, AD-379, AD-383, AD-384, AD-385, AD-386, AD-387, AD-388]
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
  textos, roteiro das cenas, regras de movimento, celular e a proposta de tecnologia.
- Design e tasks (`design.md`, `tasks.md`): respostas do usuário, telas em HTML escritas no quadro final (AD-386), GSAP em
  duas cenas (AD-387), cores do bloco escuro testadas e construção em `/preview` até a aprovação. Sem código.

## Por que

A página publicada em 2026-12-16 foi reprovada por ficar simples, crua e sem inspiração (`site-divulgacao`). O usuário
escolheu o clickup.com como base e liberou trocar a tecnologia. Aproveitam-se estrutura, ritmo, interação e animação;
textos, desenhos, logo e cores são do Field Desk. O que a base prova com números, logos, prêmios e depoimentos não
entra, porque o Field Desk não tem; essas seções viram outra coisa verdadeira ou saem.

## Como

Sem código ainda. A página nova cresce em `/preview`, fora dos buscadores, e troca a atual de uma vez depois de o usuário
aprovar (`design.md`, D9), porque cada envio para a `main` publica o site.

As imagens do estudo ficam só no computador do usuário, em `.specs/features/pagina-marketing/clickup-prints.local/`
(`*.local` está no `.gitignore`): são telas de outra empresa e o repositório é público.

## Como testar

Lista "Conferência" do `design.md`. A spec pede conferência em 360, 390, 768, 1024 e 1440 px, com "reduzir movimento" ligado, e
Lighthouse no celular.

## Pendências

- [ ] Usuário: liberar o design e dizer se a Prospecção fica no título com o aviso do plano (`design.md`, D8).
- [ ] Quando o editor de laudos ou o resumo do processo for ao ar, mover o cartão de "Em breve" para o carrossel.
- [ ] Código, T1 a T14 do `tasks.md`.

## Histórico

- 2026-12-18 — Pedido do usuário: a página já apresenta o editor de laudos e o resumo do processo (`editor-laudos`). Entram
  numa seção própria com o selo "Em breve" (`design.md`, D11; AD-388), o que muda a regra de mostrar só o que existe.
- 2026-12-18 — Respostas do usuário: cena presa com fotos, PDFs e áudios que viram a ficha de um serviço; fundo linho quase
  branco; título "Prospecção, contratação, planejamento e execução em um lugar só"; segundo botão "Ver planos"; sem
  depoimento por agora. Busca no carrossel e automação do serviço não judicial ficaram sem resposta: vale o padrão da
  spec. Design e tasks escritos. O que mudou em relação à spec está na tabela do `design.md`.
- 2026-12-18 — Estudo da base e spec escritos. Achado no ClickUp: com "reduzir movimento" ligado, a janela do topo e
  os logos continuam passando sozinhos e a cena presa continua prendendo a rolagem; aqui isso é requisito (MKT-05).
  Conferindo as cenas no código: no tipo próprio o cadastro não marca a vistoria e concluir o laudo não baixa o prazo
  da entrega, então o roteiro do topo mostra essas duas ações feitas pela pessoa (pergunta 7).

## Referências

- Spec e estudo: `.specs/features/pagina-marketing/`
- Relacionadas: `site-divulgacao` (o site em volta da página), `nome-field-desk` (marca e bordão), `temas` (tokens)
