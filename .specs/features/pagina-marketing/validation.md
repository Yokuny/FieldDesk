# Página de marketing — validation

**Slug**: `pagina-marketing` · **Data**: 2026-12-18 · Spec: `.specs/features/pagina-marketing/spec.md` · Design: `design.md`

Tasks T1 a T11 executadas na `main`, com a página em `/preview`, fora dos buscadores. Esta é a conferência da T12, feita
no site construído (`pnpm --filter site run build`). A troca da página no ar (T13) espera a aprovação do usuário; a busca
nos recursos (T14, MKT-07) vem depois dela.

## Gate

Cada envio passou por tipos, Biome, testes unitários e estruturais, integração, e2e, build do site e `docs:check`.

## Por requisito

| Requisito | Evidência |
| --- | --- |
| MKT-01 | Janela do topo em HTML (`hero.astro`, `office-window.tsx`), com descrição única para leitor de tela e botão de pausar; título, apoio e botões no HTML, vistos com o JavaScript desligado |
| MKT-02 AC-01 e AC-03 | Tipos de serviço, problema e carrossel; setas, teclado, arraste e barra de progresso testados em 1440 e 390 px |
| MKT-02 AC-02 | Cena presa com as mesmas posições na ida e na volta em seis tamanhos; nenhuma peça passa por cima do título em 360, 390, 768, 1024, 1280 e 1440 px |
| MKT-03 AC-01 | `field.astro`, `ways.tsx` e `before-after.astro` com cenas próprias |
| MKT-03 AC-02 | `features.unit.test.tsx`: só Prospecção e Automação processual dizem o plano, e as duas dizem; a aba "Na Justiça" e o painel do menu também dizem |
| MKT-03 AC-03 | Busca no texto da página: nenhum "perito"; "perícia" só em "Perícia judicial" e na frase da Prospecção |
| MKT-04 AC-01 | `plans.unit.test.tsx`: preços mensais e anuais e o Teste lidos de `BILLING_PLAN_CENTS` |
| MKT-04 AC-02 | "Começar" no menu fixo e em seis seções |
| MKT-05 AC-01 | Sem rolagem lateral em 360, 390, 768, 1024 e 1440 px |
| MKT-05 AC-02 | Com "reduzir movimento": nenhuma animação rodando, cena presa vira a ficha montada, nada apagado, em 1440 e 390 px |
| MKT-05 AC-03 | Lighthouse no perfil de celular: desempenho 96 e 95, acessibilidade 100, boas práticas 100, sem troca de posição ao carregar |
| MKT-05 AC-04 | 43 paradas de Tab, todas visíveis e com anel de foco; painel e menu abrem, fecham com Esc e devolvem o foco |
| MKT-06 AC-01 | Painel com os onze recursos; cada link desce ao carrossel e leva ao cartão, também pelo endereço direto (`#agenda`) |
| MKT-07 | Não feito: T14 |
| AD-388 | `coming-soon.unit.test.tsx`: todo cartão tem o selo "Em breve" e nenhum está entre os recursos; inteligência artificial só é citada ali |

## Promessas conferidas no produto

Permissão por pessoa (matriz por membro), histórico de quem fez o quê, exportação em ZIP de planilhas, arquivos e banco em
São Paulo, e-mail do dia, prazo e honorário criados com o serviço, entrega registrada ao concluir o laudo. A rota calcula
o custo, e lançar a despesa é um clique da pessoa: por isso a faixa diz "Custo da rota calculado".

## Corrigido durante a conferência

- A fonte do título agora vem junto com a página: em 430 px o título passava de três para cinco linhas quando ela chegava.
- Setas do carrossel com nome para leitor de tela e anel de foco no conteúdo das abas.
- No tablet, um PDF solto cruzava o título da cena presa e os pontos do financeiro ficavam grandes demais.
- Cabeçalho menos transparente, que ficava acinzentado sobre os blocos azul-marinho.

## Motores de navegador

Chromium em todos os testes acima e WebKit do macOS (o motor do Safari) em 1440 e 390 px: sem erro, sem rolagem lateral,
cenas e cena presa andando. **Não conferido**: iPhone e Android de verdade, que ficam com o usuário na aprovação.
