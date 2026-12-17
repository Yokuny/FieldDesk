---
feature: Google Agenda na agenda
slug: google-agenda
descricao: A pessoa vincula a conta do Google e os compromissos e prazos do escritório chegam ao Google Agenda dela na hora
data: 2026-12-12
status: parcial
areas: [apps/api, apps/web, apps/worker, packages/contracts, packages/db, packages/google-calendar]
decisoes: [AD-010, AD-039, AD-137, AD-169, AD-267, AD-373, AD-374, AD-375, AD-376]
spec: [.specs/features/google-agenda]
---

# Google Agenda na agenda

**Status**: parcial · **Atualizado**: 2026-12-16 · **Áreas**: `apps/api`, `apps/web`, `apps/worker`, `packages/contracts`, `packages/db`, `packages/google-calendar`

> Documento vivo. A intenção está em `.specs/features/google-agenda/spec.md`.
> Correlação com o git: `git log --oneline -i --grep='google-agenda'`.

## O que foi feito

- Vincular a conta do Google em `/account` (antes do link iCal, que fica como o caminho para Outlook e Apple) e no menu "…" de `/agenda`; a volta do Google cai em `/agenda/google`, que troca o código uma vez só.
- O `apps/worker` mantém um calendário "Field Desk" na conta de cada pessoa vinculada com os compromissos e prazos do escritório (o mesmo conjunto do link iCal), enviando só a diferença.
- Desvincular apaga o calendário do Google e revoga a autorização; pessoa excluída, desativada ou sem a agenda na matriz de permissões cai na mesma limpeza.
- Vínculo desconectado (permissão tirada ou calendário apagado no Google) aparece como faixa em `/agenda` e em `/account`, com "Vincular de novo".
- Rodapé do compromisso no padrão do diálogo do prazo (`ButtonGroup`), com "Abrir no Google Agenda" nos dois diálogos quando o item já está no Google.
- Parágrafo do Google Agenda na política de privacidade.
- Tudo testado com o Google simulado; falta a validação com a conta real (T8).

## Por que

O link iCal de `/account` (`prazos-recebimentos`) leva a agenda ao Google com horas de atraso e pede uma configuração
escondida. O pedido de 2026-12-11 é vincular a conta do Google uma vez (em `/account` ou no menu "…" de `/agenda`) e
ter os compromissos e prazos no Google em instantes. Decidido com o usuário: só Field Desk → Google (o Google é cópia,
nada é lido de volta); a página de retorno do Google é `/agenda/google`; o rodapé do compromisso passa a agrupar as
ações secundárias num `ButtonGroup`, como o do prazo.

## Como

- **Vínculo**: model `CalendarLink` (`packages/db/src/models/calendar-link.model.ts`, dono: módulo `agenda`), um vivo por pessoa (índice único parcial, MongoDB 6 ou mais novo). A credencial de renovação fica cifrada com `SECRET_ENC_KEY` (`packages/db/src/crypto.helper.ts`).
- **Client do Google**: `packages/google-calendar/src/client.ts`, `fetch` puro no molde do `packages/datajud`, com classes de erro próprias. Pede o escopo `calendar.app.created` mais `openid` e o e-mail (AD-374); a troca recusa a resposta sem o escopo do calendário.
- **API**: `apps/api/src/modules/agenda/calendar-link.*` e as rotas em `appointment.router.ts`. O `state` do pedido é um JWT de 10 minutos preso ao hash do token da sessão. `calendarLinkService.requestSync` é chamado depois de toda gravação de compromisso (`appointment.service.ts`) e de prazo (`events/subscribers/agenda.subscriber.ts`), sem esperar e sem propagar erro (AD-373). Sem `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` e `SECRET_ENC_KEY`, o `GET` devolve `available: false` e a tela não mostra nada do Google; desvincular funciona mesmo assim.
- **Worker**: `apps/worker/src/jobs/calendar-link.ts` (`calendar_link_sync` e a varredura `calendar_link_sweep`, de hora em hora). Texto do evento por `externalCalendarItems` (`packages/contracts/src/schemas/calendar-entry.schema.ts`), o mesmo do feed iCal; id do evento por `calendarEventId`. O `sent` guarda o hash de cada corpo enviado.
- **Fila**: `enqueueWorkerJob` saiu do worker para `packages/db/src/workerQueue.ts`, porque a API passou a enfileirar.
- **Web**: `apps/web/src/components/calendar-link-actions.tsx`, `apps/web/src/query/calendar-link.ts` e `apps/web/src/routes/_private/agenda/google/index.tsx`.

Não desfazer sem ler: o design diverge da spec em dois pontos. A tela de permissão do Google pede também `openid` e o
e-mail da conta, para mostrar de quem é o vínculo (AD-374); e o vínculo desconectado aparece como faixa na agenda e na
conta, não como aviso da Central, que é do escritório inteiro (AD-375).

Limitação aceita: se a criação do calendário estourar o tempo depois de o Google criá-lo, a repetição cria um segundo
calendário "Field Desk" (os eventos não duplicam, o id é fixo).

## Como testar

Testes: `packages/google-calendar/src/client.unit.test.ts`, `apps/api/src/modules/agenda/calendar-link.*.test.ts`,
`apps/worker/src/jobs/calendar-link.int.test.ts`, `packages/db/src/models/calendar-link.model.int.test.ts` e os testes
de `apps/web/src/routes/_private/agenda/google/` e `account-calendar-feed`. Evidências em
`.specs/features/google-agenda/validation.md`. Com a conta real: T8 do `tasks.md`.

## Pendências

- [x] 2026-12-11 — Usuário aceitou os padrões das perguntas 1 a 12 da spec.
- [x] 2026-12-12 — Usuário: prompts 1 a 3 do Google Cloud. Os três escopos (AD-374) ficaram **não sensíveis**: publicar não pede vídeo nem análise de escopo, só a verificação de marca (o app tem logo).
- [x] 2026-12-15 — Usuário: domínio `fielddesk.com.br` verificado no Search Console (registro TXT `google-site-verification` na raiz, no DNS do registro.br; não remover).
- [x] 2026-12-15 — Usuário: prompt 5 (conferência).
- [x] 2026-12-15 — Usuário: app publicado no Google (Em produção), logo enviada e página inicial em `https://app.fielddesk.com.br/about`.
- [x] 2026-12-16 — Usuário: vínculo refeito com `fielddeskbr@gmail.com` com o app publicado (não vence mais).
- [x] 2026-12-16 — Usuário: logo quadrada (`brand/logo/png/field-desk-google-120.png`) salva, marca verificada e branding publicado no Google.
- [x] 2026-12-12 — Google Agenda citado na política de privacidade (`apps/web/src/routes/_public/privacy/index.tsx`).
- [x] 2026-12-11 — `design.md` e `tasks.md`.
- [x] 2026-12-12 — Usuário confirmou as duas divergências do design (AD-374 e AD-375).
- [x] 2026-12-12 — Agente: T1 a T7 do `tasks.md` (inclui `docs/partners.md` e o `packages/google-calendar` no mapa do `AGENTS.md`).
- [x] 2026-12-15 — Usuário: variáveis `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` e `SECRET_ENC_KEY` no `.env` local e na API e no worker da Railway (deploy do `6c4ef67` ativo nos dois, `/health` 200).
- [x] 2026-12-12 — Atlas de produção é MongoDB 8.0 (o índice parcial do `CalendarLink` pede 6 ou mais novo).
- [x] 2026-12-15 — Usuário: papel `fielddesk-worker` do Atlas ampliado com `appointments` (find) e `calendarlinks` (find, update, remove).
- [x] 2026-12-15 — Usuário: `GOOGLE_CLIENT_SECRET` do worker da Railway corrigido.
- [x] 2026-12-15 — Usuário: validação em produção com a conta real (T8). Sem teste: se regravar um evento apagado o restaura (AD-373), porque a tela não volta um compromisso cancelado para agendado.
- [ ] Usuário: confirmar a AD-376 (quem perde a agenda na matriz de permissões tem o calendário do Google apagado e a autorização revogada), decidida pelo agente na revisão.
- [ ] Agente: pular só o evento com 400 e desconectar no 401/403 (hoje qualquer erro definitivo pula o evento).
- [ ] Usuário: conferir na tela o rodapé do compromisso e do prazo em 360 px e no tema claro (no navegador do agente a emulação de celular derruba a sessão e a passkey não abre).

## Histórico

- 2026-12-16 — Calendário do teste local apagado no Google pelo agente do navegador. Restaram a agenda principal da conta e um único "Field Desk" lilás, com os prazos e perícias reais de dezembro e nenhum item de demonstração; o vínculo segue ativo e sem pendência. O agente relatou que o vínculo criou um calendário com outro ID durante a sessão, sem dizer por quê.
- 2026-12-16 — Agente do navegador (prompts em `.specs/features/google-agenda/plans/2026-12-16-prompts-plataformas.md`): desvinculou e vinculou de novo pela Minha conta; a tela do Google pediu só a permissão do calendário, sem o aviso de app não verificado, e o "Envio pendente" sumiu em 1 minuto. A conta tem três calendários "Field Desk": o azul é a agenda principal (nome do perfil) e há dois lilás iguais, o novo e o do teste local, que só se distinguem pelos itens. O serviço `function-bun` da Railway foi apagado.
- 2026-12-16 — Branding do Google pelo agente no Chrome: logo quadrada marinho e âmbar salva, "Verificar marca" aprovado em segundos sem pedir vídeo nem escopo, e branding publicado. A tela de permissão passou a mostrar a logo nova, a página inicial `https://fielddesk.com.br` e privacidade e termos do site. Avisos do projeto seguem para o contato de desenvolvedor (`fielddeskbr@gmail.com`). Trocar nome, logo ou links no Branding pede verificar e publicar de novo.
- 2026-12-15 — App publicado no Google (Em produção) sem verificação; depois, logo (do `icon-512.png`) e página inicial `https://app.fielddesk.com.br/about` salvas no Branding. O Google mostra o nome e a logo só depois de "Verificar marca", que ficou para depois: a logo do Google difere do ícone do topo do app, tem cantos brancos e a privacidade ainda está em elaboração.
- 2026-12-15 — Prompt 5 (conferência): projeto, escopos (os três não sensíveis), público em teste e cliente como configurados. A logo não ficou salva na tela de consentimento, e `https://fielddesk.com.br` não abre (sem registro A). Pela documentação do Google, app externo só com escopos não sensíveis não precisa de verificação para ir a produção; a verificação de marca só serve para mostrar nome e logo e pede página inicial pública no domínio (não só login) e política de privacidade final. Decisão do plano: publicar sem logo agora e deixar a verificação de marca para depois.
- 2026-12-15 — Validação em produção (T8) passou: criar, editar, abrir no Google na conta certa, excluir, desvincular (o calendário some) e vincular de novo pelo menu "…" (correção confirmada); envios em 9 a 16 s. Enquanto o app estiver em teste no Google, a tela mostra "O Google não verificou este app" e o vínculo vence em 7 dias: o prompt 6 (publicar) resolve.
- 2026-12-15 — O `GOOGLE_CLIENT_SECRET` do worker tinha o valor do ID; corrigido, o worker novo fez o primeiro envio de produção (calendário "Field Desk" criado, 10 itens enviados, nada pendente).
- 2026-12-15 — Com o papel do Atlas ampliado, a tentativa seguinte do envio passou do banco e abriu a credencial (a `SECRET_ENC_KEY` é a mesma nos dois serviços), mas o Google recusou o worker com `401 invalid_client`: o par `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` do worker difere do da API, que trocou o código sem erro.
- 2026-12-15 — Primeiro teste em produção: o vínculo pela Minha conta funcionou, mas o envio ficou parado em "Envio pendente" porque o papel `fielddesk-worker` do Atlas não tem `calendarlinks` nem `appointments` (o job falha com `user is not allowed to do action [find]`); o pedido do papel ampliado está no roadmap e na receita de `docs/features/nome-field-desk/infra.md`. "Vincular Google Agenda" no menu "…" da agenda não fazia nada: o menu desmonta o item no clique e o retorno do `mutate` morria junto; os callbacks passaram para a própria mutação. O calendário "Field Desk" cheio de itens que apareceu no Google é o do vínculo do teste local (banco local), não o de produção.
- 2026-12-15 — Railway: as três variáveis criadas na API e no worker pelo agente no Chrome (os segredos colados pelo usuário), `CORS_ORIGIN` e `APP_URL` conferidos como `https://app.fielddesk.com.br`, deploy do `6c4ef67` ativo nos dois e `/health` 200. O agente criou por engano um serviço `function-bun` com endereço público, publicado no mesmo deploy (remoção pendente).
- 2026-12-15 — Reteste local depois das correções: recarregar o retorno, editar pelo link da descrição (título preenchido; o vazio do primeiro teste não se repetiu), abrir no Google na conta certa, excluir, desvincular e vincular de novo funcionaram. Recusar a permissão mostrou a mensagem própria (texto trocado para "marque a opção", porque o Google mostra a caixa desmarcada). O envio ficou parado enquanto o worker local estava desligado: a tela só mostra "Envio pendente", o que vale também em produção se o worker cair (não há aviso de worker parado).
- 2026-12-12 — Teste local com a conta real (agente no Chrome): vínculo, primeira carga, criar, editar, cancelar, excluir, desvincular, vincular de novo e permissão retirada no Google (faixa de desconectado) funcionaram. Corrigido em seguida: a página de retorno recarregada mostrava "pedido venceu" (agora mostra o vínculo que existe) e deixava o código na URL quando a troca falhava; calendário desmarcado na tela do Google tem mensagem própria (`calendar_link_permission_missing`); "Abrir no Google Agenda" leva a conta (`authuser`), senão o Google abre a conta padrão do navegador e não acha o evento; "Envio pendente" some quando desconectado; as telas de erro deixaram de mostrar o texto de lista vazia. Ficaram: voltar um compromisso cancelado para agendado não existe na tela (o ponto do AD-373 sobre evento apagado fica sem teste); o título apareceu vazio ao salvar a edição aberta pelo link da descrição, sem causa achada no formulário, a conferir à mão.
- 2026-12-12 — Google Cloud configurado pelos prompts 1 a 3 com valores diferentes do roteiro: conta `fielddeskbr@gmail.com` e projeto `fielddesk-br` (número 194996818515), em vez de `fielddesk@gmail.com` e `fielddesk-app`; os prompts seguintes usam esses valores. Escopos não sensíveis; tela de consentimento em teste, com logo, usuário de teste `fielddeskbr@gmail.com`; cliente OAuth "Field Desk Web" com as origens e retornos do roteiro.
- 2026-12-12 — T1 a T7 implementadas pelo roteiro de subagentes, com o Google simulado. Divergências do design: o item neutro de `externalCalendarItems` leva também `kind` e `id`; o `state` leva o hash do token da sessão (o `TenantUser` não traz o id da sessão); calendário apagado no Google também zera `calendarId` e `sent`, para o "Vincular de novo" criar outro; o link da descrição abre o dia (`?date=`) e, no compromisso, o próprio item (`&appointmentId=`); a confirmação de desvincular fica no componente pai (o menu desmonta o filho). A revisão do diff trouxe: troca do código exige o escopo do calendário, limpeza que apaga a credencial mesmo com chave trocada ou erro definitivo, quem perde a agenda na matriz sai do Google (AD-376), evento recusado é pulado, desvincular sem o Google configurado e a página de retorno tira o código usado da URL. Os Dockerfiles copiam o pacote novo.
- 2026-12-12 — Usuário confirmou pedir o e-mail da conta na tela do Google (AD-374) e a faixa de desconectado na agenda e na conta (AD-375). Design ajustado: um envio por vínculo de cada vez, limpeza que não revoga com outro vínculo vivo da mesma conta, worker segue com uma tarefa por vez.
- 2026-12-11 — Design e tasks escritos (AD-373 a AD-375), com o roteiro de subagentes em `.specs/features/google-agenda/plans/2026-12-11-execucao-subagentes.md`. Divergências da spec: escopos `openid` e e-mail além do calendário (os prompts 2 e 5 do Google Cloud foram ajustados) e desconectado como faixa na agenda e na conta em vez de aviso da Central. Termo `CalendarLink` no glossário.
- 2026-12-11 — Usuário aceitou os padrões das perguntas 1 a 12 (a spec congelada segue com "No" na coluna; vale este registro). Prompts para o agente que opera o Google Cloud em `.specs/features/google-agenda/google-cloud-prompts.md`.
- 2026-12-11 — Spec escrita. Respostas do usuário no dia: direção só Field Desk → Google; "página de fallback" é o
  retorno do Google em `/agenda/google`; os botões no `ButtonGroup` são os do rodapé do compromisso.

## Referências

- Spec (congelada): `.specs/features/google-agenda/`
- Relacionadas: `agenda-eventos` (origem dos itens), `prazos-recebimentos` (link iCal)
