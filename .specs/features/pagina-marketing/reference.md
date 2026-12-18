# Referência: clickup.com

Estudo da página inicial do ClickUp, escolhida pelo usuário em 2026-12-18 como base da nova página de marketing do
Field Desk. Este documento descreve **como a página deles funciona**; o que vira página do Field Desk está em
`.specs/features/pagina-marketing/spec.md`.

**O que se aproveita**: estrutura, ritmo, tipo de componente, interação, animação e jeito de escrever. **O que não se
copia**: textos, ilustrações, fotos, logo, cores e código deles. Os textos deles aparecem aqui descritos, não
transcritos.

**Como foi medido**: em 2026-12-18, no Chrome, a 1440×900 e a 390×844, lendo estilos calculados, regras CSS,
animações ativas e quadros gravados. A página muda de uma visita para outra (eles testam versões diferentes do topo e
do bloco de recursos), então duas pessoas podem ver páginas diferentes.

Cada dado traz a origem: **M** medido na página, **V** visto nos prints ou na gravação, **I** inferido.

**Prints**: 124 imagens e os dados brutos em `.specs/features/pagina-marketing/clickup-prints.local/`, só neste computador (a pasta
`*.local` fica fora do git, porque o repositório é público e as imagens são deles).

| Pasta | O que tem |
| --- | --- |
| `1-desktop` | a página inteira, de 600 em 600 px |
| `2-animacoes` | quadros da animação do topo (`hero.png`), da cena da máscara (`agents.png`), do bloco escuro (`brain.png`) e a rolagem da cena |
| `3-interacoes` | abas, mosaico com o mouse em cima, selo que segue o cursor, números, pontos, botões, menu do celular |
| `4-menus` | os quatro menus abertos |
| `5-celular` | a página inteira a 390 px |
| `6-paginas-internas` | planos, página de um recurso, página de um setor, índice de recursos |
| `7-carrossel` | a outra versão do bloco de recursos: cartões, busca, celular |
| `8-movimento-reduzido` | a página com "reduzir movimento" ligado no aparelho |
| `9-dados-brutos` | medidas (estilos, animações e mapa da página em JSON), mais 34 quadros soltos das três animações e os scripts da coleta |

## 1. As ideias que fazem a página funcionar

1. **O produto é o herói, e ele se mexe.** Nenhuma captura de tela parada. As telas são HTML e CSS de verdade, com
   dados inventados, encenando uma história curta. Fica nítido em qualquer tela, pesa pouco e muda de texto sem
   regravar nada.
2. **Uma ideia por seção, sempre no mesmo molde**: título de duas batidas, uma linha de apoio e uma demonstração. O
   olho aprende o padrão em duas seções.
3. **Contraste de ritmo.** Branco e calmo, depois uma cena que prende a rolagem, depois um bloco preto inteiro, depois
   branco de novo, e o fim colorido. São cinco climas em 12.700 px; nenhuma tela é igual à anterior.
4. **Cor só onde importa.** Texto e botões são preto e cinza. A cor aparece no produto, nos degradês e no fim.
5. **Linhas finas em vez de caixas.** Grade de fios de 1 px com um brilho em cruz nos encontros organiza números, selos
   e listas sem empilhar cartão dentro de cartão.
6. **Voz técnica em letra de máquina.** Rótulos curtos em maiúsculas monoespaçadas (seções, colunas, legendas) dão o
   ar de "sistema" e separam o rótulo do texto corrido.
7. **O mesmo botão, seis ou sete vezes**, com o texto ajustado à seção, e sempre uma frase ao lado que tira o medo
   (grátis, sem cartão).

## 2. Mapa da página

Altura total de 12.700 a 13.200 px, conforme a versão (M, 1440 px).

| # | Seção | Posição / altura | Fundo | Papel na história |
| --- | --- | --- | --- | --- |
| 0 | Faixa de aviso e menu fixo | 0 / 100–140 | branco translúcido | orientar |
| 1 | Topo com a janela viva | 140 / 1121 | branco | prometer e já mostrar |
| 2 | Faixa de logos | dentro do topo | branco | confiança imediata |
| 3 | O problema | 1325 / 731 | branco | dar nome ao inimigo |
| 4 | Tudo num lugar (mosaico ou carrossel) | 2056 / 1146 | branco | amplitude |
| 5 | Cena presa na rolagem | 3201 / 1606 | branco → salmão | emoção, a ideia grande |
| 6 | Bloco escuro com nove cenas | 4807 / 2653 | preto | profundidade técnica |
| 7 | Soluções por equipe (abas) | 7460 / 820 | cinza muito claro | "isto é para mim" |
| 8 | Números de impacto | 8280 / 659 | branco | prova racional |
| 9 | Depoimentos | 8939 / 953 | branco | prova humana |
| 10 | Duas linhas divididas | 9892 / 1017 | branco | prova de mercado |
| 11 | Segurança | 10909 / 375 | branco | tirar a última objeção |
| 12 | Chamada final | 11284 / 436 | degradê com grão | fechar |
| 13 | Rodapé | depois | branco | navegação completa |

**Como as partes se separam** (M, V): não há linha divisória entre seções. O que separa é (a) 80 px de respiro em cima
e embaixo, cerca de 150 px entre blocos no computador e 60 px no celular; (b) troca de fundo com **canto de 35 px** nos
blocos cheios, que têm 1400 px de largura e deixam 20 px de branco de cada lado; (c) o bloco escuro começa encaixado,
com canto redondo, e **cresce até a borda da tela enquanto se rola**.

## 3. Base visual

### Texto (M)

| Uso | Fonte | Tamanho / linha | Peso | Entreletra |
| --- | --- | --- | --- | --- |
| Título do topo | Plus Jakarta Sans | 60 / 66 | 700 | −2,1 px |
| Título da cena presa | Plus Jakarta Sans | 76 / 79,8 | 700 | −3,04 px |
| Título do bloco escuro | Plus Jakarta Sans | 80 / 96 | 700 | −3,2 px |
| Título interno do bloco escuro | Plus Jakarta Sans | 44 / 48,4 | 650 | −1,76 px |
| Título de seção | Plus Jakarta Sans | 48 / 60 | 650 | −1,68 px |
| Título da chamada escura | Plus Jakarta Sans | 56 / 64,4 | 700 | −2,24 px |
| Título da chamada final | Plus Jakarta Sans | 60 / 66 | 700 | −2,1 px |
| Título de aba e de linha dividida | Plus Jakarta Sans | 40 / 47 a 48 | 650 | −1,6 px |
| Título de segurança | Plus Jakarta Sans | 34 / 40,8 | 650 | −1,36 px |
| Título de cartão | Plus Jakarta Sans | 22 a 26 / 32,5 | 650 | −0,91 px |
| Apoio do topo | Inter | 22 / 28, #646464 | 400 | −0,5 px |
| Apoio de seção | Inter | 18 / 24, #838383 | 500 | — |
| Texto de cartão | Inter | 15, #646464 | 400 | — |
| Rótulo | Sometype Mono, maiúsculas | 14 a 16 | 500 | — |

- A entreletra é sempre perto de −3,5 a −4% do tamanho: é isso que deixa o título "compacto e caro".
- **Título que apaga**: os títulos de seção são pintados com degradê de #202020 para #8f8f8f (97°), recortado no texto.
  A segunda metade da frase fica cinza. No bloco escuro, o degradê é vertical, de cinza embaixo para branco em cima, e
  uma palavra vai em itálico.
- Títulos de aba e de segurança fazem a mesma coisa por linha: primeira linha preta, segunda cinza.

### Cor, canto, sombra e espaço (M)

| Item | Valor |
| --- | --- |
| Texto principal / apoio / discreto | #202020 / #646464 / #838383 |
| Cor de destaque nos rótulos | roxo, perto de #6647F0 |
| Superfícies claras | #fafafa, #f0f0f0, fio #e8e8e8 |
| Largura do conteúdo | 1080 px (molduras de 1120 e 1160; blocos cheios de 1400) |
| Margem lateral | 40 px no computador, 20 px no celular |
| Cantos | 8, 12, 14, 15, 18, 20, 24, 35 px, crescendo com o tamanho da peça |
| Sombra de cartão | `0 0 1px` a 27% + `0 1px 2px` a 5% |
| Sombra de painel solto | `0 8px 30px` a 8% |
| Sombra da janela do topo | `0 24px 60px -12px` a 28% |
| Sombra da janelinha no cartão | anel de 1 px a 6% + `0 2px 4px` a 4% + `0 16px 40px -16px` a 18% |
| Quebras de tela | 900 e 600 px principalmente; 1100 e 1200 para ajustes |

### Botões (M, V)

| Tipo | Aparência | Detalhe |
| --- | --- | --- |
| Principal do topo | #202020, texto branco 18 px 650, altura 52, canto 15 | com o mouse em cima, surge um **anel de degradê que gira** (volta em 1,5 s, linear) |
| Principal das seções | igual, canto 12 | texto próprio da seção |
| Menu | altura 32, canto 8, 14 px 600 | "Entrar" cinza, "Criar conta" preto |
| Secundário | #f0f0f0, texto preto | escurece de leve |
| Sobre fundo colorido | branco, texto preto | — |
| Selo acima do título | pílula com borda de degradê que gira (1,5 s) | leva a uma novidade |

Frase de apoio de 12 a 14 px logo abaixo do botão do topo: de graça, sem cartão.

### Curvas e tempos (M)

| Nome dado aqui | Curva | Onde |
| --- | --- | --- |
| natural | `cubic-bezier(.5,0,.5,1)` | deslocamento de peças |
| saída suave | `cubic-bezier(.165,.84,.44,1)` e `(.22,1,.36,1)` | entrada de cartões |
| comum | `cubic-bezier(.25,.46,.45,.94)` | troca de cor e borda, cenas dos cartões |
| salto | `cubic-bezier(.175,.885,.32,1.275)` | peça que "assenta" |
| padrão | `cubic-bezier(.4,0,.2,1)` | menus |

| Movimento | Duração |
| --- | --- |
| Borda e cor com o mouse em cima | 0,1 a 0,25 s |
| Troca de estado (aba, acordeão) | 0,2 a 0,4 s |
| Entrada de peça numa cena | 0,55 a 1,1 s, atrasos de 0,15 a 0,5 s entre peças |
| Contorno que se desenha | 2,2 s |
| Brilho que respira | 2 s, indo e voltando |
| Anel de degradê do botão | 1,5 s por volta, linear |
| Degradê de borda dos cartões escuros | 4 a 4,5 s por volta |
| Texto com brilho passando | 3 s |
| Faixas que correm sem parar | 30 s (cartões) e 60 s (logos) |

## 4. Como eles fazem

| Peça | Como é feita | Origem |
| --- | --- | --- |
| Página | Next.js | M |
| Animação ligada à rolagem | GSAP com ScrollTrigger (cena presa por `pin-spacer`) | M |
| Cenas dos cartões | `@keyframes` puros: 205 animações e 450 regras animadas no CSS da página | M |
| Telas do produto | HTML, CSS e SVG, com classes próprias por tela (lista, conversa, janela) | M |
| Fundo da chamada escura | uma única tela WebGL (Three.js), 1440×471 | M |
| Vídeo | só nos depoimentos (toca com o mouse em cima) e no vídeo de apresentação; **nenhuma tela do produto é vídeo** | M |
| Lottie ou Rive | não usam | M |
| Desenhos | 171 SVGs e 334 imagens na página | M |
| Teste de versões | topo e bloco de recursos mudam de visita para visita | M |

**Detalhe que economiza trabalho**: as cenas só rodam quando o cartão está visível ou com o mouse em cima; fora disso
ficam pausadas (M: várias animações em `paused`, e no celular a regra depende de "cena visível").

**Onde eles erram** (M, com "reduzir movimento" ligado): há regras de CSS para isso, mas a conversa do topo continua
passando, a faixa de logos continua trocando e a cena presa continua existindo. No Field Desk isso precisa ficar certo.

## 5. Seção por seção

### 5.0 Faixa de aviso e menu

- **O que é**: uma faixa fina com uma novidade (some ao fechar) e um menu de 60 px que fica preso no topo.
- **Construção** (M): fundo branco translúcido com desfoque que aumenta para cima; logo à esquerda, quatro menus com
  painel, dois links simples, e à direita "Ver demonstração" (só texto), "Entrar" (cinza) e "Criar conta" (preto).
- **Painel** (V): abre ao passar o mouse, na largura toda. Colunas com rótulo monoespaçado; cada item tem ícone, nome e,
  nos mais importantes, uma linha de explicação. Etiquetas "novo" e "em breve". À direita, um cartão de novidade ou
  de cliente.
- **Movimento** (M): o conteúdo das colunas entra de −10 px para 0 com opacidade; ao trocar de menu, o antigo sai
  subindo 5 px e o novo só aparece, sem deslizar (evita balanço). "Ver demonstração" ganha um brilho que passa (3 s)
  ao abrir a página e com o mouse em cima.
- **Celular** (V): logo, "Criar conta" e o botão de menu. O menu ocupa a tela, com itens grandes (cerca de 22 px), seta
  para os que têm filhos e "Entrar" preso embaixo. O segundo nível desliza com "voltar" no topo.

### 5.1 Topo com a janela viva

- **O que é**: tudo alinhado **à esquerda**, não centralizado: selo, título de uma linha, apoio de duas linhas, dois
  botões, frase de apoio, estrelas com a contagem de avaliações e, logo abaixo, a janela do produto que passa da dobra (começa em 503 px, 758 px de altura).
  O corte da janela na dobra é de propósito: convida a rolar.
- **Outra versão** (V): a janela aparece inclinada em perspectiva, com botão de tocar vídeo.
- **Janela** (V): barra superior com nome da empresa e busca, barra lateral preta com ícones, lista de tarefas à
  esquerda e conversa à direita.

**Roteiro da animação** (V, quadro a quadro; laço de 17 a 20 s):

| Momento | O que acontece | Técnica |
| --- | --- | --- |
| 1 | duas pessoas escrevem na conversa | mensagem sobe e aparece |
| 2 | alguém pergunta ao assistente | nome marcado em destaque |
| 3 | "procurando…" com brilho passando | degradê que corre no texto |
| 4 | resposta com as datas em negrito | texto entra por partes |
| 5 | pedem para criar uma tarefa | — |
| 6 | a linha nova entra na lista, com um **cursor com nome** apontando | linha desliza, cursor anda |
| 7 | outro cursor, de uma pessoa, muda data e prioridade | célula pisca e troca |
| 8 | a lista vira quadro | o sublinhado da aba escorrega |
| 9 | dois cursores arrastam cartões ao mesmo tempo | cartão inclina enquanto é arrastado |
| 10 | pedem um plano | — |
| 11 | a tela escurece e limpa com desfoque | passagem de cena |
| 12 | aparece o painel pronto | blocos entram em sequência |
| 13 | um cursor digita na caixa de pergunta e recomeça | — |

- **O que ensina**: cada passo mostra **causa e efeito entre partes do produto** (a conversa muda a lista). É uma
  história, não um passeio por telas. Os cursores com nome dão vida e mostram colaboração sem uma palavra.
- **Celular** (V): a janela **some**. No lugar, uma grade de ícones dos produtos e um segundo botão. Título em duas
  linhas, botão na largura toda.

### 5.2 Faixa de logos

- **Construção** (V): rótulo monoespaçado pequeno e uma linha de logos cinza.
- **Movimento** (M): os logos não correm; **trocam de lugar no próprio lugar**. Sai com opacidade, desfoque de 5 px e
  escala 0,8; entra com o inverso, um depois do outro. Muito mais elegante que letreiro. (Tempo de cada troca: não
  medido; em outra faixa do site, 60 s por volta.)

### 5.3 O problema

- **O que é**: título com um número forte, uma linha de apoio que dá nome ao inimigo, e o desenho de uma **corda cinza
  embolada com três nós**. Cada nó guarda ícones soltos (aplicativos, assistentes, perguntas sem resposta). Embaixo, três
  colunas ligadas aos nós por linhas finas em ângulo, cada uma com título e um número em negrito.
- **Movimento** (V): um selo "tocar vídeo" **segue o cursor** sobre o desenho (conferido a 300 e a 900 px).
- **Celular** (V): vira deslize horizontal, um nó por vez.
- **O que ensina**: a dor vem antes da solução, é desenhada (dá para entender sem ler) e é medida em números.

### 5.4 Tudo num lugar

Duas versões em teste.

**Mosaico** (M, V): grade de cerca de 60 quadradinhos com ícone e nome, fios de 1 px e quatro peças grandes no meio
(2×2) com miniatura do produto e degradê colorido no topo. As quatro bordas somem em degradê, como se a grade
continuasse. Com o mouse em cima, o quadradinho ganha contorno preto, sombra e texto preto; a peça grande sobe com
sombra. No celular, quatro colunas.

**Carrossel com busca** (M, V), a versão mais útil para nós:

| Parte | Medida |
| --- | --- |
| Busca | 440×48, pílula, centralizada sob o título |
| Trilho | `scroll-snap` obrigatório, espaço de 16, recuo lateral de 140 no computador e 20 no celular |
| Cartão | 380×444 no computador, 300×388 no celular; canto 24; fundo #fafafa; borda #e8e8e8 |
| Com o mouse em cima | a borda escurece em 0,1 s, nada mais se move |
| Dentro do cartão | ícone colorido e nome (22 px, 650); descrição de até duas linhas (15 px); etiquetas; janelinha do produto |
| Etiquetas | 12 px, pílula, borda #e8e8e8, recuo de 10; a última é "+N" em fundo #f1f1f1; todas são links |
| Janelinha | encosta na base do cartão, cantos só em cima, sobre um brilho radial da cor do tema (22% de força) |
| Controles | linha de progresso à esquerda (o traço mostra onde está e quanto cabe) e setas redondas de 40 à direita; seta desligada na ponta |
| Último cartão | diferente: etiquetas passando sem parar atrás de um número enorme, texto curto e dois botões |

**Busca, passo a passo** (V, testado):

1. Ao digitar, abre uma lista logo abaixo, com o recurso à esquerda e o grupo dele em cinza à direita; a primeira
   opção já vem marcada.
2. Sem resultado, mostra uma linha curta com o link para ver todos.
3. Ao escolher, o carrossel **anda até o cartão**, a borda do cartão acende na cor do grupo com um halo, a descrição
   **troca para a do recurso procurado** e a etiqueta dele vem para a frente, acesa.

Cada janelinha mostra uma ação acontecendo, não uma tela vazia: uma faixa colorida com nome conta em uma frase o que
acabou de ser feito.

### 5.5 Cena presa na rolagem

- **O que é**: o momento de emoção. Um título enorme, dois botões e um objeto 3D. Ao rolar, a tela **prende** e a
  rolagem passa a comandar a cena.
- **Roteiro** (V): o objeto se solta e diminui; o fundo vai do branco a um degradê salmão com grão; uma silhueta sobe
  de baixo; o objeto encaixa nela; a silhueta vira foto; rótulos monoespaçados **se decifram** (letras embaralhadas
  que viram palavra) com linhas finas apontando; alguns rótulos ficam desfocados, o que dá profundidade; por último
  aparece o botão. O bloco termina com cantos redondos.
- **Construção** (M): GSAP com ScrollTrigger, cerca de 1.700 px de rolagem, ida e volta seguem o dedo.
- **O que ensina**: só **uma** cena dessas na página inteira. Duas cansariam.

### 5.6 Bloco escuro

- **O que é**: 2.650 px de fundo preto. Abre com o logo do produto, título de 80 px e uma linha monoespaçada de
  plataformas. Um brilho azul e laranja nasce por trás da primeira grade.
- **Grade de três** (V): fios finos; em cada coluna, rótulo monoespaçado, duas linhas e uma miniatura (janelas
  empilhadas, menu, tabela de chave e valor).
- **Grade de seis cenas** (M, V), 3×2, cada uma animada à sua maneira:

| Cena | Movimento |
| --- | --- |
| Memória | degradê corre pela borda, 4 s |
| Roda de opções | nomes giram na vertical, o do meio aceso |
| Cartões de papéis | pilha que se abre |
| Conexões | peças entram pelos lados (1,1 s, atrasos de 0,25 e 0,5 s) e os contornos se desenham (2,2 s) |
| Coleta | três pontos pulsam (1,2 s) e etiquetas flutuam, umas desfocadas |
| Relatório | barra de progresso e texto subindo |

  Com o mouse em cima, o fundo do cartão clareia em 0,22 s e a cena toca.
- **Fechamento** (M): título, botão branco e link sobre o degradê WebGL com linhas pontilhadas andando.
- **Celular** (V): uma coluna; a cena toca quando entra na tela, porque não há mouse.

### 5.7 Soluções por equipe

- **Construção** (V): pílulas no centro; painel cinza muito claro com canto redondo. À esquerda, título de duas linhas (a
  segunda cinza), parágrafo, "substitui" com ícones e três itens com visto. À direita, quatro cartões brancos com
  rosto e uma frase de resultado cada, e um botão preto pequeno.
- **Movimento** (M): a pílula ativa ganha borda azul e um **pulso** que se abre e some (0,4 s). O conteúdo troca sem passagem visível nos prints (V).
- **Celular**: não aparece.

### 5.8 Números de impacto

- **Construção** (M, V): título à esquerda, botão à direita; quatro colunas separadas por fio, com brilho nos
  encontros. Em cada uma: rótulo roxo monoespaçado, número grande em cima, **vazio no meio** e texto pequeno embaixo.
  Nota com a fonte do estudo. Sem animação.

### 5.9 Depoimentos

- **Construção** (M, V): título com selos de prêmio à direita; três retratos em pé com degradê escuro embaixo, frase
  curta, nome, cargo e logo. Com o mouse em cima, o retrato vira **vídeo sem som** e aparece "tocar". Não aparece no
  celular.

### 5.10 Duas linhas divididas

- **Construção** (M, V): grade em cruz de fios. Em cima, rótulo, título e botão de um lado, e duas faixas de selos
  correndo em **sentidos opostos** do outro, sumindo nas bordas. Embaixo, uma **matriz de 500 pontos** que se enche de
  cor até 85% e, do outro lado, título e dois números.

### 5.11 Segurança

- **Construção** (V): título de duas cores, uma linha, "suporte 24/7" e quatro selos em colunas de fio, com legenda
  monoespaçada. Curta de propósito: 375 px.

### 5.12 Chamada final

- **Construção** (M, V): bloco de 1400 px, canto de 35, degradê forte com grão, ícone do aplicativo, título de duas
  linhas em branco, botão branco, e a janela do computador com o celular ao lado saindo pela base. No celular, só o
  telefone.

### 5.13 Rodapé

- Notas das afirmações da página, logo, cinco colunas de links (fundo em pílula com o mouse em cima), redes, selos e
  linha legal. No celular, sanfona.

## 6. Páginas internas

| Página | O que vale guardar |
| --- | --- |
| **Planos** | título com degradê, selo de garantia, chave mensal/anual com a economia escrita, quatro cartões (o recomendado é **preto**), "tudo do anterior, mais", comparação completa recolhida, calculadora de economia com controle deslizante, perguntas, chamada final |
| **Página de um recurso** | topo dividido com a tela saindo pela direita; tabela **sem × com** (vermelho e verde); linhas alternadas em que a tela é recortada: o elemento de que se fala está nítido e o resto, desfocado; faixa preta com chamada no meio da página; grades de ícones 3×3 (recursos) e 4×4 (aparelhos e plataformas); perguntas |
| **Página de um setor** | os mesmos módulos com textos e dados do setor; duas faixas de integrações correndo em volta do logo; modelos prontos; depoimentos; artigos |

O site deles é um **jogo de módulos**: as páginas internas repetem os blocos da inicial com outro texto.

## 7. Como eles escrevem

| Regra | Como aparece |
| --- | --- |
| Promessa curta | título do topo com até 7 palavras, sem adjetivo |
| Duas batidas | o título de seção é uma frase com virada: afirmação e consequência |
| Resultado antes do recurso | primeiro o que muda na vida, depois o nome da função |
| Inimigo com nome | a dor ganha apelido e número antes de aparecer a solução |
| Uma linha de apoio | até 12 palavras, nunca um parágrafo |
| Verbo na frente | texto de cartão começa com a ação |
| Fato no lugar de elogio | número com fonte, nunca "o melhor" sem prova |
| Botão que diz o que acontece | o texto do botão combina com a seção |
| Medo resolvido ao lado do botão | sem custo, sem cartão, sem compromisso |
| A demonstração fala | a tela animada conta o que o texto não precisa dizer |

## 8. O que muda no celular

| Seção | No celular |
| --- | --- |
| Menu | tela cheia, dois níveis, "Entrar" preso embaixo |
| Janela viva | trocada por uma grade de ícones |
| Problema | deslize horizontal |
| Mosaico / carrossel | quatro colunas / cartão de 300 px com a ponta do próximo aparecendo |
| Cena presa | aparece já montada, com os rótulos; se a rolagem prende no celular, não foi medido |
| Bloco escuro | uma coluna, cena toca ao aparecer |
| Abas e depoimentos | **somem** |
| Números | empilhados |
| Chamada final | só o telefone |
| Rodapé | sanfona |

## 9. O que não foi medido

- Tempo de cada troca da faixa de logos e das etiquetas do último cartão.
- A cena presa em tablet e em celular (no celular só foi vista pronta, em tela simulada).
- Páginas depois do cadastro e a página de pequenas empresas (recusou a visita).
- Desempenho em rede lenta.
