---
feature: Página de marketing a partir do clickup.com
slug: pagina-marketing
descricao: A página inicial do site refeita com o produto em movimento, em componentes HTML, tendo o clickup.com como base
data: 2026-12-18
status: parcial
areas: [apps/site, packages/i18n, packages/ui]
decisoes: [AD-308, AD-377, AD-379, AD-383, AD-384, AD-385, AD-386, AD-387, AD-388, AD-390, AD-391, AD-392, AD-393, AD-394, AD-395, AD-396, AD-397, AD-398, AD-399, AD-400, AD-403]
spec: [.specs/features/pagina-marketing]
---

# Página de marketing a partir do clickup.com

**Status**: parcial · **Atualizado**: 2026-12-18 · **Áreas**: `apps/site`, `packages/i18n`, `packages/ui`

> Documento vivo. A intenção está em `.specs/features/pagina-marketing/spec.md`.
> Correlação com o git: `git log --oneline -i --grep='pagina-marketing'`.

## O que foi feito

- Estudo do clickup.com (`.specs/features/pagina-marketing/reference.md`): mapa da página, medidas de texto, cor e
  espaço, curvas e tempos, roteiro de cada animação, componentes, celular, páginas internas e jeito de escrever. Cada
  dado diz se foi medido, visto ou inferido.
- Spec da página nova (`.specs/features/pagina-marketing/spec.md`): o que cada seção da base vira no Field Desk,
  textos, roteiro das cenas, regras de movimento, celular e a proposta de tecnologia.
- Design e tasks (`design.md`, `tasks.md`): respostas do usuário, telas em HTML escritas no quadro final (AD-386), GSAP em
  duas cenas (AD-387), cores do bloco escuro testadas e construção em `/preview` até a aprovação.
- Página nova no ar em `https://fielddesk.com.br` (`apps/site/src/pages/index.astro`), uma seção por arquivo em
  `apps/site/src/components/home/`.
- O menu fixo, o fundo branco e o rodapé em bloco valem para todas as páginas do site (AD-399).
- Planos numa tabela comparativa, em `apps/site/src/components/home/plans.tsx`: no computador, uma coluna por plano e uma
  linha por recurso; abaixo de 1024 px, um cartão por plano (AD-400).

## Por que

A página publicada em 2026-12-16 foi reprovada por ficar simples, crua e sem inspiração (`site-divulgacao`). O usuário
escolheu o clickup.com como base e liberou trocar a tecnologia. Aproveitam-se estrutura, ritmo, interação e animação;
textos, desenhos, logo e cores são do Field Desk. O que a base prova com números, logos, prêmios e depoimentos não
entra, porque o Field Desk não tem; essas seções viram outra coisa verdadeira ou saem.

## Como

A página cresceu em `/preview`, fora dos buscadores, e trocou a anterior de uma vez depois da aprovação do usuário
(`design.md`, D9), porque cada envio para a `main` publica o site. O menu está em `apps/site/src/components/site-menu.tsx`
e o rodapé em `apps/site/src/components/site-footer.astro`.

As imagens do estudo ficam só no computador do usuário, em `.specs/features/pagina-marketing/clickup-prints.local/`
(`*.local` está no `.gitignore`): são telas de outra empresa e o repositório é público.

## Como testar

Lista "Conferência" do `design.md`. A spec pede conferência em 360, 390, 768, 1024 e 1440 px, com "reduzir movimento" ligado, e
Lighthouse no celular.

## Pendências

- [ ] Quando o editor de laudos ou o resumo do processo for ao ar, mover o cartão de "Em breve" para o carrossel.
- [x] 2026-12-18 — O usuário aprovou a troca (T12) e a página nova virou a inicial (T13).
- [ ] Conferir a página num iPhone e num Android de verdade; até aqui foram os motores do Chrome e do Safari no computador.
- [x] 2026-12-19 — A ilustração da página Segurança deu lugar a uma foto real, escolhida pelo usuário (AD-403).
- [ ] Rever a T14: com a rolagem levando os cartões e o painel de recursos no menu, a busca pode não fazer falta (AD-392).

## Histórico

- 2026-12-19 — Página Segurança com foto real no lugar da ilustração gerada: um segurança de costas na entrada de um prédio,
  do Unsplash, escolhida pelo usuário (AD-403). Do original saiu só uma faixa do teto, para caber no formato da página.
- 2026-12-19 — Pedidos do usuário (AD-400). Planos no modelo de tabela do shadcnblocks, com a chave Mensal/Anual na
  primeira coluna e um botão de detalhe em cada linha, que abre com mouse, toque e teclado. As linhas vêm da lista de
  recursos do menu (`features.ts`), e o que cada plano tem, do contrato. No celular, o segundo e o terceiro cartão listam só
  o que acrescentam. No rodapé, a coluna "Legal" entrou no lugar de "Já tenho conta", que virou uma linha própria com
  "Continue de onde parou." e o "Entrar"; saiu o "Começar" e entrou o WhatsApp no contato.
- 2026-12-18 — Troca aprovada pelo usuário (AD-399): a página de `/preview` virou a inicial, e as outras oito páginas ganharam
  o menu, o fundo branco e o rodapé novos. Saíram a página anterior, as capturas de tela, seis ilustrações, o cabeçalho e o
  rodapé antigos e 27 textos sem uso.
- 2026-12-18 — Textos dos parceiros por área ampla, no modelo dado pelo usuário, com link para a página da LGPD (AD-398).
- 2026-12-18 — Logos nas placas de parceiros, com os SVGs do usuário em `brand/partners/`, e textos de uma ou duas palavras,
  sem detalhe de como o sistema é feito (AD-397). A seção de segurança deixou de citar São Paulo.
- 2026-12-18 — Parceiros em linguagem comum (AD-396): só Google, AWS e IBGE pelo nome, os outros pelo que fazem. De doze
  placas para dez: as duas do Google viraram uma, e as duas bases dos tribunais também.
- 2026-12-18 — Retorno do usuário na `/preview`: fundo, rodapé e parceiros (AD-395). Fundo branco puro; rodapé novo em
  `footer.astro`, que leva a chamada final (`final-call.astro` saiu); parceiros numa fileira que anda sozinha, para sob o
  mouse e acompanha o arraste. O logo ganhou a versão em negativo da placa e do nome, para o bloco azul.
- 2026-12-18 — Retorno do usuário na `/preview`: logo, abas e lista. O logo do site passa a ser a placa
  `field-desk-tab.svg` com o nome ao lado (AD-393). A rolagem passa as abas, numa seção que fica parada (`ways.astro`),
  e escreve as linhas de "antes × com" em `before-after.astro` (AD-394). Os quatro painéis das abas ocupam o mesmo
  lugar, para a seção ter uma altura só, e ficaram mais compactos no celular.
- 2026-12-18 — Retorno do usuário na `/preview`: recursos e parceiros. Os cartões de recursos andam de lado com a rolagem
  (AD-392) em `features.astro`, e a lista virou dado puro em `features.ts`, com os cartões em `feature-cards.tsx`: a seção
  deixou de ser ilha React. As setas foram para a linha do título e aparecem com mouse. Sem
  JavaScript os cartões não quebram mais em linhas: ficam na fileira, com a barra de rolagem à vista. Seção nova "Parceiros" em `partners.astro`, depois da
  segurança (AD-391).
- 2026-12-18 — Retorno do usuário na `/preview`: logo e clique das abas. O logo do site inteiro passa a ser a versão
  horizontal do guia (`brand/logo/field-desk-horizontal.svg`, direto do original, em `components/brand.tsx`), no lugar do
  corte pequeno com o nome redigitado; a janela do produto mostra a faixa do mapa do menu real. O clique falhava só no
  servidor local: cada `astro build` apagava o cache de bibliotecas do `astro dev` aberto, e as ilhas respondiam 504. Cada
  um tem agora a sua pasta (`cacheDir` em `apps/site/astro.config.mjs`).
- 2026-12-18 — T12: conferência em `validation.md`. A fonte do título passa a vir junto com a página (`page.astro`,
  `@fielddesk/ui/fonts`), também nas páginas no ar; as setas do carrossel ganham nome, as quatro abas ficam no HTML e a
  cena presa respeita o cabeçalho fixo: no celular o título não sobe mais, fica no alto desde o começo.
- 2026-12-18 — T10 e T11: planos com a chave Mensal/Anual em `components/home/plans.tsx`, dúvidas, chamada final e o
  cabeçalho fixo em `site-menu.tsx` (painel de recursos no computador, tela cheia no celular). O endereço de um recurso
  (`#finance`) desce até o carrossel e leva ao cartão. Na chamada final a linha entra reta até o botão, com a janela no
  computador e o telefone no celular; o traçado que se enrolava saiu (AD-390).
- 2026-12-18 — T8, T9 e T9b: abas em `ways.tsx` (no celular as quatro cabem, sem virar pílula), "antes × com" em
  `before-after.astro`, faixas e matriz de 100 pontos em `linked.astro`, "Em breve" em `coming-soon.tsx` (era `.astro` no
  design; em TSX o teste do selo alcança os cartões) e segurança em `safety.astro`. Duas frases das faixas mudaram para
  dizer só o que o sistema faz sozinho: "Custo da rota calculado", porque lançar a despesa é um clique da pessoa, e
  "Vistoria enviada quando o sinal volta" no lugar do aviso no celular. Os pontos se enchem de marinho, não de âmbar
  (AD-390).
- 2026-12-18 — T6: cena presa em `assemble.astro`, com a GSAP. Diverge da D5 (AD-390): os arquivos soltos não inclinam,
  sem rota embolada, sem troca de fundo e sem rótulo decifrado; a ficha aparece com os lugares vazios e cada arquivo
  entra no seu, e a contagem por seção fecha a cena. No celular são quatro peças. Tela baixa demais (menos de 680 px no
  computador e 620 px no celular) ou "reduzir movimento" mostram a ficha montada, sem prender a rolagem. T7: bloco de
  campo em `field.astro`, com as seis cenas em `field-scenes.tsx`; "Na tela" virou "No celular".
- 2026-12-18 — T4 e T5, num envio só porque dividem o vocabulário de cenas de `apps/site/src/styles/site.css` (`play-*`
  com `--at`, `--time` e `--from`, e `take-turns`). Tipos de serviço em quatro lugares com dois nomes que se revezam (o
  oitavo é "O seu tipo de serviço"). O problema saiu da rota embolada do design para três provas concretas (AD-390): três
  datas do mesmo prazo, três arquivos soltos, uma planilha com o recebido em branco. Carrossel de onze recursos e o cartão
  final em `features.tsx`, cada um com a sua telinha em `feature-scenes.tsx`; "Logística" e "Dashboard" com o nome do menu
  do produto. Sem JavaScript os cartões quebram em linhas, porque sem ele o carrossel não anda. As cenas voltam ao início
  ao sair da tela.
- 2026-12-18 — T3: a janela do topo conta a história de um serviço em 25 s, com a GSAP em `hero.astro`. Diverge do
  `design.md` (D6): o laço passou de 18 para 25 s, para caber o cadastro preenchido campo a campo, que é de onde nascem o prazo e o
  honorário; a janela tem embaixo os quatro passos (Contratação, Vistoria, Laudo, Recebimento), que mostram onde a
  história está e levam até ela; o botão de pausar fica sempre visível; celular e laudo entram um de cada vez com a janela
  apagada atrás; no celular, o resumo do serviço fica embaixo do aparelho, e não por cima, e a cena só começa quando a pessoa chega nela.
- 2026-12-18 — T2: telas do produto em `apps/site/src/components/screens/` (janela, celular da vistoria, laudo) e o
  escritório inventado em `demo-office.ts`. São React sem JavaScript no navegador, para o `tsc` e os testes as
  conferirem. Conferidas com as telas reais de Serviços, Notificações, Agenda e Financeiro.
- 2026-12-18 — O usuário achou a primeira versão do topo "meio boba" e "cartunesca" e pediu algo técnico, limpo e
  profissional, com a skill `apple-design` (AD-390). Diverge do `design.md`: as fotos desenhadas em SVG viram fotos de
  patologia (trinca, infiltração, armadura exposta) calculadas por um programa, sem lugar nem pessoa real; saem o cursor
  com nome, o grão, o anel do botão e a curva que passa do ponto. A cena presa (D5) perde a inclinação, a rota embolada e
  os rótulos que se decifram; o quadro de luz e a fachada dão lugar às fotos novas.
- 2026-12-18 — Design liberado pelo usuário, com o aviso da Prospecção no topo. T1: GSAP no `apps/site`, opções `wide` e
  `preview` em `page.astro`, cores do bloco escuro, tipografia, observador de movimento e o topo sem a janela. As nove
  páginas no ar foram comparadas com as de antes e saem iguais.
  Mudou em relação ao design (D3): as cores do bloco marinho não são uma lista no `site.css`. A regra da AD-358 só aceita cor
  no tema, então `.night` virou um bloco de `packages/ui/src/theme.css` com as três cores de origem, e a derivação do tema
  roda de novo dentro dele. Uma tela clara ali dentro usa a classe `linen`.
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
