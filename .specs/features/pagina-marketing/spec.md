# Página de marketing — Specification

**Origem**: pedido do usuário em 2026-12-18. A página de apresentação publicada em 2026-12-16 foi reprovada por ficar
"simples, crua e sem inspiração"; o usuário escolheu `https://clickup.com/` como base para o layout, as interações, as
animações e o jeito de escrever, e liberou trocar a tecnologia atual. Estudo completo da base:
`.specs/features/pagina-marketing/reference.md`. Prefixo de requisito: `MKT`. **Sem design** até o usuário responder a
tabela "Para o usuário". Esta spec trata só da página inicial (`/`) de `apps/site`; a do site inteiro continua em
`.specs/features/site-divulgacao/spec.md` (congelada).

## Problem Statement

A página de hoje diz o que o Field Desk faz, mas não mostra. Tem quatro capturas de tela paradas, textos longos e
todas as seções com a mesma cara. Quem chega não vê o produto funcionando nem sente que ele é bem-feito.

A base escolhida resolve isso de um jeito que serve ao Field Desk: o produto aparece **em movimento**, montado em HTML,
contando uma história curta; cada seção tem uma ideia só; e o ritmo muda ao longo da página.

## Goals

- [ ] Em até 10 segundos, sem rolar, o visitante vê um serviço nascer, gerar prazo e honorário sozinho e
      chegar ao recebimento.
- [ ] Todas as telas do produto na página são componentes HTML animados, com dados inventados e tipos de serviço
      variados. Nenhuma captura parada e nenhuma ilustração gerada.
- [ ] A página tem pelo menos cinco climas diferentes ao rolar e uma única cena presa na rolagem.
- [ ] No celular a página é tão cuidada quanto no computador, sem seção quebrada nem texto cortado.
- [ ] Com "reduzir movimento" ligado, nada se move sozinho e nada se perde do conteúdo.
- [ ] Nenhuma afirmação que o produto não cumpra hoje.

## Out of Scope

- Copiar texto, imagem, ilustração, logo, cor ou código do ClickUp.
- Páginas por recurso ou por setor. A página nasce em blocos para permitir isso depois.
- Teste de versões, análise de visitas, vídeo gravado e versão em outro idioma.
- Mudar planos, preços, cadastro ou as outras páginas do site, fora o cabeçalho e o rodapé, que são comuns.
- Qualquer menção a inteligência artificial: o produto não tem (AD-145, `laudos` LAU-04).

## Assumptions & Open Questions

### Decididas pelo usuário (2026-12-18)

| # | Decisão |
| --- | --- |
| 1 | A base é o clickup.com: layout, separação das partes, interações, animações e escrita. |
| 2 | O produto é apresentado por componentes HTML, como eles fazem. |
| 3 | A tecnologia atual do site não prende a solução. |

### Para o usuário

| # | Pergunta | Padrão proposto pelo agente |
| --- | --- | --- |
| 1 | **Cena presa na rolagem**: no ClickUp é uma máscara que encaixa num rosto. Qual é a nossa? | **"Do papel espalhado ao serviço"**: bilhete, recibo, foto de trinca, folha de calendário e pasta, soltos na tela, se juntam conforme a pessoa rola e viram a ficha de um serviço no Field Desk. Tudo desenhado, sem pessoa gerada. |
| 2 | **Fundo da página**: branco, como o deles, ou o linho da marca? | Linho bem claro, quase branco, com as telas do produto em branco por cima. Mantém a marca e o contraste. |
| 3 | **Título do topo** | "Da contratação ao recebimento, num lugar só." O bordão aprovado fecha a página, na chamada final. |
| 4 | **Segundo botão do topo**: eles oferecem uma demonstração com vendedor. E nós? | "Ver planos", que desce até os preços. |
| 5 | **Depoimentos**: não temos nenhum. A usuária de validação autorizaria uma frase com nome e foto? | Sem depoimento, a seção não entra. Autorizado, entra uma frase só, grande, no lugar dos três retratos. |
| 6 | **Busca no carrossel de recursos**: eles têm 900 recursos; nós, umas dezenas. Fica? | Sim, mas como último item: é o detalhe que mais impressiona no carrossel e o que menos falta faz se atrasar. |
| 7 | **O sistema faz menos sozinho no serviço que não é judicial.** No cadastro de tipo próprio não há data da vistoria (o compromisso se marca na agenda), e concluir o laudo não baixa o prazo "Entrega do serviço". Deve passar a fazer? | Sim, as duas coisas, num trabalho à parte. A página não espera: o roteiro abaixo só mostra o que já acontece hoje. |

### Assumidas pelo agente (mudam se o usuário discordar)

| Assunto | Padrão |
| --- | --- |
| Letra | Geist e Geist Mono, que já são da marca (AD-379). A Geist em peso alto e com entreletra apertada dá o mesmo efeito "compacto"; a Geist Mono faz os rótulos. Sem fonte nova. |
| Bloco escuro | marinho da marca com destaque âmbar, nunca o ciano do tema Marinho do app (AD-384). |
| Telas em HTML | substituem as capturas e as ilustrações da AD-383; o design traz a AD nova que a supersede. |
| Dados das telas | escritório inventado, com tipos variados: vistoria cautelar, avaliação de imóvel, inspeção predial, laudo de insalubridade e, uma vez, perícia judicial (AD-308). |
| Serviços de terceiros | nenhum nome ou logo na página (regra de parceiros do `AGENTS.md`). "Mapas do celular", e não a marca. |

## O que cada seção da base vira

| Base | No Field Desk | Decisão |
| --- | --- | --- |
| Faixa de aviso | só quando houver novidade real; leva a `/news` | fica para depois |
| Menu com painéis | Recursos (painel), Para quem é, Planos, Dúvidas, Entrar, Começar | adapta |
| Topo com janela viva | um serviço, do cadastro ao recebimento | adapta |
| Faixa de logos | tipos de serviço que se trocam no lugar | substitui |
| O problema (corda com nós) | a **rota da marca embolada** em três nós, sem número inventado | adapta |
| Mosaico / carrossel | carrossel dos recursos | adapta |
| Cena da máscara | do papel espalhado ao serviço | substitui |
| Bloco escuro | o trabalho em campo, com e sem internet | substitui |
| Abas por equipe | jeitos de trabalhar | adapta |
| Números de impacto | tabela "antes × com o Field Desk" | substitui (não temos números) |
| Depoimentos | ver pergunta 5 | fora por padrão |
| Selos correndo e 500 pontos | o que se move sozinho e o que falta receber | substitui |
| Segurança | quatro fatos verdadeiros, sem selo | adapta |
| — | planos e dúvidas, que já existem | mantém e redesenha |
| Chamada final colorida | marinho para âmbar com grão, e o bordão | adapta |

**O fio da página.** A marca do Field Desk é uma rota no mapa da cidade. A rota aparece embolada no problema, desembola
na cena presa, vira o caminho do dia no bloco de campo e chega reta à chamada final. É a ideia que a base não tem e que
deixa a página nossa.

## Roteiro da página

Textos são a primeira versão, para revisão do usuário e da usuária de validação. `/` marca a virada do título, em que a
segunda metade fica mais clara.

### 1. Topo

- **Título**: Da contratação ao recebimento, num lugar só.
- **Apoio**: Serviços, prazos, vistorias, laudos e honorários ligados entre si. Você cadastra uma vez e o resto
  acompanha.
- **Botões**: Começar · Ver planos
- **Ao lado do botão**: preço do Teste lido do contrato e "pagamento único, não renova".

**Janela viva** (laço de 18 s). Janela do Field Desk com a lista de serviços à esquerda e três painéis à direita:
Prazos, Agenda, Financeiro. Só mostra o que o sistema faz hoje.

| Tempo | O que se vê | Base no produto |
| --- | --- | --- |
| 0–2 s | lista com quatro serviços; cursor "Você" vai até Adicionar | `servicos` |
| 2–4 s | entra a linha "Vistoria cautelar · Edifício Aurora", status Contratado | `tipo-servico-proprio` |
| 4–7 s | da linha saem dois traços âmbar: nascem o prazo da entrega, que já aparece na agenda, e o honorário previsto; em seguida o cursor marca a vistoria num dia do calendário | `central-notificacoes`, `agenda-eventos`, `tipo-servico-proprio` |
| 7–11 s | um celular sobe pela direita: "Sem conexão", foto tirada, assinatura se desenha, conexão volta, "Enviado" | `campo-vistorias` |
| 11–14 s | o laudo se monta: seções entram, a foto encaixa; cursor "Marina" clica em Concluir | `laudos` |
| 14–17 s | o cursor marca a entrega e o prazo é riscado; depois lança o recebimento, e o honorário passa de previsto a recebido, com o valor contando | `prazos-recebimentos` |
| 17–18 s | desfoque leve e volta ao começo | — |

O que nasce sozinho ganha traço âmbar; o que a pessoa faz tem o cursor com o nome. A diferença fica visível e a cena não
promete automação que não existe. Com um "sim" na pergunta 7, a vistoria e a entrega também passam a sair do traço âmbar.

### 2. Tipos de serviço

- **Rótulo**: PARA QUEM FAZ
- Cinco nomes por vez, trocando no próprio lugar com desfoque: Vistoria cautelar, Avaliação de imóvel, Inspeção
  predial, Insalubridade, Assistência técnica, Consultoria, Perícia judicial, "O seu tipo de serviço".

### 3. O problema

- **Título**: O trabalho técnico é a parte fácil. / Pesado é todo o resto.
- **Apoio**: Planilha, agenda, papel e conversa, cada um com um pedaço do serviço.
- **Desenho**: a rota cinza embolada em três nós. Nó 1, datas e lembretes; nó 2, fotos e folhas de anotação; nó 3,
  recibos e valores. Linhas finas ligam cada nó à sua coluna.

| Prazo que escapa | Vistoria no papel | Honorário esquecido |
| --- | --- | --- |
| Estava na agenda, no e-mail ou no caderno? | Fotos num lugar, anotação em outro, laudo em nenhum. | Serviço entregue, valor que ninguém cobrou. |

### 4. Recursos

- **Título**: Tudo do serviço, / já ligado.
- **Apoio**: Cada parte sabe o que a outra fez.
- Carrossel de cartões, cada um com uma ação acontecendo na janelinha:

| Cartão | Uma linha | A janelinha mostra |
| --- | --- | --- |
| Serviços | Cada serviço com cliente, fase, prazos e documentos. | a fase muda e a linha acompanha |
| Prazos e avisos | O que vence primeiro aparece primeiro. | o item sobe na lista ao ficar urgente |
| Agenda | Vistorias, prazos e vencimentos no mesmo calendário. | o compromisso muda de dia |
| Vistorias | Fotos, presentes e assinatura no celular. | a assinatura se desenha |
| Rotas | A ordem do dia e o custo do caminho. | a rota se desenha entre três paradas e o custo soma |
| Laudos | Comece do modelo, termine em PDF ou Word. | a seção entra e a numeração se refaz |
| Financeiro | Quanto entrou, quanto falta e de quem. | a parcela entra e o saldo desce |
| Painel | Seis meses contra os seis anteriores, sem planilha. | o gráfico se desenha |
| Equipe | Cada pessoa vê só o que precisa. | uma permissão desliga e o Financeiro some do menu |
| Automação processual | Para quem tem serviço na Justiça: o processo consultado todo dia. | uma movimentação vira aviso |
| **Último** | rótulos de recursos passando atrás do botão | Começar · Ver planos |

### 5. Cena presa: do papel ao serviço

- **Título**: Tudo o que estava solto / vira um serviço só.
- **Roteiro por rolagem** (cerca de 1.600 px):

| Progresso | O que acontece |
| --- | --- |
| 0–20% | título centralizado; bilhete, recibo, foto, folha de calendário e pasta flutuam em volta, a rota embolada passa entre eles |
| 20–55% | o fundo vai do linho ao âmbar claro com grão; as peças perdem inclinação e andam para o centro; a rota desembola |
| 55–80% | cada peça vira um campo da ficha: a folha vira Prazo, a foto vira Vistoria, o recibo vira Honorário, a pasta vira Documentos, o bilhete vira Cliente |
| 80–100% | rótulos monoespaçados se decifram ao redor (PRAZO CRIADO, VISTORIA MARCADA, HONORÁRIO PREVISTO) e o botão aparece |

### 6. Bloco escuro: em campo

- **Título**: Sem sinal, / o trabalho *continua*.
- **Apoio**: A vistoria fica no celular e é enviada quando a conexão volta.
- **Três colunas**: SEM CONEXÃO · NA TELA · NO LAUDO, com o celular ao centro.
- **Seis cenas** (3×2; tocam com o mouse em cima e, no celular, ao aparecer):

| Cena | Movimento |
| --- | --- |
| Rota do dia | a linha âmbar se desenha de parada em parada |
| Fotos | a pilha se abre e cada foto ganha a sua legenda |
| Assinatura | o traço se desenha na tela |
| Conexão | o sinal cai, os itens ficam guardados, o sinal volta e eles sobem um a um |
| Deslocamento | quilômetros, combustível e pedágio somam e viram despesa do serviço |
| Laudo | a foto sai do celular e encaixa na página |

- **Fecho**: O escritório vai com você. — botão branco "Começar".

### 7. Jeitos de trabalhar

- **Título**: Do seu jeito / de trabalhar.

| Aba | Título | Três itens | Quatro resultados |
| --- | --- | --- | --- |
| Sozinho | Você no técnico, / o sistema no resto | cadastro único; aviso dos prazos; saldo a receber | Prazo da entrega criado · Vistoria na agenda · Laudo em PDF · Honorário recebido |
| Escritório | Todo mundo na / mesma página | permissões por pessoa; histórico de quem fez o quê; modelos do escritório | Marina agendou a vistoria · Caio anexou as fotos · Laudo concluído · Despesa lançada |
| Em campo | O dia inteiro / no celular | rota do dia; registro sem internet; assinatura na tela | 1ª parada feita · 12 fotos guardadas · Termo assinado · Tudo enviado |
| Na Justiça | O processo sob / controle | cadastro preenchido pelo PDF; fases e partes; acompanhamento no tribunal* | Cadastro preenchido · Prazo do laudo criado · Movimentação nova · Honorário fixado |

\* Só nos planos com Automação processual; a página diz isso.

### 8. Antes × com o Field Desk

- **Título**: O que sai da sua cabeça / e vai para o sistema.

| Antes | Com o Field Desk |
| --- | --- |
| Anotar o prazo em três lugares | O prazo nasce com o serviço |
| Passar a limpo a vistoria | Foto e anotação prontas para entrar no laudo |
| Refazer o mesmo laudo do zero | O modelo do escritório já vem preenchido |
| Descobrir no fim do mês quem não pagou | O que atrasou aparece marcado |

### 9. Uma coisa puxa a outra

- Linha de cima, texto à esquerda e duas faixas correndo em sentidos opostos à direita.
  **Título**: Uma coisa / puxa a outra.
  Faixas, só com o que o sistema faz sozinho: Prazo criado com o serviço · Prazo na agenda · Honorário previsto no
  financeiro · Vencimento no calendário · Entrega registrada com o laudo · Custo da rota como despesa · Aviso no celular.
- Linha de baixo, matriz de 100 pontos à esquerda e texto à direita.
  **Título**: Saiba o que entrou / e o que falta.
  Os pontos se enchem de âmbar até o valor recebido do exemplo; dois números (recebido, a receber), marcados como
  exemplo.

### 10. Segurança

- **Título**: Seus dados, / sob controle.
- Quatro colunas: Entrada sem senha · Cada escritório só vê o seu · Permissão por pessoa · Seus dados exportados quando
  quiser.
- Cabe dizer que **arquivos e banco de dados ficam em São Paulo**. Não cabe dizer que "tudo fica no Brasil": os
  servidores da aplicação ainda não ficam (AD-339).

### 11. Planos e dúvidas

- **Título dos planos**: Um preço para o escritório inteiro.
- Os três cartões de hoje, lidos do contrato, com a chave mensal/anual e o recomendado em marinho.
- Dúvidas em sanfona, as mesmas de hoje.

### 12. Chamada final

- **Título**: Menos burocracia, / mais tempo para o trabalho técnico.
- Bloco de marinho para âmbar com grão; a rota chega reta de fora da tela até o botão "Começar"; janela e celular saem
  pela base.

## Regras de movimento

| Regra | Valor |
| --- | --- |
| Mouse em cima (cor, borda) | 0,1 a 0,2 s |
| Troca de aba, sanfona | 0,2 a 0,4 s |
| Entrada de peça numa cena | 0,5 a 0,7 s, 0,08 a 0,15 s entre peças |
| Entrada de seção | só opacidade e 12 px de subida, uma vez |
| Curva de entrada / deslocamento / assentar | `(.22,1,.36,1)` / `(.5,0,.5,1)` / `(.175,.885,.32,1.275)` |
| Laços | pausam fora da tela e com a aba do navegador escondida |
| O que se anima | só `transform`, `opacity`, `filter` e o traço de SVG |
| Parar | a janela do topo tem botão de pausar, visível com o mouse em cima e pelo teclado |
| Reduzir movimento | janela do topo no quadro final; faixas paradas; cena presa vira uma imagem montada, sem prender a rolagem; nenhum laço |

Cena presa, degradê de borda e traço âmbar aparecem **uma vez** cada. O resto da página fica quieto, para eles valerem.

## Celular

| Seção | No celular |
| --- | --- |
| Menu | marca, Começar e o botão de menu; tela cheia com itens grandes e Entrar embaixo |
| Janela viva | **fica** (a base tira a dela): só o celular da história, com os avisos chegando por cima |
| Problema | um nó por vez, deslizando |
| Recursos | cartão de 300 px com a ponta do próximo à vista |
| Cena presa | versão curta (900 px de rolagem), três peças em vez de cinco |
| Bloco escuro | uma coluna; a cena toca ao aparecer |
| Abas | pílulas que deslizam, painel em uma coluna (a base some com elas) |
| Antes × com | pares empilhados |
| Planos | um por vez, o recomendado primeiro |

## Como construir (proposta para o design)

| Assunto | Proposta | Por quê |
| --- | --- | --- |
| Base do site | continuar no Astro com ilhas React (AD-377) | nada do que se viu na base pede outra ferramenta. Ela usa Next.js porque tem centenas de páginas e testa versões; aqui a página sai pronta e mais leve. Trocar custaria refazer as outras oito páginas sem ganho visível. |
| Animação da rolagem e da janela viva | GSAP 3.15 com ScrollTrigger | é o que a base usa, e resolve as duas peças difíceis: linha do tempo em laço e cena comandada pela rolagem. A licença atual permite uso em qualquer site, sem custo (conferida em gsap.com em 2026-12-18); só proíbe ferramentas de criar animação que concorram com a dona. |
| Movimento das cenas pequenas | CSS puro | como na base |
| Fundo com grão | degradê em CSS e ruído em SVG | a base usa Three.js para um fundo só; não compensa |
| Carrossel, abas, sanfona | os de `packages/ui` (`carousel`, `tabs`, `faq-list`) | já existem |
| Telas do produto | componentes só do site, com os tokens de `packages/ui/src/theme.css` | parecem o app sem depender dele |
| Textos | `packages/i18n` | regra do projeto |

## User Stories

### P1: Ver o produto funcionando — MKT-01

- **AC-01**: o topo mostra a janela viva com o roteiro da seção 1, sem vídeo nem captura de tela.
- **AC-02**: o laço pausa fora da tela, com a aba escondida e no botão de pausar.
- **AC-03**: o título, o apoio e o botão "Começar" aparecem sem esperar JavaScript.
- **AC-04**: leitor de tela recebe uma descrição única da janela; as peças animadas ficam escondidas dele.

### P1: Entender o problema e a resposta — MKT-02

- **AC-01**: as seções 3, 4 e 5 existem com os textos revisados e as interações descritas.
- **AC-02**: a cena presa segue a rolagem para a frente e para trás, sem salto.
- **AC-03**: o carrossel anda por arraste, setas e teclado, e mostra o progresso.

### P1: Reconhecer o próprio trabalho — MKT-03

- **AC-01**: o bloco de campo, as abas e o quadro "antes × com" existem com cenas próprias.
- **AC-02**: o que depende de plano pago diz isso ao lado.
- **AC-03**: nenhum texto trata o usuário como perito; o termo judicial aparece só onde o serviço é judicial (AD-385).

### P1: Decidir — MKT-04

- **AC-01**: segurança, planos, dúvidas e chamada final existem; preços vêm do contrato.
- **AC-02**: "Começar" aparece no menu fixo e em pelo menos cinco seções.

### P1: Funcionar em qualquer aparelho — MKT-05

- **AC-01**: nada transborda em 360, 390, 768, 1024 e 1440 px.
- **AC-02**: com "reduzir movimento" ligado, vale a linha "Reduzir movimento" das regras acima.
- **AC-03**: no celular, Lighthouse com desempenho de 90 ou mais e acessibilidade de 95 ou mais.
- **AC-04**: tudo o que se clica funciona pelo teclado, com foco visível.

### P2: Menu com painel de recursos — MKT-06

- **AC-01**: "Recursos" abre um painel com os cartões da seção 4 e leva ao cartão escolhido.

### P3: Busca nos recursos — MKT-07

- **AC-01**: digitar sugere recursos; escolher leva ao cartão e acende o recurso; sem resultado, oferece o Contato.

## Success Criteria

- [ ] O usuário aprova a página no ar, no computador e no celular.
- [ ] Quem nunca viu o Field Desk explica o que ele faz depois de 10 segundos no topo.
- [ ] Toda cena corresponde a algo que o sistema faz hoje.
