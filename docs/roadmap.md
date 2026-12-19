# Roadmap

Planejamento dos próximos passos e checklist do que ficou para trás. Direção, não compromisso: cada
item novo vira `docs/features/<slug>/` quando começar (protocolo em `AGENTS.md`). O detalhe de cada
pendência fica no `feature.md` indicado; aqui só a ação, quem faz e a feature.

## Prioridade — próximos a implementar

Pedido do usuário em 2026-12-06: os mais urgentes, na frente de "Agora" e do checklist de lançamento. Começa pela
spec (`fielddesk-spec-driven`), com as perguntas respondidas antes do design. Dos outros dois pedidos do dia, o relato de
problema (AD-354, AD-356, AD-357) e o Datajud nos Tribunais de Justiça (AD-353, AD-355) foram entregues: estão em
"Resolvidos", e as regras do cível com a usuária de validação, em "Validar e confirmar".

| Item | Feature | Notas |
| --- | --- | --- |
| Novo processo de intimação nos serviços já cadastrados | `intimacoes-djen` | Spec escrita em 2026-12-10 (`.specs/features/intimacoes-djen/spec.md`), aguardando as respostas da usuária de validação (questões 1 a 14) e do usuário (15 e 16) antes do design. A publicação já aparece em Movimentações (`movimentacoes-djen`, AD-360); a intimação vira sugestão de prazo, só com aprovação (AD-268). É a parte de intimações da "Automação DJEN" de "Depois" (AD-320), puxada para a frente; inclui a publicação cancelada depois de guardada |

## Agora — spec pronta, aguardando design

| Item | Feature | Notas |
| --- | --- | --- |
| Editor de laudos (áudios transcritos, documentos, fotos, assinaturas e resumo na mesma tela) e resumo do processo em texto e áudio | `editor-laudos` | Pedido do usuário em 2026-12-18; spec inicial escrita, AD-389. Antes do design: respostas, fornecedor, custo e LGPD. Já aparece no design do site como "Em breve" (AD-388) |
| Fotos e anotações da vistoria no laudo; editar e excluir laudo | `laudo-vistoria` | AD-149 |
| Rotas de vistoria: serviço de rota próprio (o ponto de partida digitado entrou em 2026-12-10) | `rotas-vistoria` | AD-150, AD-372 |

Em paralelo: validação do que já existe pela usuária de validação, com pequenas correções direto na `main` (AD-143).

## Depois

| Item | Notas |
| --- | --- |
| Automação DJEN: nomeação do próprio escritório na caixa de nomeações, intimações dos serviços com texto e prazo, partes e advogados no preenchimento | Módulo próprio, depois da Prospecção pelo DJEN (AD-320); o Datajud só acompanha os processos do escritório (AD-281) |
| Cartão dentro do Field Desk em vez da fatura do Asaas | Dados do cartão passariam pela API (PCI-DSS); PIX e boleto já são no Field Desk (AD-251, `cadastro-checkout`) |
| Assinatura pelo Field Desk: trocar de plano, cancelar e ver faturas | Hoje pelo suporte (`cadastro-checkout`, AD-230) |
| Trocar o e-mail da conta | `acesso-email` |
| PDF escaneado (sem texto): OCR | Ata na importação e anexo do laudo (`importacao-processos`, `anexar-laudo`); os autos do processo entram em `editor-laudos` |
| Gerar PDF fora da requisição (fila) | Só com volume (`documentos-pdf`) |
| Escala da consulta diária ao Datajud: consultas em paralelo entre tribunais e uma por vez dentro do tribunal; não consultar todo processo todo dia; acordo ou chave própria com o CNJ | Só com volume: aperta por volta de algumas centenas de lotes por dia (10 a 15 mil processos, estimativa). Detalhe nas pendências de `automacao-datajud` |

## A fazer

`[ ]` aberto. Ao resolver, marque `[x]`, acrescente a data e mova para "Resolvidos".

### Urgente

- [ ] Você: trocar a `DATAJUD_API_KEY` na Railway, na API e no worker (e no `.env` local), pela chave publicada em `https://datajud-wiki.cnj.jus.br/api-publica/acesso`. O CNJ mudou a chave e recusa a nossa (401): desde 2026-12-10 nenhum processo recebe movimento do tribunal, e a busca do processo pelo número também falha — `automacao-datajud`, `sugestoes-datajud`
- [ ] Você: decidir o espaço do banco de produção antes de encher. O cluster nasceu gratuito (M0, limite de 512 MB somando dados e índices) e já tem 227 MB; as publicações do DJEN somam 192 MB em 30 dias, com retenção de 90. No ritmo atual, o limite chega entre o fim de janeiro e o começo de fevereiro de 2027 (estimativa). Subir o plano do Atlas ou guardar menos dias — `prospeccao-djen`, `producao-api`

### Antes do lançamento — checklist

Lista do usuário (2026-12-06) do que conferir ou fazer antes de lançar o app. Cada item, ao começar, confere primeiro o que já existe.

- [ ] HSTS na API (`api.fielddesk.com.br`); o redirecionamento para HTTPS nos quatro endereços e o HSTS do site e do app já estão no ar — `producao-api`
- [ ] Banner de consentimento de cookies: decidir junto com o analytics; hoje o site não grava cookie nenhum — `paginas-publicas`
- [ ] Imagem de prévia para as redes sociais (`og:image`); título e descrição de compartilhamento já estão em todas as páginas do site — `paginas-publicas`
- [ ] Favicon: falta no site o ícone do iPhone (`apple-touch-icon`) e o `favicon.ico`; o SVG está nos dois e o app já tem os ícones de instalação — `paginas-publicas`
- [ ] Sitemap e `robots.txt` (os dois respondem 404 em `https://fielddesk.com.br`) — `paginas-publicas`
- [ ] Velocidade de carregamento do app (Lighthouse); o site já foi medido no celular: desempenho de 94 a 98 (2026-12-18) — `fundacao`
- [ ] Validação nos formulários conferida (públicos e do app) — `fundacao`
- [ ] Proteção contra spam nos formulários públicos: o limite de envios por IP já existe no contato e no cadastro; decidir se precisa de mais uma barreira contra robôs — `paginas-publicas`
- [ ] Analytics configurado — `paginas-publicas`

### Ir ao ar — você

- [ ] `.env` local: tirar as sobras de SMTP de outro projeto (Zoho, remetente Checkduplo) e voltar ao provedor do Field Desk — `acesso-email`
- [ ] DMARC: depois de algumas semanas de relatórios em `admin@`, subir de `p=none` para `p=quarantine` se Zoho e Resend passarem alinhados (AD-365) — `nome-field-desk`
- [ ] INPI: repetir a busca por radical ("field", "desk") nas classes de software e decidir o pedido de registro da marca Field Desk — `nome-field-desk`
- [ ] Você: colar a chave do Context7 no VS Code quando ele pedir (no app Claude já funciona) — `harness`
- [ ] Conferir na tela o cadastro com os quatro tipos de serviço e a fase por tipo (AD-310; o filtro pronto foi conferido em 2026-12-06) — `servico-enums`
- [ ] Escritório ETHICA em produção com assinatura só no banco (sem Asaas): sem `customerId`, então a conferência da AD-402 não mexe nele; acesso e Automação até 31/12/2027, gravados à mão em 2026-11-22. Antes dessa data, assinar de verdade pelo app ou estender a data, senão o acesso fecha — `automacao-datajud`
- [ ] Conferir com a usuária de validação: aviso na intenção de pagamento (12548, 12165) e sugestão de recebimento no alvará emitido e na RPV ou precatório pago (AD-274, AD-279) — `automacao-datajud`
- [ ] Usuária de validação: decidir se o Teste só permite uma pessoa (bloquear convites até o primeiro plano pago); hoje a diferença "Só você" × "Quantas pessoas quiser" está só no texto da tela de planos (AD-247) — `cadastro-checkout`
- [ ] Usuária de validação: fundadores (foto, nome e cargo) para a página Sobre, como no modelo — `paginas-publicas`
- [ ] Usuária de validação: revisar os textos da página de planos (posicionamento, perguntas frequentes) — `cadastro-checkout`
- [ ] Validar com dinheiro de verdade em `https://app.fielddesk.com.br` — `cadastro-checkout`
  1. Janela anônima: criar um escritório novo (e-mail e CPF/CNPJ seus).
  2. Planos > Teste > PIX: aparecendo o QR Code, pagar os R$ 6 e ver a tela confirmar e entrar sozinha. Aparecendo "PIX indisponível", anotar e pagar por Cartão de crédito ou débito (fatura do Asaas).
  3. Estornar a cobrança no painel do Asaas (Cobranças), recarregar o Field Desk e ver o acesso fechar.
  4. Asaas > Integrações > Webhooks > "Field Desk billing": conferir nos logs que as entregas saíram com sucesso e que a fila não está pausada.
  5. Trazer ao agente: QR Code ou "PIX indisponível", quanto tempo levou para entrar e se o estorno fechou o acesso. "PIX indisponível" com chave Pix cadastrada pede criar a cobrança do PIX como `PIX` (pendência do `cadastro-checkout`).

### Validar e confirmar — você (e a usuária de validação)

- [ ] Você: abrir `https://fielddesk.com.br` num iPhone e num Android de verdade e dizer se algo trava ou sai do lugar — `pagina-marketing`
- [ ] Você: decidir se o repositório do GitHub passa a ser privado (hoje é público, com o código e a lista completa de serviços) e se a política de privacidade continua citando cada serviço pelo nome (AD-396) — `pagina-marketing`
- [ ] Você: decidir se a busca nos recursos (T14 de `.specs/features/pagina-marketing/tasks.md`) ainda faz falta, agora que o menu abre o painel com os onze recursos (AD-392) — `pagina-marketing`
- [ ] Usuária de validação: responder as perguntas 1 a 8 da spec do editor de laudos (`.specs/features/editor-laudos/spec.md`), a começar por como os autos chegam até ela — `editor-laudos`
- [ ] Você: responder as perguntas 9 a 12 da mesma spec (nome da tela, plano e limite, alcance do resumo, ordem com `laudo-vistoria`) — `editor-laudos`
- [ ] Você: opinião jurídica sobre segredo de justiça e envio dos autos a um serviço de inteligência artificial, antes do design — `editor-laudos`
- [ ] Você: decidir se o serviço particular, a parceria e o tipo próprio ganham o que o judicial já faz sozinho: data da vistoria no cadastro virando compromisso, e o prazo "Entrega do serviço" baixado ao concluir o laudo (hoje `fileReportDelivery`, em `apps/api/src/modules/notifications/notification.service.ts`, procura só "Entrega do laudo"; visto no código, não testado na tela) — `tipo-servico-proprio`, `laudos`
- [ ] Vídeos de divulgação: refazer o que saiu com "mais perícia, menos burocracia" usando o bordão "Field Desk: menos burocracia, mais tempo para o trabalho técnico." e a linguagem de serviços do `PRODUCT.md` (AD-385) — `nome-field-desk`
- [ ] Google Agenda: o ponto do AD-373 (regravar um evento apagado o restaura?) ficou sem teste, porque a tela não volta um compromisso cancelado para agendado — `google-agenda`
- [ ] Google Agenda: conferir o rodapé do compromisso e do prazo em 360 px e no tema claro (o navegador do agente não abre a sessão local) — `google-agenda`
- [ ] Usuária de validação: responder as questões 1 a 14 da spec das intimações (como reconhece que a publicação é para ela, tipos de intimação, prazo de cada um, dias úteis ou corridos, a partir de quando) — `intimacoes-djen`
- [ ] Usuário: responder as questões 15 (plano que libera as sugestões de intimação) e 16 (quantos dias a leitura volta para ver publicação cancelada) da spec — `intimacoes-djen`
- [ ] Confirmar o remetente `noreply@fielddesk.com.br`, escolhido pelo agente — `nome-field-desk`
- [ ] Usuária de validação: revisar a base de termos `.specs/features/prospeccao-djen/termos-especialidades.md` e escolher as especialidades do lançamento (antes da etapa 4) — `prospeccao-djen`
- [ ] Em espera (decisão do usuário em 2026-12-03: o leitor do DJEN no notebook basta por enquanto). Usuário: migrar API, web e worker para a Hosteg, no Brasil (AD-324); até lá a leitura do DJEN roda no computador do usuário (AD-328) e, na migração, a variável `WORKER_DJEN` sai do worker — `prospeccao-djen`
- [ ] Usuário: deixar o Docker Desktop abrindo no login do Mac (Settings → General → "Start Docker Desktop when you sign in"), para o leitor do DJEN (`docker-compose.djen.yml`) voltar sozinho — `prospeccao-djen`
- [ ] Usuário: antes de ligar a leitura do DJEN na Hosteg, confirmar que o plano do Atlas aguenta a base cheia (tamanho medido em 2026-12-19, em "Urgente") — `prospeccao-djen`
- [ ] Conferir no celular o painel da Automação (no computador conferido em 2026-12-06) — `painel-automacao`
- [ ] Conferir no celular a hierarquia nova do Dashboard, do Início e de Serviços (AD-313; no computador, nos três temas, conferido em 2026-12-06) — `dashboard`
- [ ] Decidir os pontos da skill `dashboard-design` que contrariam o Dashboard atual: barras no lugar da área empilhada da Entrada de serviços (AD-255 recusou barras), rosca só até 3 partes (hoje 4 + "Demais") e âmbar no a receber (hoje roxo "previsto") — `dashboard`
- [ ] Perguntar à usuária de validação se os honorários prévios devem abater sozinhos o honorário fixado (hoje são lançamento à parte; só o recebimento registrado no honorário abate o saldo) — `prazos-recebimentos`
- [ ] Conferir na tela o diálogo "Deslocamento já lançado" ao lançar duas vezes o deslocamento dos mesmos dias (o resto do item foi conferido em 2026-12-06) — `custo-deslocamento`
- [ ] Perguntar à usuária de validação se o compromisso automático da data da perícia do serviço deve passar de "Vistoria" para o tipo novo "Perícia" (hoje segue Vistoria, AD-302) — `agenda-eventos`
- [ ] Rodar `/impeccable init` para trazer o `PRODUCT.md` ao formato atual do impeccable (faltam Positioning, Operating Context, Evidence on Hand e Product Principles; o init preserva o que já está lá e pergunta o resto) — `gestao-escritorio`
- [ ] Conferir com a usuária de validação a lista única de Notificações: Abertas/Resolvidas no lugar das cinco situações e o número do menu contando prazos vencidos, sugestões e avisos (AD-282) — `notificacoes-processo-unico`
- [ ] Usuária de validação: conferir as regras das sugestões (suspensão, retomada, acordo, desistência, sentença → qual situação ou fase) e, nos processos cíveis (AD-353), se o alvará de levantamento (12548) deve sugerir o recebimento em vez de só avisar e se o trânsito em julgado é a hora de cobrar — `automacao-datajud`
- [ ] Com a chave nova do Datajud, conferir em Movimentações os movimentos do tribunal num serviço cível e o aviso de movimentação no dia seguinte (até 2026-12-19 não houve movimento novo para avisar; as publicações do DJEN foram conferidas em 2026-12-06) — `automacao-datajud`, `movimentacoes-djen`
- [ ] Conferir a meta do ano sem meta cadastrada e com o papel gestor (com meta e admin conferido em 2026-12-06) — `meta-receita`
- [ ] Confirmar as perguntas em aberto das specs: `central-notificacoes`, `automacao-datajud`, `laudo-vistoria`, `rotas-vistoria` (do ponto de partida já decididas, AD-372; falta o serviço de rota)
- [ ] Ativar e entrar com digital/PIN de verdade num celular (no computador já há duas ativadas em produção, uma no Windows e uma no Mac) — `acesso-aparelho`
- [ ] Conferir as telas no navegador: `anexar-laudo`, `fase-assistencia`, `novo-laudo`, `partes-servico`, `preencher-pdfs`, `rotina-servico`; listas em tabela no celular (Início, serviço aberto, parte, modelos, Automação e regras, AD-319); apoio no trajeto (busca de lugares); UAT geral com o seed — `fundacao`
- [ ] Conferir no celular: gráfico de serviços (`dashboard`), telas e exportação das listas (`filtros-lista`)
- [ ] PDF com a fonte Source Sans em produção — `biblioteca-modelos`
- [ ] Revisar os textos das fases (`fase-servico`) e os textos-base do laudo e da biblioteca NR-15/NR-16 (`laudo-montagem`, `laudos`, `novo-laudo`)
- [ ] Testar a leitura com atas e processos reais de outros tribunais — `importacao-processos`, `laudo-montagem`
- [ ] Assinar o feed num Google Agenda de verdade — `prazos-recebimentos`
- [ ] Conferir em `/court-divisions` criar uma vara, votar numa sugestão e salvar a nota (tela, botões Correto/Errado e formulários conferidos em 2026-12-06) — `contatos-varas`
- [ ] Decidir, vendo os sete temas, se as séries de gráfico deixam de ser pastel (hoje 1,7 a 3,2:1) e se a bolinha de tom dos selos escurece (hoje a partir de 2,4:1) — `temas`
- [ ] Conferir se o acento Coral do tema Céu não se confunde com o vermelho de atraso e de erro — `temas`
- [ ] Conferir a Logística no celular e, no computador, o Mapa com a faixa de dias, os Serviços agendados e o intervalo de datas (hub e edição da rota conferidos em 2026-12-06, termo em PDF com fotos e assinatura em 2026-12-04); confirmar observações internas fora do PDF — `logistica-paginas`
- [ ] Conferir no navegador a aba "Para perito" com resultado de verdade ("vi", "Cadastrar serviço" e a linha abrindo a página do processo) e o "Fechar" da página do processo até o serviço salvo — `prospeccao-djen`
- [ ] Conferir no Planejamento de rota o ponto de partida digitado: endereço, coordenadas, endereço não encontrado e a partida mantida ao recarregar — `rotas-vistoria`
- [ ] Conferir o tour guiado com o menu recolhido, no celular e como operador, e revisar os textos (menu aberto conferido em 2026-12-06) — `tour-guiado`

### Código que ficou para trás — agente

- [ ] Conferir no sandbox do Asaas o status da cobrança depois de um estorno parcial concluído (no cartão só sai no dia seguinte ao pagamento): se virar `REFUNDED`, a conferência tiraria o acesso inteiro (AD-402) — `cadastro-checkout`
- [ ] Google Agenda: o envio pula o evento em qualquer erro definitivo do Google; um 401 ou 403 em todos os eventos termina como enviado sem nada no Google. Pular só no 400 e desconectar no 401/403 (o client passa a dizer o status) — `google-agenda`
- [ ] Logo nos e-mails do sistema (hoje sem imagem): imagem hospedada nas cores do Linho, já que e-mail não lê os tokens (AD-368) — `nome-field-desk`
- [ ] Conferir na tela o topo do menu lateral com a faixa do mapa, nos temas claro e escuro (o local pede passkey, AD-369) — `nome-field-desk`
- [ ] Site: subir para o Astro 7 quando o monorepo sair do Vite 7 (o Astro 7 pede Vite 8, AD-377) — `site-divulgacao`
- [ ] Contato pelo repasse da Vercel: conferir em produção se o limite por IP conta o visitante ou o IP da Vercel (`trust proxy` de um salto; com a Vercel na frente são dois) — `site-divulgacao`, `paginas-publicas`
- [ ] Avisar o navegador das passkeys apagadas no servidor (sinal `unknownCredential`/`allAcceptedCredentials` do WebAuthn), para o gerenciador de senhas parar de sugerir as antigas; pede a API distinguir passkey inexistente de outra falha — `acesso-aparelho`
- [ ] Publicação do DJEN cancelada depois de guardada continua em Movimentações (a leitura só pede do último dia em diante); entra na spec das intimações (INT-04) — `movimentacoes-djen`, `intimacoes-djen`
- [ ] No Histórico de auditoria, a linha "Criou" de um registro já excluído continua link e abre "não encontrado" — `gestao-escritorio`
- [ ] Testes de tela que às vezes estouram 5 s só com a suíte inteira rodando (`apps/web/src/routes/_private/_admin/users/add/index.unit.test.tsx`, `auth`, `range-picker`, cadastro de serviço, Prospecção); sozinhos passam, e em 2026-12-19 a suíte inteira passou duas vezes; causa não achada — `gestao-membros`, `fundacao`
- [ ] Conferir a tela de planos no celular (a emulação de celular do navegador do agente troca o aparelho e derruba a sessão local; precisa de um aparelho de verdade) — `prospeccao-djen`
- [ ] Aviso no sino quando o pacote completo está para vencer, como o da Automação — `prospeccao-djen`
- [ ] Aviso no sino no dia do retorno de uma oportunidade (`Lead.followUpOn`): exige o módulo `prospecting` nas notificações e um aviso sem serviço — `prospeccao-djen`
- [ ] Linha clicável de tabela sem acesso por teclado (Tab + Enter): escolha do serviço, prazos e movimentações do serviço eram botões antes da AD-319, e nenhuma listagem tem; decidir com o usuário entre foco na linha ou link na `TableIdentity` — `gestao-escritorio`
- [ ] Sugestões expiradas legíveis sem o módulo (D2) e evidência da sugestão no diário de bordo — `automacao-datajud`
- [ ] Criar a receita junto com o recebimento quando o serviço não tem honorário em aberto (hoje a tela manda lançar no Financeiro) — `automacao-datajud`
- [ ] Avisar quando o CNJ recusar a chave do Datajud: hoje a rodada termina como concluída, e só o log mostra a recusa; a Automação parou em 2026-12-10 sem ninguém ver — `automacao-datajud`
- [ ] Medir um lote cheio do Datajud (50 números de fixtures públicas, nunca de produção): tempo de resposta e se o `size` corta resultados; toda a conta de escala depende disso — `automacao-datajud`
- [ ] Resposta truncada do Datajud (`truncated`) refazer a busca em vez de virar "não encontrado", e juntar o mesmo número de escritórios diferentes no mesmo lote — `automacao-datajud`
- [ ] Movimentação automática ao protocolar o laudo ou receber parcela (AD-121) — `documentos-pdf`
- [ ] Foto da vistoria excluída aparece no diário com o id da foto como recurso (o id não é ObjectId e o `describeRequest` o trata como texto); o mesmo vale para outros caminhos com UUID — `gestao-escritorio`
- [ ] Excluir uma parte (juntar as repetidas pelo nome já existe em Partes) — `importacao-processos`
- [ ] Sumário do PDF do laudo com número de página — `laudos`
- [ ] Imagens do Word importado como modelo — `biblioteca-modelos`
- [ ] Relatório financeiro separar as categorias novas (hoje em "Outras despesas"); excluir e renomear tipo de serviço e categoria — `servicos`
- [ ] Confirmar a busca de endereço no formato novo quando o OpenStreetMap voltar a aceitar (AD-214) — `custo-deslocamento`
- [ ] Voto concorrente em sugestão de vara pode se perder e a gravação sugestão + vencedor não é atômica (baixo risco) — `contatos-varas`
- [ ] Varas: a lista devolve no máximo 500 e a busca pelo nome é feita no navegador. Produção já tem 1.798 varas (2026-12-19), então sem filtro a lista corta e a busca não acha todas; levar a busca para o servidor — `contatos-varas`, `prospeccao-djen`

## Resolvidos

- [x] 2026-12-19 — Foto do topo da página Sobre, escolhida por você, e Segurança no mesmo modelo da Sobre — `paginas-publicas`
- [x] 2026-12-19 — Foto real na página Segurança, escolhida por você, no lugar da ilustração gerada (AD-403) — `pagina-marketing`
- [x] 2026-12-19 — Roadmap conferido item por item com o código, o site no ar e o banco de produção (só leitura): os feitos baixados, os feitos em parte só com o que falta — `fundacao`
- [x] 2026-12-19 — Front-end sem chave secreta: nenhum segredo nos arquivos do app no ar, que só lê `VITE_API_URL` e `VITE_APP_VERSION` — `fundacao`
- [x] 2026-12-19 — Site sem link quebrado: oito páginas, links de fora e âncoras conferidos no ar — `paginas-publicas`
- [x] 2026-12-19 — Painel da Automação com a linha do dia gravada em produção todos os dias desde 01/12 — `painel-automacao`
- [x] 2026-12-19 — Primeira rodada da `sugestoes-datajud` conferida em produção: linha de base do TRT16 em 28/11 com data de autuação e quatro assuntos; das sugestões de preencher, sete aceitas e três recusadas — `sugestoes-datajud`
- [x] 2026-12-19 — Processos de TJ no Datajud conferidos em produção: nove com data, assuntos e movimentos; em 07/12 o TJRS respondeu na 14ª tentativa e o TJSC na 26ª, em 09/12 na 1ª e na 11ª — `automacao-datajud`
- [x] 2026-12-19 — Disjuntor do Datajud conferido: nenhum lote desistiu desde 02/12; no pior dia (07/12, TJSC) foram 26 tentativas, com resposta às 15:49 (AD-355) — `automacao-datajud`
- [x] 2026-12-19 — Lançamento avulso de honorários prévios de um processo do TJSC anulado, com o recebimento registrado no honorário fixado — `prazos-recebimentos`
- [x] 2026-12-19 — Despesas de deslocamento repetidas anuladas: não sobrou nenhuma ativa em dobro no mesmo serviço — `custo-deslocamento`
- [x] 2026-12-19 — Vistoria da rota de dezembro que não aparecia no mapa: local reescrito em 07/12, com as coordenadas lidas pelo sistema e sem caractere invisível — `logistica-paginas`
- [x] 2026-12-19 — Entrada por digital ou PIN refeita depois da passkey de teste de 24/11 — `gestao-escritorio`, `acesso-aparelho`
- [x] 2026-12-19 — Context7 respondendo no app Claude com a chave nova — `harness`
- [x] 2026-12-19 — Prospecção pelo DJEN sai de "Agora": etapas 1 a 5 prontas e no ar, a última em 2026-11-30 (AD-320 a AD-324, AD-329), com a leitura pelo computador do usuário até a Hosteg (AD-328) — `prospeccao-djen`
- [x] 2026-12-19 — Trocar de plano mantém a assinatura atual até a nova ser paga (AD-401), e a conferência diária no Asaas retira o estorno que o webhook não trouxe (AD-402); conferido no sandbox — `cadastro-checkout`
- [x] 2026-12-19 — Planos em tabela comparativa e rodapé com Legal, WhatsApp e a linha "Já tenho conta" (AD-400) — `pagina-marketing`
- [x] 2026-12-18 — Página de marketing nova aprovada por você e no ar em `https://fielddesk.com.br`, com a seção de parceiros; menu, fundo branco e rodapé novos em todas as páginas do site (AD-399) — `pagina-marketing`, `site-divulgacao`
- [x] 2026-12-18 — Você mandou os SVGs das placas de parceiros (AD-397) — `pagina-marketing`
- [x] 2026-12-18 — Design da página de marketing liberado pelo usuário, com a Prospecção no título e o aviso do plano embaixo dos botões — `pagina-marketing`
- [x] 2026-12-18 — Respostas do usuário sobre a página de marketing, design e tasks escritos — `pagina-marketing`
- [x] 2026-12-18 — Context7: chave nova no `~/.zshrc` e nas configurações do Claude Code. A chave antiga ainda valia; a recusa vinha de o app de desktop não ler o `~/.zshrc` e mandar o cabeçalho vazio — `harness`
- [x] 2026-12-18 — Base da página de marketing escolhida pelo usuário: clickup.com. Estudo completo e spec da página nova escritos — `pagina-marketing`, `site-divulgacao`
- [x] 2026-12-17 — Bordão "Field Desk: menos burocracia, mais tempo para o trabalho técnico." aprovado pelo usuário (AD-385) — `nome-field-desk`
- [x] 2026-12-17 — Produto, harness, site e docs falam de serviços técnicos em geral, "da contratação ao recebimento", sem o usuário como perito; `PRODUCT.md` alinhado à AD-308 e bordão novo (AD-385) — `nome-field-desk`
- [x] 2026-12-16 — Google: calendário "Field Desk" do teste local apagado na conta `fielddeskbr@gmail.com`; fica um só "Field Desk" lilás, com as perícias e prazos reais, e o vínculo segue sem pendência (último envio 22:46) — `google-agenda`
- [x] 2026-12-16 — Google Agenda vinculado de novo a `fielddeskbr@gmail.com` com o app publicado (sem aviso de app não verificado); envio de produção conferido às 21:59 e perícias reais no calendário "Field Desk" — `google-agenda`
- [x] 2026-12-16 — Asaas: site da conta `https://app.fielddesk.com.br` valendo (autorizado por SMS em 16/12 22:05), conta aprovada e webhook "FieldDesk billing" ativo, fila sem pausa e sem falhas; ainda sem envio nos logs, a prova fica com a validação com dinheiro de verdade — `nome-field-desk`, `cadastro-checkout`
- [x] 2026-12-16 — Railway: serviço `function-bun` apagado (domínio responde Not Found); API e worker online e `/health` com sucesso — `google-agenda`
- [x] 2026-12-16 — Checklist: páginas de privacidade e de termos com o texto final no site, e o endereço e o e-mail no topo do Contato (sem telefone) — `paginas-publicas`
- [x] 2026-12-16 — Google Cloud: logo quadrada salva, marca verificada e branding publicado ("Sua marca foi verificada e está aparecendo para os usuários"); a tela de permissão mostra a logo marinho e âmbar e os links de `fielddesk.com.br`. Mudar nome, logo ou links depois pede verificar e publicar de novo — `google-agenda`, `site-divulgacao`
- [x] 2026-12-16 — Termos de uso e Política de privacidade publicados como versão final, sem o aviso de rascunho e com o endereço do MEI, por decisão do usuário sem esperar a revisão do advogado — `paginas-publicas`
- [x] 2026-12-16 — Termos e Privacidade com os dados da empresa: o Field Desk fica no MEI do usuário (CNPJ 52.611.729/0001-06), encarregado o titular, foro de Itapemirim/ES — `paginas-publicas`
- [x] 2026-12-16 — Marca única marinho e âmbar: Linho como tema padrão do app e do site e logo quadrada de 120 px para o Google (AD-384) — `site-divulgacao`, `google-agenda`
- [x] 2026-12-16 — Rascunho completo de Termos de uso e Política de privacidade publicado no site, com os dados do relato de problema citados; falta a revisão do advogado — `paginas-publicas`, `feedback-usuario`
- [x] 2026-12-16 — Google Cloud (Branding): página inicial `https://fielddesk.com.br`, privacidade e termos em `fielddesk.com.br`, salvos e conferidos depois de recarregar; o painel avisa que a marca mudou e pede nova verificação ("Verificar marca" não clicado) — `site-divulgacao`, `google-agenda`
- [x] 2026-12-16 — Vercel: `www.fielddesk.com.br` redireciona para a raiz com 308 (permanente) — `site-divulgacao`
- [x] 2026-12-16 — Site no ar em `https://fielddesk.com.br`: projeto `fielddesk-site` na Vercel, DNS da raiz e do `www` no registro.br, HTTPS; conferido por fora (páginas 200, 404, imagens e `/api/health` chegando à API pelo repasse) — `site-divulgacao`
- [x] 2026-12-16 — Site de divulgação em `apps/site` (Astro): apresentação, planos do contrato e as sete páginas públicas saídas do app; rodapé do app levando ao site — `site-divulgacao`
- [x] 2026-12-16 — Checklist: título e descrição por página, texto alternativo nas imagens, imagens em WebP, site conferido em 360 px, página 404 e "Começar" como chamada clara, todos no site — `site-divulgacao`
- [x] 2026-12-15 — Google Cloud: app publicado (Em produção, sem verificação), logo enviada e página inicial em `https://app.fielddesk.com.br/about`; verificação de marca ainda não enviada — `google-agenda`
- [x] 2026-12-15 — Google Cloud: prompt 5 (conferência) — tudo como configurado, exceto a logo, que não ficou salva, e a página inicial `https://fielddesk.com.br`, que não abre — `google-agenda`
- [x] 2026-12-15 — Google Agenda validado em produção (T8): criar, editar, abrir no Google, excluir, desvincular e vincular de novo pelo menu "…"; cada envio chegou ao Google em 9 a 16 s — `google-agenda`
- [x] 2026-12-15 — Railway: `GOOGLE_CLIENT_SECRET` do worker corrigido (tinha o valor do ID); primeiro envio de produção ao Google Agenda feito (calendário criado, 10 itens) — `google-agenda`
- [x] 2026-12-15 — Atlas: papel `fielddesk-worker` com `appointments` (find) e `calendarlinks` (find, update, remove), conferido pelos privilégios — `google-agenda`
- [x] 2026-12-15 — Google Agenda: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` e `SECRET_ENC_KEY` na API e no worker da Railway; deploy do `6c4ef67` ativo nos dois e `/health` 200 — `google-agenda`
- [x] 2026-12-15 — Google Agenda validado em localhost com a conta real (vincular, recarregar o retorno, criar, editar pelo link do Google, abrir no Google, excluir, desvincular e vincular de novo) — `google-agenda`
- [x] 2026-12-15 — Domínio `fielddesk.com.br` verificado no Search Console pela conta do Google Cloud (TXT na raiz; não remover) — `google-agenda`
- [x] 2026-12-12 — Google Cloud: prompts 1 a 3 (projeto `fielddesk-br` na conta `fielddeskbr@gmail.com`, tela de consentimento em teste, cliente OAuth "Field Desk Web"); os três escopos ficaram não sensíveis — `google-agenda`
- [x] 2026-12-12 — Vínculo com o Google Agenda implementado (T1 a T7, AD-376), testado com o Google simulado — `google-agenda`
- [x] 2026-12-12 — Google Agenda citado na política de privacidade — `google-agenda`
- [x] 2026-12-12 — Google Agenda: e-mail da conta na tela de permissão (AD-374) e desconectado como faixa na agenda e na conta (AD-375) confirmados — `google-agenda`
- [x] 2026-12-11 — `design.md` e `tasks.md` do Google Agenda, com o roteiro de subagentes — `google-agenda`
- [x] 2026-12-11 — Perguntas 1 a 12 da spec do Google Agenda respondidas (padrões aceitos) — `google-agenda`
- [x] 2026-12-11 — Passkey antiga escolhida na sugestão do e-mail falhava em silêncio; agora mostra o motivo, e a sugestão cancelada não entra mais na página inicial — `acesso-aparelho`
- [x] 2026-12-10 — Nome, logo e descrição do Field Desk aplicados no GitHub, Railway, Resend, Zoho Mail, Asaas e Atlas — `nome-field-desk`
- [x] 2026-12-10 — Relato conferido: o usuário recebeu em produção o e-mail com a imagem anexada; no navegador (local, com sessão), cabeçalho no celular com os três pontinhos na linha do título, aviso de servidor sem resposta com "Enviar erro" e tela de erro com "Enviar este erro", os dois abrindo a janela com os dados da falha — `feedback-usuario`
- [x] 2026-12-10 — `ADMIN_EMAIL` criada na Railway, no serviço da API (produção), com novo deploy ativo; `MAIL_PROVIDER` lá é `resend` (AD-356) — `feedback-usuario`
- [x] 2026-12-09 — Faixa do mapa no topo do menu lateral, no lugar do logo com nome (AD-369) — `nome-field-desk`
- [x] 2026-12-09 — Marca nas cores do Linho, ícone próprio da aba e do app, topo do menu lateral só com o logo (AD-368) — `nome-field-desk`
- [x] 2026-12-09 — Logo aplicado no app, nas cores do tema: menu lateral, páginas públicas, tela de acesso, favicon e ícones (AD-367) — `nome-field-desk`
- [x] 2026-12-09 — Logo do Field Desk definido e kit em `brand/logo/`: originais, uma cor, negativo, corte pequeno, favicon e ícones, prancha e guia de uso (AD-366) — `nome-field-desk`
- [x] 2026-12-09 — Nome do escritório editável pelo admin no Escritório (`/office`) — `documentos-pdf`
- [x] 2026-12-09 — Rodapé das páginas públicas fala de serviços, não de perícias (AD-308) — `paginas-publicas`
- [x] 2026-12-09 — Página de contato de produção testada: mensagem enviada pelo sistema e recebida em `contato@fielddesk.com.br` — `nome-field-desk`
- [x] 2026-12-09 — `TERMS_INBOX` do worker e `CONTACT_EMAIL` da API em `contato@fielddesk.com.br` (antes um e-mail pessoal e um de outro produto), API e worker publicados e no ar — `nome-field-desk`
- [x] 2026-12-09 — Troca de e-mails entre as caixas do usuário e `contato@fielddesk.com.br` testada nos dois sentidos — `nome-field-desk`
- [x] 2026-12-09 — Caixas `contato@` e `admin@fielddesk.com.br` no Zoho Mail, com MX, SPF, DKIM e DMARC no registro.br, conferidos por fora (AD-365) — `nome-field-desk`
- [x] 2026-12-08 — Usuário de banco `fielddesk-api` (`readWrite` só em `fielddesk`) criado no Atlas e API publicada de novo com sucesso — `producao-api`
- [x] 2026-12-07 — Chaves `S3_*` da Railway confirmadas: a API de produção leu um arquivo do bucket novo — `nome-field-desk`
- [x] 2026-12-07 — Webhook do Asaas renomeado para "FieldDesk billing" e organização do Atlas renomeada pelo usuário — `nome-field-desk`
- [x] 2026-12-07 — Troca de nome fechada: endereço gerado da Railway removido, `validation.md` escrita e plano arquivado — `nome-field-desk`
- [x] 2026-12-07 — Asaas de produção com o webhook em `api.fielddesk.com.br` e projeto antigo do Atlas apagado — `nome-field-desk`
- [x] 2026-12-07 — Worker da Railway e leitor local do DJEN no banco novo, sem nada só no antigo; `.env.prod.local` com as cadeias novas nos nomes `PROD_*` — `nome-field-desk`
- [x] 2026-12-07 — Vercel publica a partir do repositório `FieldDesk` (conferido no segundo envio) — `nome-field-desk`
- [x] 2026-12-07 — Railway: projeto `Field Desk`, API em `api.fielddesk.com.br` e ligada ao banco novo; segundo envio com o `vercel.json` e o `RUN_BOOK.md` nos nomes novos — `nome-field-desk`
- [x] 2026-12-07 — AWS: bucket `ethica-files-838329745472` esvaziado com as versões e stack `ethica-files` apagada — `nome-field-desk`
- [x] 2026-12-07 — Banco de produção copiado para `fielddesk` no cluster novo, com contagens e índices conferidos (AD-364) — `nome-field-desk`
- [x] 2026-12-07 — Atlas: projeto `FieldDesk` e cluster `fielddesk-cluster` criados em São Paulo, com o papel e o usuário do worker — `nome-field-desk`
- [x] 2026-12-07 — AWS: stack e bucket `fielddesk-files` criados em São Paulo e arquivos copiados — `nome-field-desk`
- [x] 2026-12-07 — Resend com `fielddesk.com.br` verificado (São Paulo) e Vercel respondendo em `app.fielddesk.com.br` — `nome-field-desk`
- [x] 2026-12-07 — Endereços definidos pelo usuário: site na raiz, sistema em `app.fielddesk.com.br`, API em `api.fielddesk.com.br` (AD-363) — `nome-field-desk`
- [x] 2026-12-07 — Domínio `fielddesk.com.br` registrado pelo usuário no registro.br, com o DNS do próprio registro.br — `nome-field-desk`
- [x] 2026-12-07 — Perguntas da troca de nome respondidas pelo usuário (grafia Field Desk, sem compatibilidade, renomear tudo) e spec escrita — `nome-field-desk`
- [x] 2026-12-07 — Nome trocado no repositório: pacotes `@fielddesk/*`, textos, chaves do navegador, ambiente local, skills `fielddesk-*` e docs vivos (AD-362) — `nome-field-desk`
- [x] 2026-12-06 — Movimentações conferida no navegador em produção, no serviço do TRT16 e em três do TJRS em tela larga (lista, trecho, diálogo, link, processo sigiloso e seção vazia) — `movimentacoes-djen`
- [x] 2026-12-06 — Leitor do DJEN reconstruído e primeira leitura das publicações em produção: 67 publicações de 9 processos — `movimentacoes-djen`
- [x] 2026-12-06 — Papel `ethica-worker` do Atlas com a collection `courtpublications` (find, insert, update, createIndex, remove), conferido nos privilégios do usuário do worker antes do deploy — `movimentacoes-djen`
- [x] 2026-12-06 — Movimentações do serviço numa seção só, com as publicações do DJEN (texto e link), os movimentos do Datajud e o lançado à mão; a seção "No tribunal" saiu (AD-360) — `movimentacoes-djen`
- [x] 2026-12-06 — Sete temas vistos em produção e aprovados pelo usuário, com a borda única discreta — `temas`
- [x] 2026-12-06 — Borda decidida: o usuário viu campo e fios em 3:1 e recusou; um token de borda só, discreto, para tudo (AD-359) — `temas`
- [x] 2026-12-06 — Sete temas novos na regra 60/30/10 (Neve, Pedra, Creme, Linho, Céu, Marinho, Carvão), tokens derivados de três cores por tema, padrão seguindo o aparelho e nenhum componente com cor fixa ou `dark:` (AD-358) — `temas`
- [x] 2026-12-06 — Contraste das cores conferido com conta em cada tema: texto, link, botão, foco, status, selos e agenda em 4,5:1 ou mais sobre o fundo e as superfícies de hover e seleção (AD-358) — `temas`
- [x] 2026-12-06 — Relato de problema e sugestão de melhoria nos três pontinhos de toda página logada, com imagens, tela de erro e "Enviar erro" nos avisos de falha do sistema (AD-354, AD-356, AD-357) — `feedback-usuario`
- [x] 2026-12-06 — Usuário respondeu os padrões que faltavam da spec do relato (caixa `ADMIN_EMAIL`, responder para quem relatou, 10 a 5.000 caracteres, só erro inesperado e servidor sem resposta, 3 imagens de 5 MB, entrega única) — `feedback-usuario`
- [x] 2026-12-06 — Disjuntor por tribunal no Datajud: o lote tenta até o dia acabar e os outros lotes do tribunal esperam na fila (AD-355) — `automacao-datajud`
- [x] 2026-12-06 — Logs `datajud.request` da rodada das 05:00 lidos (28/11 a 06/12): não passa nas primeiras tentativas, o lote do TRT16 desistiu em 01/12 e 02/12; virou a spec do disjuntor (AD-355) — `automacao-datajud`
- [x] 2026-12-06 — Usuário confirmou que os três pontinhos do relato ficam só nas páginas logadas; com acesso vencido, na tela de planos, vale o Contato — `feedback-usuario`
- [x] 2026-12-06 — Usuário confirmou que o endereço da tela vai inteiro no relato, com filtros e texto da busca — `feedback-usuario`
- [x] 2026-12-06 — Processos de TJ (perícias cíveis) no acompanhamento do Datajud, com fixture real do TJRS e o índice do DF corrigido para `TJDFT` (AD-353) — `automacao-datajud`
- [x] 2026-12-06 — Cobrança testada pela tela no sandbox (PIX, boleto, operador, período vencido, upgrade); corrigidos o upgrade sem webhook (AD-352) e a tela de planos sem sessão, que agora leva ao login — `cadastro-checkout`
- [x] 2026-12-06 — Conferido no banco de produção (só leitura): nenhum escritório tem assinatura nem cliente no Asaas (o ETHICA tem o plano gravado à mão), então não há assinatura antiga sem o plano para gravar (AD-351) — `cadastro-checkout`
- [x] 2026-12-06 — Assinatura trocada passa a valer pelo plano da cobrança (AD-351): pagamento dela libera, estorno dela tira; conferido no sandbox — `cadastro-checkout`
- [x] 2026-12-06 — Assinatura Mensal + Automação testada no sandbox: cartão de teste, acesso e módulo liberados juntos; bateria de cobrança no sandbox e falso alarme do teste no log corrigido — `cadastro-checkout`, `automacao-datajud`
- [x] 2026-12-06 — Asaas sandbox: conta aprovada pela API (`POST /v3/sandbox/myAccount/approve`, sem formulário), chave Pix aleatória criada e QR Code conferido numa cobrança `UNDEFINED` de teste (apagada em seguida); a API local já tinha subido depois do `ASAAS_WEBHOOK_TOKEN` novo, sem reinício — `cadastro-checkout`
- [x] 2026-12-06 — Tour guiado com uma parada para Prospecção, depois de Laudos (escolha do usuário), conferida no navegador local — `tour-guiado`
- [x] 2026-12-06 — Cidade "Itajaí/SC" preenchida em Escritório no escritório ETHICA de produção, pela tela (fica no histórico de auditoria) — `biblioteca-modelos`
- [x] 2026-12-06 — Conferência na tela local (desktop, temas Claro, Escuro e Azul): Dashboard (faixa de cinco números, roscas, meta, mês no Mix), Início, Serviços (contratante da perícia cortado, filtros prontos, Visão completa, Importar planilha, linha da meta, detalhe com "Não preenchido"), Notificações (números nas abas, tooltip do Serviço, ações em ícone), Laudos (números nas abas), Logística (hub, "Editar" da rota abrindo o compromisso), Agenda (cores dos tipos novos, Recebimentos no diálogo), "Registrar recebimento" no serviço e no lançamento, Histórico de auditoria (filtros prontos), menu recolhido com ⌘B, meta em Escritório, painel da Automação (rosca filtrando a lista), Varas e "Visualizar PDF" na porta 18080 — `dashboard`, `filtros-lista`, `servicos`, `notificacoes-processo-unico`, `logistica-paginas`, `agenda-eventos`, `prazos-recebimentos`, `fundacao`, `meta-receita`, `painel-automacao`, `contatos-varas`, `documentos-pdf`, `temas`
- [x] 2026-12-06 — Achados da conferência e corrigidos: coluna curta das listas (OS, data, valor) quebrava em duas linhas porque o `text-pretty` do título desfazia o `whitespace-nowrap`; eixo de valores do Fluxo de caixa e da Meta cortava o "R" de "R$ 13,5 mil" (eixo de 64 para 84 px) — `filtros-lista`, `dashboard`
- [x] 2026-12-05 — Validação das entregas do dia com casos de uso e falhas, no teste e na tela; corrigidos o honorário zerado, a mensagem do motivo longo e as URLs com filtro inválido (AD-350) — `gestao-escritorio`, `prazos-recebimentos`, `automacao-datajud`, `filtros-lista`
- [x] 2026-12-05 — Histórico de auditoria na exportação ZIP, `historico-auditoria.csv` (AD-349), conferido na API local — `documentos-pdf`, `gestao-escritorio`
- [x] 2026-12-05 — Filtro Categoria do Financeiro no botão "Filtros" da tabela, conferido no navegador local — `dashboard`
- [x] 2026-12-05 — "Visualizar PDF" com erro no ambiente local: faltava `CHROMIUM_PATH` apontando para o Chrome do Mac no `.env` (o padrão `/usr/bin/chromium` só existe no Docker); exemplo no `.env.example` — `documentos-pdf`
- [x] 2026-12-05 — Exclusões com o nome do que foi apagado no Histórico de auditoria; a troca de permissões já saía com o nome do membro (AD-348), conferido no navegador local — `gestao-escritorio`
- [x] 2026-12-05 — Cidade do escritório antes da data no fecho e na capa do laudo, campo Cidade em Escritório (AD-347); campo conferido no navegador local — `biblioteca-modelos`, `novo-laudo`
- [x] 2026-12-05 — Categorias do Dashboard: explicação no tooltip da fatia, linha da legenda abrindo o Financeiro filtrado e filtro Categoria no Financeiro (AD-346), conferido no navegador local — `dashboard`
- [x] 2026-12-05 — Honorário fixado abaixo do já recebido recusado na edição do serviço, antes de gravar (AD-345) — `prazos-recebimentos`
- [x] 2026-12-05 — Rejeitar uma sugestão pede o motivo, opcional, guardado pela API; conferido na tela local (Notificações), motivo gravado no banco — `automacao-datajud`
- [x] 2026-12-05 — Opções das quatro pendências que pedem decisão (honorário abaixo do recebido, filtro de categoria, cidade no laudo, nomes na auditoria) desenhadas em `.specs/plans/2026-12-05-pendencias-para-decidir.html`, aguardando a escolha do usuário
- [x] 2026-12-05 — Produção, escritório ETHICA: rodapé trocado de "OS: [numero da OS]" para `[NUMERO_OS]` (com o OK do usuário); a ficha do serviço sai com "OS: 024-2026-ETH" — `documentos-pdf`
- [x] 2026-12-05 — Marcador `[NUMERO_OS]` no cabeçalho e rodapé dos PDFs e do Word do laudo — `documentos-pdf`
- [x] 2026-12-05 — Possível impedimento também pelas partes na página do processo da Prospecção, e a marca de "já trabalhamos juntos" vira ponto com tooltip (AD-344) — `prospeccao-djen`, `partes-servico`
- [x] 2026-12-05 — "Já trabalhamos juntos (N)" na lista e no detalhe de Partes e advogados, para parte e advogado em qualquer polo (AD-343) — `partes-servico`

- [x] 2026-12-05 — Resumo do dia pula de uma vez quem já recebeu no dia (AD-342) — `central-notificacoes`
- [x] 2026-12-05 — Índice `{ status, dueDate }` em `Transaction` para os lançamentos a vencer do worker — `central-notificacoes`
- [x] 2026-12-05 — PDF de serviços parados e ficha do serviço com o termo serviço (AD-308) — `documentos-pdf`
- [x] 2026-12-05 — Estorno de um pagamento não fecha o acesso que outro pagamento ainda paga (AD-341) — `cadastro-checkout`
- [x] 2026-12-05 — Excluir o laudo anexado reabre o prazo "Entrega do laudo" que ele cumpriu — `anexar-laudo`
- [x] 2026-12-05 — Assinatura apagada tira o `signatureId` do presente — `campo-vistorias`
- [x] 2026-12-05 — Número do processo sem quebra nas tabelas do PDF — `documentos-pdf`
- [x] 2026-12-04 — Conferido em produção no Chrome do usuário: 3 fotos no painel do serviço `002-2026-ETH` e na vistoria, fotos e assinatura no PDF do termo, logo do escritório — `producao-api`
- [x] 2026-12-04 — 7 arquivos de produção movidos para as pastas por serviço e do escritório, com os registros atualizados — `producao-api`
- [x] 2026-12-03 — Pastas por serviço no bucket (PRD-01, AD-340): perguntas respondidas pela usuária de validação, design, tasks e código, conferido no navegador local contra o RustFS — `producao-api`
- [x] 2026-12-03 — `DATAJUD_API_KEY` conferida na Railway: presente na API e no worker, a mesma do `.env` local (conferência pela soma, sem expor o valor) — `sugestoes-datajud`
- [x] 2026-12-03 — Projetos antigos da AWS fechados ("Ready Set Build", com o bucket de us-east-2 e a chave exposta, e "knk", vazio) — `arquivos-s3`, `producao-api`
- [x] 2026-12-03 — Envio direto ao bucket conferido em produção (anexo, download, exclusão, fotos da vistoria) e sobras de teste apagadas — `arquivos-s3`
- [x] 2026-12-03 — Arquivos direto no bucket no ar: rotas e web (T7 a T11) na `main` — `arquivos-s3`
- [x] 2026-12-03 — Bucket em sa-east-1 na conta pessoal (AD-339): stack `ethica-files` com CORS da Vercel e versões em 14 dias, arquivos copiados, chave nova e `S3_*` trocadas na Railway; conta pessoal limpa (dental-ease, iotlog, projetinho, horaAtual) — `arquivos-s3`, `producao-api`
- [x] 2026-12-03 — Prova no bucket de produção (T12): tipo, tamanho e escritório errados recusados, link sem checksum — `arquivos-s3`
- [x] 2026-12-03 — Arquivos direto no bucket: contrato, envio pendente com cota, rotas de anexo, vistoria e laudo, web e conferência local no RustFS (T5 a T11; push das rotas e do web segurado até o CORS de produção) — `arquivos-s3`
- [x] 2026-12-03 — Provider de arquivos com links assinados de envio e download, leitura do começo do arquivo e limite de 100 clientes por escritório (T4, AD-336) — `arquivos-s3`
- [x] 2026-12-02 — `case:deleted` com assinante em `automation` (apaga o `CaseCourtSync`) e em `prospecting` (tira o vínculo da oportunidade), AD-338 — `arquivos-s3`, `automacao-datajud`, `prospeccao-djen`

- [x] 2026-12-02 — Planejados os arquivos direto no S3 (spec, design, tasks, AD-334 a AD-338) e ajustado o modelo do bucket (14 dias, parâmetro `AppOrigins`) — `arquivos-s3`, `producao-api`

- [x] 2026-12-02 — "Registrar a entrega" do laudo continua chamada direta, sem evento `report:delivered` (AD-337) — `laudos`

- [x] 2026-12-01 — Excluir a perícia apagar as fotos do laudo no storage, resolvido pela AD-332 — `laudo-montagem`

- [x] 2026-12-01 — Conferido no navegador local com S3 (RustFS): editar, desativar, reativar e excluir membro (sessões, passkeys, áreas e oportunidades apagadas), convites pendentes, e excluir serviço removendo do bucket o anexo, o PDF do laudo e a foto do rascunho, com a cota de volta a zero — `gestao-membros`, `laudos`

- [x] 2026-12-01 — Gestão de membros: editar, desativar (encerra sessões, passkeys e push), reativar, excluir (com `user:deleted` na prospecção) e convites pendentes (AD-333) — `gestao-membros`, `acesso-aparelho`

- [x] 2026-12-01 — Excluir o serviço remove do bucket os arquivos dos laudos dele e devolve a cota (AD-332) — `laudos`

- [x] 2026-12-01 — Ações do diálogo da notificação num grupo de botões; os 8 serviços de teste restantes ("QA 16:10" e "Teste Datajud") apagados do banco local — `central-notificacoes`

- [x] 2026-12-01 — Ajustes de leitura: parte sem CPF repetido e sem título duplicado, assunto do serviço à direita do status, notificação sem bloco recolhível, faixa da vara em duas linhas, modelos de área antiga na tabela "Sem área"; os 2 serviços "Teste XSS" do banco local apagados — `grupo-recolhivel`, `contatos-varas`, `biblioteca-modelos`

- [x] 2026-12-01 — Página da vara no lugar das janelas, faixa de dados na página da parte e linha do Mapa abrindo a vistoria (AD-331) — `contatos-varas`, `grupo-recolhivel`, `logistica-paginas`

- [x] 2026-12-01 — Contato da parte em seção aberta, sem o bloco recolhível — `grupo-recolhivel`

- [x] 2026-12-01 — Prospecção: página do processo no lugar do diálogo do funil, com partes, advogados, peritos, etapas, publicações e o formulário da oportunidade; colunas Partes, Advogados e Perito judicial fora das listas (AD-330) — `prospeccao-djen`

- [x] 2026-11-30 — Telas da Prospecção conferidas no navegador; classe do processo em maiúsculas corretas, nomes quebrando dentro da coluna e texto vazio próprio para os peritos do escritório — `prospeccao-djen`
- [x] 2026-11-30 — Tela de planos conferida no navegador (desktop): comparação completa com o grupo "Módulos" e `/billing?upgrade=prospecting`; os cartões do upgrade ficavam deslocados à direita e agora ficam juntos no centro — `prospeccao-djen`
- [x] 2026-11-30 — Prospecção liberada para teste no escritório ETHICA (o único de produção): `prospectingUntil` em 31/12/2027, igual ao acesso e à Automação — `prospeccao-djen`
- [x] 2026-11-30 — Prospecção, etapa 5: pacote completo Mensal (R$ 120,00) e Anual (R$ 1.224,00), bloqueio da Prospecção sem o pacote e comparação por módulo na tela de planos (AD-329) — `prospeccao-djen`

- [x] 2026-11-30 — Leitura do DJEN em produção pelo computador do usuário (AD-328): `WORKER_DJEN=skip` no worker da Railway e container `docker-compose.djen.yml` com `WORKER_DJEN=only` — `prospeccao-djen`

- [x] 2026-11-30 — Worker de produção volta a subir na versão nova: o papel `ethica-worker` do Atlas ganhou permissão em `courtsyncdays`, nas collections da leitura do DJEN, `court_divisions`, `prospect_areas` e `leads`; deploy `12c8e9b7` no ar — `prospeccao-djen`, `painel-automacao`

- [x] 2026-11-30 — Coluna "Cliente | Comarca" mostra o tribunal e a vara da assistência técnica com processo (AD-327); `TERMS_INBOX` definido no worker de produção e no `.env` local; produção: as duas áreas da Prospecção sem tipo apagadas (cópia em `ethica-backups`) e nenhuma matriz de permissões salva a completar — `prospeccao-djen`

- [x] 2026-11-30 — Assistência técnica mostra processo, vara e partes (AD-327); área da Prospecção por raio, estado inteiro ou cidades com comarca — `prospeccao-djen`

- [x] 2026-11-30 — Prospecção, etapa 4 concluída: e-mail semanal de termos novos e revisão final (registro do perito em qualquer formato, esfera pela API, áreas só de pessoas ativas) — `prospeccao-djen`

- [x] 2026-11-30 — Prospecção, etapa 4 parte C: lista para perito com o nome da pessoa, reserva, possível homônimo e impedimento, e abas por atuação — `prospeccao-djen`

- [x] 2026-11-30 — Prospecção, etapa 4 parte B: lista para assistente técnico com impedimento e "já trabalhamos juntos", funil da oportunidade e fechamento que cria o serviço de assistência técnica — `prospeccao-djen`

- [x] 2026-11-30 — Prospecção, etapa 4 parte A: área por cidade e raio, confirmação manual da cidade do órgão, leitura do DJEN só nos tribunais das áreas, permissão `prospecting`, "Partes e advogados" — `prospeccao-djen`

- [x] 2026-11-30 — Revisão final das varas compartilhadas: matriz de permissões gravada com módulo que não existe mais não derruba a sessão; escritório que volta a um valor da vara tira o voto do que tinha sugerido; planilha grava a nota de quem importa na vara já cadastrada; a fusão recusa o `--apply` com esfera divergente sem `--accept-court-type-conflicts`; contato da vara no serviço filtra pela esfera — `contatos-varas`

- [x] 2026-11-28 — Toda lista de itens em tabela (`DataTable`), como o Mapa do campo; `ItemGroup` e as linhas-cartão saem do código e dos padrões (AD-319) — `gestao-escritorio`
- [x] 2026-11-28 — Botão de sugestão leva ao campo e mostra nele o valor novo com Rejeitar/Aprovar, no detalhe do serviço e do lançamento (AD-318) — `sugestoes-datajud`
- [x] 2026-11-28 — Página Automação como painel do que a automação fez no período (faixa, atividade com a fileira de consultas, roscas) e lista paginada dos processos acompanhados pela última movimentação; worker grava o dia do acompanhamento (AD-314) — `painel-automacao`
- [x] 2026-11-28 — Hierarquia tipográfica do Dashboard (títulos de seção, faixa de números, legendas e rosca) e skill `dashboard-design` (AD-313) — `dashboard`
- [x] 2026-11-28 — Blocos recolhíveis numa moldura só com cabeçalho fino e acinzentado (serviço, parte, agenda, prazo) e lançamento editado na própria página, sem diálogo (AD-312) — `grupo-recolhivel`
- [x] 2026-11-28 — Dados do Datajud apagados de novo em produção depois do deploy da `sugestoes-datajud` (1 cópia do processo, 1 acompanhamento, 2 jobs), para a linha de base partir do zero — `sugestoes-datajud`
- [x] 2026-11-28 — A assistência encerrada recebe a sugestão `finished` e as regras leem o `serviceType` (AD-310) — `sugestoes-datajud`
- [x] 2026-11-28 — Sugestões do Datajud ao lado do dado (botão roxo e rosa), detalhe do lançamento, "Abrir" nas notificações, regras completas pela TPU, hora de cobrar e de encerrar pelo estado do processo, preencher vara e autuação pelo tribunal, busca pelo número no cadastro e lista do tribunal sem ruído (AD-304, AD-309) — `sugestoes-datajud`
- [x] 2026-11-28 — Sem "Marcar todos como lidos" nas Notificações; ações em ícones com tooltip; Serviço com tooltip das partes (AD-311) — `notificacoes-processo-unico`
- [x] 2026-11-28 — "Visão completa" nos Filtros prontos de Serviços e nome do contratante sem passar por cima da coluna seguinte — `filtros-lista`
- [x] 2026-11-27 — Tipo e fase do serviço só em enums; "Serviços finalizados" traz as Parcerias finalizadas e o filtro de tipo usa um parâmetro só (AD-310) — `servico-enums`
- [x] 2026-11-27 — Usuária de validação confirmou as 14 questões da spec `sugestoes-datajud`; encerramento com honorários recebidos segue a AD-306 (perícia: "Honorários recebidos", assistência: "Finalizado") — `sugestoes-datajud`
- [x] 2026-11-27 — Filtro Situação (Em andamento / Finalizados) em Serviços e filtros prontos só de serviço; regra "gestor de serviços, não de perícias" no `AGENTS.md` (AD-308) — `filtros-lista`
- [x] 2026-11-27 — "Filtros prontos" no menu "…" de Serviços (ocultar finalizados) e do Histórico de auditoria (AD-307) — `filtros-lista`
- [x] 2026-11-27 — Filtros das listas com "Marcar todas" e o resumo "Todas, exceto …" — `filtros-lista`
- [x] 2026-11-27 — "Honorários recebidos" deixa de encerrar o serviço; encerram só as fases de perdas, "Acordo / desistência" e "Finalizado" (AD-306) — `fase-servico`
- [x] 2026-11-27 — Fase "Finalizado" na Assistência técnica, que encerra o serviço (AD-305) — `fase-assistencia`
- [x] 2026-11-27 — Fase inicial "Nomeado" antes de "Nomeação aceita" no cadastro do serviço — `fase-servico`
- [x] 2026-11-26 — Recebimento do honorário pelo detalhe do serviço e pelo diálogo do lançamento, abatendo o saldo do honorário fixado — `prazos-recebimentos`
- [x] 2026-11-25 — Consulta ao Datajud às 05:00 e tempo limite de 120 s, pela sobrecarga do CNJ vista nos logs (AD-303) — `automacao-datajud`
- [x] 2026-11-25 — Produção: o 0017068-93.2025.5.16.0008 (TRT16) do ETHICA consultado com linha de base em 24/11, pelos logs do worker (a página não foi aberta em produção) — `processos-acompanhados`
- [x] 2026-11-25 — Worker na Railway com a versão de 2026-11-24 (deploy de 24/11 01:13; logs `datajud.request` nas rodadas de 24 e 25/11) — `processos-acompanhados`
- [x] 2026-11-25 — TRT16 do ETHICA consultado na rodada de 24/11 (9ª tentativa, linha de base gravada); o 429 era sobrecarga do cluster do CNJ, não bloqueio do IP da Railway — `automacao-datajud`
- [x] 2026-11-25 — Pedidos da usuária de validação: contagem nas abas de Notificações e Laudos, cartão de Serviços agendados mais baixo, rota ordenada por dia e "Editar" que abre o compromisso na Agenda, deslocamento sem lançar em dobro (AD-301), tipos Inspeção, Avaliação e Perícia (AD-302), "Serviços entregues" e mês no Mix de serviços; plano em `.specs/features/logistica-paginas/plans/2026-11-25-ajustes-perita-logistica-abas.md` — `central-notificacoes`, `laudos`, `logistica-paginas`, `custo-deslocamento`, `agenda-eventos`, `servicos`, `dashboard`
- [x] 2026-11-24 — `apps/web/DESIGN.md` atualizado com o código (YAML válido, tokens de link, gráficos e status, campo de 44px, selo em `packages/ui`, componentes padrão revertidos na AD-299, coluna `max-w-4xl` só no hub) e `.impeccable/design.json` regenerado — `gestao-escritorio`
- [x] 2026-11-24 — Escritório, Minha conta, Relatórios e hubs de Laudos e Logística de volta à versão com `StepList`, `PageIntro`, `LinkCard` e `InfoCard` (AD-299) — `gestao-escritorio`
- [x] 2026-11-24 — Simplificação dos componentes do `apps/web`, grupos A, B e C (AD-295 a AD-297); plano em `.specs/features/gestao-escritorio/plans/2026-11-24-simplificar-componentes.md` — `gestao-escritorio`
- [x] 2026-11-24 — Varredura estética com o Playwright (31 rotas, desktop e celular): sem célula sozinha, sem texto colado em sublinhado, sem rolagem lateral, sem sombra em controle (AD-293, AD-294) — `gestao-escritorio`
- [x] 2026-11-24 — Meta em Serviços sem depender do menu (AD-291); Recebimentos com hierarquia de valores; faixa de números sem célula sozinha nem dica colada no sublinhado; Dashboard com a faixa no topo (AD-292, AD-298) — conferido com o Playwright, menos o diálogo dos Recebimentos — `meta-receita`, `dashboard`, `prazos-recebimentos`
- [x] 2026-11-24 — Ícone do cabeçalho dos detalhes no ladrilho do `LinkCard` — `gestao-escritorio`
- [x] 2026-11-24 — Listas com o ícone de volta e a seta ↗ nas linhas que levam a outra tela — `gestao-escritorio`
- [x] 2026-11-24 — `ItemGroup` só flex com gap: cada linha é um `Item` com borda, sem sombra; mapa e rota do campo no mesmo formato — `gestao-escritorio`
- [x] 2026-11-24 — `LinkList` excluído; toda lista de linhas usa o `Item` com borda (`ItemGroup variant="list"`), selos à direita e na largura toda — `gestao-escritorio`
- [x] 2026-11-24 — Conferidos no navegador local /automation (situações, textos e ordem) e a seção No tribunal de um serviço não encontrado — `processos-acompanhados`
- [x] 2026-11-24 — Processos acompanhados: todo serviço acompanhado aparece, com a situação de cada um, também na seção No tribunal; o worker grava o não encontrado — `processos-acompanhados`
- [x] 2026-11-24 — Usuária de validação: perguntas da spec de processos acompanhados respondidas (padrões da spec; seção No tribunal aceita) — `processos-acompanhados`
- [x] 2026-11-23 — Lote do Datajud com 429 tenta 12 vezes no dia em vez de desistir em cerca de 20 minutos (AD-286) — `automacao-datajud`
- [x] 2026-11-23 — API num padrão único: controller sem try/catch, 404 no service, convite numa entidade, model só no repository, kebab-case, tudo travado no teste estrutural (AD-284) — `api-padrao-unico`
- [x] 2026-11-23 — Testes de falha em Notificações e Financeiro: lista resiste a data ilegível do tribunal, honorário do serviço não duplica em mudanças simultâneas, datas e valores impossíveis param na borda (AD-283) — `notificacoes-processo-unico`, `prazos-recebimentos`
- [x] 2026-11-23 — Notificações numa lista só (Abertas/Resolvidas), sem abas aninhadas, com uma leitura e um contador na API (AD-282) — `notificacoes-processo-unico`
- [x] 2026-11-23 — Página Automação Datajud conferida no navegador local, com e sem o módulo (menu, sugestões, processo acompanhado com link, regras e oferta) — `automacao-datajud`
- [x] 2026-11-22 — Produção: collection `opportunities` (vazia) apagada e `prospecting` tirado do único convite que tinha, depois da cópia em `ethica-backups` e da confirmação do usuário; nenhum serviço, usuário ou diário de bordo tinha dado da Prospecção — `prospeccao-datajud`
- [x] 2026-11-22 — Página Automação Datajud no lugar da Prospecção; Prospecção removida inteira do código, sem shim (AD-281) — `automacao-datajud`, `prospeccao-datajud`
- [x] 2026-11-22 — GitHub Actions habilitadas no repositório (estavam desligadas, por isso o CI nunca rodou); o workflow CI passa a rodar a cada push na main — `fundacao`
- [x] 2026-11-22 — Collection antiga `deadlines` apagada na produção (já copiada para `notifications`); healthcheck da API conferido em Settings na Railway — `central-notificacoes`, `producao-api`
- [x] 2026-11-22 — Configuração da Railway da API e do worker passada para Settings (config-as-code deixa de valer em 01/12/2026); `railway.json` e `railway.worker.json` saíram do repositório — `producao-api`
- [x] 2026-11-22 — Worker no ar na Railway (Dockerfile.worker, healthcheck /health, Datajud e push ligados), usuário `ethica-worker` com role própria no Atlas e chaves VAPID na API e no worker — `central-notificacoes`, `automacao-datajud`
- [x] 2026-11-22 — Central de notificações, worker de lembretes, e-mail do dia, avisos, sino, preferências e push; Automação Datajud com plano de R$ 80, acompanhamento no tribunal e sugestões para aprovar (Fases 0 a 6) — `central-notificacoes`, `automacao-datajud`
- [x] 2026-11-22 — Produção (D8): prazos antigos copiados para `Notification` (11 prazos, 11 itens de agenda) pelo script avulso, já apagado — `central-notificacoes`
- [x] 2026-11-22 — Conferir no navegador a Central (prazo criado, cancelado e visto na agenda e no serviço), a aba Avisos, o sino e Conta → Notificações — `central-notificacoes`
- [x] 2026-11-22 — Meta de receita do ano: cadastro em Escritório, acompanhamento no Dashboard e, por escolha de cada pessoa, em Serviços (AD-258) — `meta-receita`
- [x] 2026-11-22 — Editar honorário no Financeiro não dá mais erro 500 (`internal_error`) ao salvar — `prazos-recebimentos`
- [x] 2026-11-22 — Texto que parece número sem aspas na URL em todas as telas (busca, paginação, período do Dashboard) (AD-257) — `fundacao`
- [x] 2026-11-22 — Dashboard e Início reformulados conferidos no navegador (6 e 12 meses, três temas, celular) — `dashboard`
- [x] 2026-11-22 — Dashboard e Início reformulados com gráficos, hierarquia macro → micro e cores indicativas (AD-255) — `dashboard`
- [x] 2026-11-22 — Rankings do Dashboard e do Início com contexto: barras pelo maior valor com drill-down, categorias no período do fluxo de caixa com o anterior e escala comum, composição por justiça com os sem justiça (AD-253) — `dashboard`
- [x] 2026-11-21 — Lista de destinos (`LinkList`) no desenho sem moldura e na largura toda; Início com compromissos e serviços parados um embaixo do outro — `gestao-escritorio`
- [x] 2026-11-21 — Modelo aberto (`/expert-reports/templates/details`) no mesmo padrão do laudo aberto: lista numerada, expandir/recolher, setas e "…" por seção — `biblioteca-modelos`
- [x] 2026-11-21 — `seed:templates`: modelos de laudo e parecer de todas as áreas na biblioteca do escritório — `fundacao`
- [x] 2026-11-21 — `seed:volume` com e-mails e links no formato real, sem `example.com`/`exemplo` — `fundacao`
- [x] 2026-11-21 — Produção configurada: Railway com as variáveis do Asaas (URL, chave, token do webhook, retorno para `https://ethica-zeta.vercel.app/billing`), `CONTACT_EMAIL` e Resend conferido, `SMTP_*` removidas; Asaas com webhook "Field Desk billing" (quatro eventos, envio sequencial, token), chave Pix e Site cadastrados — `cadastro-checkout`, `paginas-publicas`, `acesso-email`, `producao-api`
- [x] 2026-11-21 — PIX e boleto na tela do Field Desk, cartão na fatura do Asaas, e acesso aberto sem webhook pela conferência da tela de planos (AD-251) — `cadastro-checkout`
- [x] 2026-11-21 — Conta de produção do Asaas aprovada (MEI) — `cadastro-checkout`
- [x] 2026-11-21 — Página de planos no modelo da Vercel: preço por mês, avulsa dentro do Mensal e comparação em grupos (AD-250) — `cadastro-checkout`
- [x] 2026-11-21 — Página Sobre (`/about`) no modelo da usuária de validação, com link na coluna Produto do rodapé — `paginas-publicas`
- [x] 2026-11-21 — Página Contato com formulário enviado por e-mail ao Field Desk (AD-249) — `paginas-publicas`
- [x] 2026-11-21 — Rodapé comum das páginas sem login e páginas Novidades, Segurança, Suporte, Contato, Termos de uso e Política de privacidade (AD-248) — `paginas-publicas`
- [x] 2026-11-21 — Página de planos no modelo shadcnblocks da usuária de validação e teste pelo primeiro mês (AD-247) — `cadastro-checkout`
- [x] 2026-11-20 — Tela de planos em `/billing` com os quatro planos em carrossel (AD-245, AD-246) — `cadastro-checkout`
- [x] 2026-11-20 — Escritório com CPF ou CNPJ no cadastro e no Asaas, com os dígitos conferidos (AD-244) — `cadastro-checkout`
- [x] 2026-11-20 — Seletor de intervalo no cabeçalho da Logística com mês, ano, semana e mês inteiro (AD-243) — `logistica-paginas`
- [x] 2026-11-20 — Faixa de dias na horizontal (dia, intervalo, dia da semana e fim de semana) nas três páginas da Logística, botões do mapa flutuando sobre ele e ações do cartão agrupadas (AD-242) — `logistica-paginas`
- [x] 2026-11-20 — Logística em páginas por intenção, intervalo de datas e termo da vistoria assinado em PDF (AD-239) — `logistica-paginas`
- [x] 2026-11-20 — `seed:volume`: dados em volume no escritório de um login para a conferência visual (`RUN_BOOK.md`) — `fundacao`
- [x] 2026-11-20 — Serviços: OS discreta abaixo da faixa, tabela normalizada e detalhe compacto com "Não preenchido" no fim (AD-238) — `servicos`
- [x] 2026-11-20 — Temas Claro, Escuro e Azul (dourado) e cor de ação única nos botões e detalhes (AD-237) — `temas`
- [x] 2026-11-19 — Serviços por mês/tipo e Início com número escrito: tabela por mês e rankings (AD-236) — `dashboard`
- [x] 2026-11-19 — Dashboard com valores escritos: fluxo de caixa em tabela de calor e categorias em ranking (AD-235) — `dashboard`
- [x] 2026-11-18 — Tutorial de uso para novos usuários: tour guiado do primeiro acesso, por permissão (AD-233) — `tour-guiado`
- [x] 2026-11-18 — Rodar `integration`/`e2e` com o Mongo local (642 testes verdes) — `fundacao`
- [x] 2026-11-18 — Estorno e chargeback tiram o período pago (AD-232) — `cadastro-checkout`
- [x] 2026-11-18 — Teste com os 5 dias de carência (AD-231) — `cadastro-checkout`
- [x] 2026-11-18 — Conferido no sandbox do Asaas: cartão salvo na assinatura após a primeira fatura e CNPJ inválido recusado (o cadastro passou a conferir o dígito) — `cadastro-checkout`
