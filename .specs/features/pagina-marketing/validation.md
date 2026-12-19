# Página de marketing — validation

**Slug**: `pagina-marketing` · **Data**: 2026-12-18 · Spec: `.specs/features/pagina-marketing/spec.md` · Design: `design.md`

Tasks T1 a T13 executadas na `main`. A conferência da T12 foi feita no site construído
(`pnpm --filter site run build`), com a página em `/preview`. O usuário aprovou em 2026-12-18 e a página virou a inicial
(T13, AD-399). A busca nos recursos (T14, MKT-07) está em aberto.

## Gate

Cada envio passou por tipos, Biome, testes unitários e estruturais, integração, e2e, build do site e `docs:check`.

## Por requisito

| Requisito | Evidência |
| --- | --- |
| MKT-01 | Janela do topo em HTML (`hero.astro`, `office-window.tsx`), com descrição única para leitor de tela e botão de pausar; título, apoio e botões no HTML, vistos com o JavaScript desligado |
| MKT-02 AC-01 e AC-03 | Tipos de serviço, problema e cartões de recursos. Com mouse, a rolagem leva os cartões (AD-392): 1048x780, 1280x720, 1366x650, 1440x900, 1920x1080 e 820x1100, com ida e volta iguais, cartões inteiros abaixo do cabeçalho, setas, teclado, gesto de lado, endereço do cartão e foco no último botão. No celular, no tablet de toque e com "reduzir movimento", fileira de arrastar; em janela estreita com mouse, as setas |
| MKT-02 AC-02 | Cena presa, já com o cabeçalho fixo, em 360x640, 390x664, 390x740, 390x844, 768x1024, 1024x768, 1280x720 e 1440x900: mesmas posições na ida e na volta, título abaixo do cabeçalho, ficha e botão inteiros na tela; nenhum arquivo solto passa por cima do título |
| MKT-03 AC-01 | `field.astro`, `ways.astro` e `before-after.astro` com cenas próprias. A rolagem passa as abas e escreve as linhas (AD-394): 1214x704, 1440x900, 1366x650, 820x1180, 800x700, 755x841, 430x780, 390x664 e 360x640, com ida e volta iguais, painel inteiro na tela, clique, teclado e clique antes de a seção prender. Em 375x560 e com "reduzir movimento", só o clique |
| MKT-03 AC-02 | `feature-cards.unit.test.tsx`: só Prospecção e Automação processual dizem o plano, e as duas dizem; a aba "Na Justiça" e o painel do menu também dizem |
| MKT-03 AC-03 | Busca no texto da página: nenhum "perito"; "perícia" só em "Perícia judicial" e na frase da Prospecção |
| MKT-04 AC-01 | `plans.unit.test.tsx`: preços mensais e anuais e o Teste lidos de `BILLING_PLAN_CENTS` |
| MKT-04 AC-02 | "Começar" no menu fixo, em cinco seções e no rodapé |
| MKT-05 AC-01 | Sem rolagem lateral em 360, 390, 768, 1024 e 1440 px |
| MKT-05 AC-02 | Com "reduzir movimento": nenhuma animação rodando, cena presa vira a ficha montada, nada apagado, em 1440 e 390 px |
| MKT-05 AC-03 | Lighthouse no perfil de celular: desempenho entre 94 e 98, acessibilidade 100, boas práticas 100, sem troca de posição ao carregar |
| MKT-05 AC-04 | 43 paradas de Tab, todas visíveis e com anel de foco; painel e menu abrem, fecham com Esc e devolvem o foco |
| JavaScript desligado (design) | Títulos, preços, cartões de recursos (numa fileira com barra de rolagem) e as quatro abas aparecem. Ficam de fora as respostas das dúvidas, o painel de recursos e o menu do celular, que dependem de abrir |
| MKT-06 AC-01 | Painel com os onze recursos; cada link desce aos recursos e leva ao cartão, também pelo endereço aberto direto (`#finance`, `#team`) |
| MKT-07 | Não feito: T14 |
| AD-388 | `coming-soon.unit.test.tsx`: todo cartão tem o selo "Em breve" e nenhum está entre os recursos; inteligência artificial só é citada ali |

## Promessas conferidas no produto

Permissão por pessoa (matriz por membro), histórico de quem fez o quê, exportação em ZIP de planilhas, arquivos e banco em
São Paulo, e-mail do dia, prazo e honorário criados com o serviço, entrega registrada ao concluir o laudo. A rota calcula
o custo, e lançar a despesa é um clique da pessoa: por isso a faixa diz "Custo da rota calculado".

## Corrigido durante a conferência

- A fonte do título agora vem junto com a página: em 430 px o título passava de três para cinco linhas quando ela chegava.
- Setas do carrossel com nome para leitor de tela e anel de foco no conteúdo das abas.
- Cena presa: em telas baixas o cabeçalho fixo cobria o título, e no celular e no tablet fotos e um PDF passavam por cima
  dele. A cena ganhou o espaço do cabeçalho, no celular o título fica parado no alto e os arquivos saem de baixo dele.
- Cena presa pelo teclado: o botão "Começar" recebia o foco ainda invisível; agora aparece na hora, na frente dos arquivos.
- As quatro abas de "Do seu jeito" estão no HTML; antes só a primeira.
- Depois do retorno do usuário: logo oficial, cartões de recursos levados pela rolagem e seção de parceiros (AD-391, AD-392).
- Segundo retorno: logo (AD-393), abas e lista pela rolagem (AD-394). O teste achou as linhas aparecendo prontas antes
  da hora, porque a chegada da fonte refazia o cálculo da rolagem; corrigido com `invalidateOnRefresh`.
- Terceiro retorno: fundo branco, rodapé em bloco e fileira de parceiros (AD-395). Em 1440, 755, 390 e 360 px a fileira
  anda, para sob o mouse, acompanha o arraste e o dedo, dá a volta e não prende a rolagem da página; com "reduzir
  movimento" ou sem JavaScript todos aparecem em grade. O rodapé vai de borda a borda, sem nada cortado.
- No tablet, os pontos do financeiro ficavam grandes demais.
- Cabeçalho menos transparente, que ficava acinzentado sobre os blocos azul-marinho.

## Motores de navegador

Chromium em todos os testes acima e WebKit do macOS (o motor do Safari) em 1440 e 390 px: sem erro, sem rolagem lateral,
cenas, cena presa e cartões levados pela rolagem andando. **Não conferido**: iPhone e Android de verdade, que ficam com o usuário na aprovação.

## Troca da página no ar (T13)

- Conferência da página inicial repetida no endereço novo: tamanhos, abas, lista, cartões, cena presa, menu e parceiros.
- As outras oito páginas em 1440, 768 e 375 px: um menu fixo e um rodapé de ponta a ponta, fundo branco, nada cortado,
  título abaixo do menu, textos alinhados ao logo, sem erro e abertas aos buscadores.
- Menu a partir de outra página e da própria inicial, no computador e no celular: Planos, Segurança, Recursos e três cartões
  do painel chegam ao lugar certo; na inicial, sem recarregar.
- Termos e privacidade: a seção aberta pelo índice e o próprio índice param abaixo do menu fixo.
- `/preview`, as capturas de tela e as ilustrações antigas não existem mais no site construído.

## Planos em tabela e rodapé (AD-400)

- Em 1440, 1280, 1024, 1023, 768, 390 e 360 px: tabela a partir de 1024 px e cartões abaixo, nada cortado, sem rolagem lateral.
- A chave troca os três preços e os nomes sem mexer na altura da página, com mouse, toque e teclado.
- Os catorze detalhes abrem com mouse, toque e teclado, cada um com o seu texto e dentro da tela; Esc fecha e devolve o foco.
- As marcas da tabela batem com os planos do contrato (`AUTOMATION_PLANS`, `PROSPECTING_PLANS`).
- Rodapé: colunas Produto, Ajuda e Legal, links legais uma vez só, "Entrar" na linha da conta e o WhatsApp clicável também no símbolo.
- Lighthouse no celular: acessibilidade 100 e nada se mexe no carregamento. A primeira medida deu 97, porque a chave
  Mensal/Anual só ganhava nome depois do JavaScript; o nome agora está no HTML.
