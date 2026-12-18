# Página de marketing — Tasks

**Design**: `.specs/features/pagina-marketing/design.md`. Um commit por task na `main`, com `pnpm run check` e
`pnpm --filter site run build` verdes. Até a T12 tudo vive em `/preview`; a página no ar não muda (D9).

Em toda task com cena: quadro final no HTML (D2), textos por `t()` depois de consultar o dicionário, e conferência no
navegador em 390 e 1440 px, com e sem "reduzir movimento".

### T1 — Base (D1, D3, D4, D7, D9)
- `gsap` 3.15.1 no `apps/site`; `page.astro` com largura total, `noindex` e fundo `bg-surface-raised` opcionais, ligados
  só em `/preview`.
- `site.css`: `.night` com todas as cores derivadas que os componentes usam (D3), grão, tempos e curvas. `split-title.astro` e o observador de `data-visible`.
- `/preview` com o título do topo, o apoio, os botões e a linha da Prospecção.
- Conferir que as páginas no ar saem iguais e que `/preview` aparece inteira com o JavaScript desligado.

### T2 — Telas do produto (D2)
- `components/screens/`: janela, celular, cursor com nome, lista de serviços, Prazos, Agenda, Financeiro, laudo, ficha.
- `demo-office.ts` com os tipos de serviço variados.
- Conferir cada tela ao lado da tela real do app.

### T3 — Janela do topo (D6, MKT-01)
- Laço de 18 s, botão de pausar, versão do celular, descrição para leitor de tela.
- Primeira medida do Lighthouse no celular.

### T4 — Tipos de serviço e o problema (MKT-02)
- Nomes que se trocam no lugar; rota embolada em três nós ligados às colunas.

### T5 — Carrossel de recursos (D8, D10, MKT-02, MKT-03 AC-02)
- Onze cartões com a própria janelinha, o primeiro é a Prospecção, e o cartão final.
- Setas, arraste, teclado e barra de progresso. Teste: recurso que depende de plano mostra o plano.

### T6 — Cena presa (D5, MKT-02 AC-02)
- Fotos, PDFs e áudios viram a ficha; versão curta no celular; rolagem para a frente e para trás sem salto.

### T7 — Em campo (MKT-03)
- Bloco `.night` com o celular ao centro e as seis cenas.

### T8 — Jeitos de trabalhar e "antes × com" (MKT-03)
- Quatro abas (pílulas no celular) e a tabela de pares.

### T9 — Uma coisa puxa a outra e segurança (MKT-04)
- Duas faixas em sentidos opostos, matriz de 100 pontos e as quatro colunas de segurança.

### T9b — Em breve (D11, AD-388)
- `components/home/coming-soon.astro` com os dois cartões, o selo em cada um e a linha de fecho.
- Teste: todo cartão tem o selo e nenhum está na tabela de recursos.

### T10 — Planos, dúvidas e chamada final (MKT-04)
- `components/home/plans.tsx` com a chave mensal/anual e o plano recomendado em `.night`, preços do contrato e teste
  próprio (o preço muda com a chave, então não ficam todos na tela ao mesmo tempo); a rota chega reta ao botão "Começar".

### T11 — Cabeçalho e rodapé (MKT-06)
- Menu fixo com o painel de Recursos; tela cheia no celular.

### T12 — Conferência e aprovação (MKT-05)
- Lista "Conferência" do design, em aparelho de verdade também. `validation.md` com o resultado.
- **O usuário aprova `/preview`**, no computador e no celular.

### T13 — Troca (D9)
- `/preview` vira `/`; o cabeçalho novo e o fundo claro passam a ser os do site todo, sem opção. Conferir as outras oito
  páginas.
- Apagar o `index.astro` antigo, `components/plans.tsx` e o teste dele, `public/screens/`, as ilustrações da página inicial e as chaves de texto que sobrarem.
- `docs/partners.md` (a linha das ilustrações passa a citar só `security.webp`), `apps/site/README.md`, skill
  `fielddesk-mcp` (trecho da ElevenLabs) e `feature.md`.

### T14 — Busca nos recursos (MKT-07)
- Por último, depois de a página estar no ar.
