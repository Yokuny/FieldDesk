# Página de marketing — Design

**Spec**: `.specs/features/pagina-marketing/spec.md`. **Base**: `.specs/features/pagina-marketing/reference.md`.
Escrito em 2026-12-18, depois das respostas do usuário. Decisões: AD-386, AD-387 e AD-388.

## Respostas do usuário (2026-12-18)

| # | Pergunta | Resposta |
| --- | --- | --- |
| 1 | Cena presa na rolagem | **Fotos, PDFs e áudios** espalhados que se juntam e viram a ficha de um serviço (troca bilhete, recibo, folha de calendário e pasta) |
| 2 | Fundo | Linho bem claro, quase branco |
| 3 | Título do topo | **Prospecção, contratação, planejamento e execução em um lugar só** (troca "Da contratação ao recebimento, num lugar só.") |
| 4 | Segundo botão | Sim: "Ver planos" |
| 5 | Depoimento | Não por agora: a seção não entra |
| 6 | Busca no carrossel | Não respondida. Segue o padrão da spec: entra por último (T14) |
| 7 | Mais automação no serviço que não é judicial | Não respondida. A página não depende dela; continua no `docs/roadmap.md` |

## O que muda em relação à spec

| Assunto | Spec | Agora |
| --- | --- | --- |
| Prospecção na página | não aparecia | está no título; ganha cartão no carrossel e um aviso embaixo dos botões do topo (D8) |
| Peças da cena presa | cinco objetos de papel | fotos, PDFs e áudios (D5) |
| Nome da cena | "Do papel espalhado ao serviço" | "Dos arquivos soltos ao serviço" |
| Fundo claro | só na página inicial | no site todo, para a cor não mudar ao trocar de página (D3) |
| Funções que ainda não existem | proibidas, e nenhuma menção a inteligência artificial | entram numa seção só, com o selo "Em breve" (D11, AD-388) |
| `/security` | — | mantém a ilustração dela; a AD-386 vale só para a página inicial |

## Overview

```
apps/site/src/
  pages/preview.astro        a página nova enquanto é construída (fora dos buscadores) → vira index.astro na T13
  components/home/           uma seção por arquivo, na ordem da página
  components/screens/        as telas do produto em HTML: janela, celular, listas, calendário, ficha, laudo
  components/screens/demo-office.ts   o escritório inventado (nomes, valores, dias)
  layouts/page.astro         largura total opcional, fora dos buscadores opcional
  styles/site.css            bloco escuro, grão e tempos de movimento

Movimento:  CSS puro ........... cenas pequenas, faixas, troca de palavras, entrada de seção
            GSAP ............... só dois arquivos: janela do topo e cena presa
            React (ilhas) ...... carrossel, abas, sanfona, menu, chave mensal/anual
```

## Decisões

### D1 — Continua em Astro, com GSAP em dois lugares (AD-387)

O usuário liberou trocar a tecnologia. Nada do que a base faz pede outra: lá, o Next.js serve a centenas de páginas e a
testes de versão. Aqui a página sai em HTML pronto, e trocar obrigaria a refazer as outras oito.

- `gsap` 3.15.1 só no `apps/site`. Medido em 2026-12-18 com esbuild: **46 kB** compactado com o ScrollTrigger. Os
  plugins extras (decifrar texto, desenhar traço) somariam 5 kB e não entram: o traço se desenha com
  `stroke-dashoffset`, e o rótulo que se decifra é uma troca de letras de poucas linhas na própria cena.
- Cada cena tem o próprio `<script>` no `.astro`; o Astro empacota, aceita TypeScript e inclui uma vez por página.
- Sem camada em volta da GSAP. Só `hero.astro` e `assemble.astro` importam a biblioteca.
- **Descartado**: animação por rolagem só em CSS (`animation-timeline`), porque o laço do topo pediria a GSAP do mesmo
  jeito e seriam duas formas de fazer a mesma coisa; Motion para React, que exigiria hidratar o topo inteiro; Three.js, usado na base para um fundo só.

### D2 — O HTML é o quadro final; o JavaScript só anima (AD-386)

Toda tela do produto é escrita no estado **final** da cena. O JavaScript volta a cena ao começo e a toca.

- Sem JavaScript, com erro ou com "reduzir movimento", a pessoa vê a cena pronta. Não existe uma segunda versão da
  página para esse caso (MKT-01 AC-03, MKT-05 AC-02).
- O primeiro quadro do topo é o serviço concluído. Depois de 1 s ele desfoca e o laço começa: é a mesma passagem do fim
  do laço, então não há salto quando o JavaScript chega.
- As telas são componentes só do site, com os tokens de `packages/ui/src/theme.css`. Não importam nada de `apps/web`.
- **Palavras do app** (status, "Prazos", "Agenda") saem das mesmas chaves do `packages/i18n` que o app usa: se o app
  muda a palavra, a página muda junto. **Dados inventados** ficam em `demo-office.ts`, com dia da semana e dia do mês,
  sem mês nem ano, para não envelhecerem.
- Cada tela é `aria-hidden`, com uma descrição única ao lado para leitor de tela (MKT-01 AC-04).

### D3 — Cores: três fundos, sem tema novo

| Fundo | Como | Onde |
| --- | --- | --- |
| Linho quase branco | `bg-surface-raised`, que já existe no tema | site todo |
| Branco | `bg-white` | telas do produto e cartões |
| Marinho | classe `.night` no `site.css` | seção 6, plano recomendado, chamada final |

Testado numa página descartável em 2026-12-18: trocar `--theme-main` numa seção **não** funciona, porque as cores
derivadas são calculadas uma vez em `:root`; e a classe `.navy` do app não muda nada dentro de uma seção e ainda traz o
ciano, que a AD-384 proíbe na marca. O que funciona é redeclarar as cores já derivadas. Bloco testado:

```css
.night {
  --background: #14213d;
  --foreground: #f1ece3;
  --muted-foreground: #b9bccb;
  --border: #2f3b57;
  --primary: #ffb020;
  --highlight: #ffb020;
  --ring: #ffb020;
}
```

Este é o mínimo testado (fundo, texto, apoio, borda e âmbar). Pela mesma razão, **toda** cor derivada que um componente
leia ali dentro precisa estar no bloco, senão aparece a versão clara. A T1 completa a lista com o que `button`, `item`,
`tabs`, `carousel` e `badge` usam (entre elas `--impact`, `--card`, `--muted`, `--accent`, `--secondary`,
`--primary-foreground` e `--primary-hover`) e confere cada um deles dentro de `.night`.

Contraste calculado: texto 13,6; texto de apoio 8,5; âmbar sobre marinho 8,7. **Âmbar sobre linho dá 1,7 e nunca vira
texto**: no claro, âmbar só preenche e traça; palavra em destaque usa `--highlight`.

### D4 — Tipografia

Geist e Geist Mono. Medidas da base adaptadas: a Geist é mais larga, então o topo desce de tamanho para o título do
usuário caber em duas linhas no computador.

| Papel | Computador | Celular | Peso | Entreletra |
| --- | --- | --- | --- | --- |
| Título do topo | 56 / 62 | 36 / 40 | 700 | −0,035em |
| Título de seção | 48 / 53 | 32 / 36 | 650 | −0,03em |
| Título do bloco escuro | 80 / 88 | 44 / 48 | 700 | −0,04em |
| Título de aba e de linha | 40 / 46 | 28 / 32 | 650 | −0,02em |
| Apoio | 20 / 30 | 17 / 26 | 400 | 0 |
| Rótulo | 12 / 16, maiúsculas, Geist Mono | igual | 500 | 0,06em |

O topo é centralizado, com a janela embaixo e não ao lado: o título precisa dos 1.080 px de largura para caber em duas
linhas (em 944 px já são três). Medido com a fonte real: em 56 px o título quebra em "Prospecção, contratação, planejamento / e execução em um lugar
só"; em 36 px, num celular de 360 a 390, ocupa cinco linhas e nenhuma palavra é cortada.

**Título em duas metades**: uma chave só no dicionário, com quebra de linha no texto; o componente `split-title.astro`
pinta a segunda linha mais clara. Evita duas chaves com meia frase cada.

**Título da aba do navegador**: "Field Desk: gestão de serviços técnicos". O título do topo tem 63 letras e seria
cortado na busca do Google.

### D5 — Cena presa: dos arquivos soltos ao serviço

Um serviço aberto, "Inspeção predial · Condomínio Aroeira", recebe os arquivos que estavam espalhados.

| Peça solta | Aparência | Onde encaixa | Existe hoje em |
| --- | --- | --- | --- |
| 3 fotos (trinca, fachada, quadro de luz) | desenhadas em SVG, com borda branca | Vistoria · Fotos | `campo-vistorias` |
| 2 áudios (0:42 e 1:15) | balão com onda sonora | Vistoria · Áudios | `campo-vistorias` |
| 2 PDFs (contrato, planta) | folha com a ponta dobrada e "PDF" | Anexos do serviço | `servico-pasta-anexos` |

O áudio encaixa na vistoria, e não nos anexos, porque o anexo do serviço não aceita áudio
(`CASE_ATTACHMENT_LIMIT`). A cena não mostra transcrição: o sistema não faz.

| Progresso | O que acontece |
| --- | --- |
| 0–20% | título no centro; as sete peças flutuam em volta, inclinadas; a rota embolada passa entre elas |
| 20–55% | o fundo vai do linho ao âmbar claro com grão; as peças endireitam e andam para o centro; a rota desembola |
| 55–80% | a ficha aparece por baixo e cada peça encaixa no seu lugar, uma de cada vez |
| 80–100% | rótulos se decifram em volta (3 FOTOS NA VISTORIA, 2 ÁUDIOS NA VISTORIA, 2 PDFS NOS ANEXOS) e o botão aparece |

- `ScrollTrigger` com `pin` e `scrub`: 1.600 px no computador; 900 px e três peças (uma de cada tipo) no celular.
- A posição de partida é a única coisa calculada; a de chegada é o lugar da peça na ficha, dado pelo próprio HTML.
- `gsap.matchMedia()` separa computador, celular e "reduzir movimento". Neste último nada é registrado: fica a ficha
  montada, sem prender a rolagem.

### D6 — Janela do topo

Roteiro da seção 1 da spec, sem mudança: começa na contratação, com um serviço de tipo próprio. O que nasce sozinho tem
traço âmbar; o que a pessoa faz tem cursor com nome.

- Uma linha do tempo da GSAP em laço, com um rótulo por passo. Anda só com a janela na tela (`toggleActions` do
  ScrollTrigger).
- Botão de pausar com `aria-pressed`, visível com o mouse em cima e no foco do teclado; no celular, sempre visível.
- Altura reservada no HTML, para nada empurrar a página quando o JavaScript chega.
- No celular, só o aparelho da história, com os avisos chegando por cima.

### D7 — Cenas pequenas em CSS

- Um `IntersectionObserver` para a página toda marca `data-visible` nas seções e cenas. O CSS parte disso: entrada da
  seção uma vez, e laço parado enquanto a cena está fora da tela.
- A seção só começa escondida depois que o próprio script marca o documento (`data-motion` no `<html>`). Sem JavaScript a
  marca não existe e tudo aparece, como pede a D2.
- Todo laço e toda entrada ficam dentro de `@media (prefers-reduced-motion: no-preference)`. Quem pede menos movimento
  recebe o quadro final porque a regra nunca se aplica, e não porque outra a desfaz.
- Tempos e curvas da spec viram variáveis no `site.css`.
- Grão: ruído SVG de poucos bytes, embutido no CSS, por cima do degradê.

### D8 — Prospecção, dita como ela é

O título promete Prospecção primeiro. Hoje ela só encontra processos da Justiça (publicações dos tribunais) e só vem no
plano Completo. Para a promessa valer para quem lê:

- linha pequena embaixo dos botões do topo: "Prospecção para serviços na Justiça, no plano Completo.";
- primeiro cartão do carrossel: "Prospecção — Processos da sua região que pedem um técnico.", com o rótulo do plano; a
  janelinha mostra um processo entrando na lista e virando serviço;
- a aba "Na Justiça" ganha o item, com o mesmo rótulo.

Todo recurso que depende de plano tem o campo do plano na tabela de recursos, e um teste trava o cartão sem rótulo
(MKT-03 AC-02).

### D9 — Construir sem publicar pela metade

Cada envio para a `main` publica o site. A página nova cresce em `/preview`, com `noindex` e sem link de lugar nenhum.
A página atual fica no ar até o usuário aprovar; a T13 troca tudo de uma vez e apaga `/preview`, o `index.astro` antigo,
as capturas de `public/screens/` e as ilustrações da página inicial. Fica só `public/images/security.webp`.

Três peças são divididas com as páginas no ar e por isso só mudam nelas na T13. Até lá:

- **cabeçalho**: o novo nasce em `/preview`, porque os links dele apontam para seções que a página atual não tem;
- **fundo**: `page.astro` recebe o fundo novo por opção, ligada só em `/preview`;
- **planos**: a página nova usa um componente próprio (`components/home/plans.tsx`); o `components/plans.tsx` de hoje não é
  tocado e sai na T13, junto com o teste dele.

### D10 — Ilhas React

| Peça | Componente | Quando carrega |
| --- | --- | --- |
| Carrossel de recursos | `@fielddesk/ui` `carousel` | ao aparecer |
| Jeitos de trabalhar | `@fielddesk/ui` `tabs` | ao aparecer |
| Dúvidas | `@fielddesk/ui` `faq-list` | ao aparecer |
| Planos, com a chave mensal/anual | `components/home/plans.tsx`, novo (D9) | ao aparecer |
| Menu com painel e menu do celular | componente novo do site | com a página parada |

O HTML das ilhas sai pronto na publicação: texto, cartões e preços existem sem JavaScript. O plano recomendado é o mesmo
da tela de planos do app.

### D11 — Seção "Em breve" (AD-388)

Pedido do usuário em 2026-12-18: mostrar já na página o editor de laudos e o resumo do processo, que ainda serão feitos
(`editor-laudos`). Quem assina hoje não recebe essas funções, então elas ficam numa seção própria, entre "Uma coisa puxa a
outra" e "Segurança", depois de tudo o que já funciona.

- **Rótulo**: EM BREVE
- **Título**: Da vistoria ao laudo, / tudo na mesma tela.
- **Apoio**: O próximo passo do Field Desk.

| Cartão | Texto | Cena |
| --- | --- | --- |
| Editor de laudos | Áudios transcritos, fotos, documentos e assinaturas ao lado do texto que você escreve. | à esquerda, o material do serviço; a onda do áudio toca e o texto aparece linha a linha; uma foto vai para a página; o cursor da pessoa corrige uma palavra |
| Resumo do processo | Anexe os documentos do serviço, como os autos de um processo, e tenha a visão geral para ler ou ouvir no caminho. | uma pilha "Autos · 412 páginas" vira quatro linhas, cada uma com a página de origem; embaixo, um áudio de 4 minutos começa a tocar |

- **Linha de fecho**: "A transcrição e o resumo vão usar inteligência artificial. Quem analisa, conclui e assina é você."
- Cada cartão leva o selo, e não só a seção. Sem data, sem plano, sem preço e sem botão "Começar" ao lado.
- Nunca "laudo gerado" nem "laudo automático": o sistema prepara, a pessoa escreve.
- Nada disso entra no topo, na cena presa, no carrossel, nas abas, nos planos ou no menu. A cena presa continua sem
  transcrição (D5).
- O que já existe continua com o que é de hoje: assinatura dos presentes, quadro de fotos, pré-visualização em PDF e
  "Preencher pelo processo".
- Teste: todo cartão da seção mostra "Em breve" e nenhum deles aparece na tabela de recursos do carrossel.
- Quando a função for ao ar, o cartão sai daqui e entra no carrossel, no mesmo envio.

## Riscos

| Risco | O que fazer |
| --- | --- |
| Celular lento: React, GSAP e carrossel juntos derrubam a nota de 90 | ilhas só ao aparecer; medir na T3, e não só no fim |
| Cena presa pula no Safari do iPhone quando a barra de endereço some | altura em `svh`; conferir em aparelho de verdade na T12 |
| "Em breve" lido como promessa de quem assina hoje | selo em cada cartão, longe dos planos, sem data; tirar a seção se o trabalho for adiado |
| Muitas cenas cansam | cena presa, degradê de borda e traço âmbar aparecem uma vez; um laço por vez à vista no celular |
| Tela em HTML envelhece quando o app muda | palavras do app vêm do mesmo dicionário; a conferência da T12 compara com o app |

## Conferência

- 360, 390, 768, 1024 e 1440 px, sem nada para fora da tela.
- "Reduzir movimento" ligado, JavaScript desligado e navegação só por teclado.
- Lighthouse no celular: desempenho de 90 ou mais, acessibilidade de 95 ou mais.
- Cada cena comparada com o que o sistema faz (coluna "Base no produto" da spec e tabela da D5).
