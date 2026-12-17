# Linguagem de serviços: tirar perito, perita e nomeação do que é geral

Data: 2026-12-17 · Feature: `nome-field-desk` · Decisão: AD-385 (reforça a AD-308)

## Pedido

O Field Desk é gestor de serviços em geral, não de perícias. A usuária de validação apontou "da nomeação ao
recebimento" como erro: nomeação é termo do judiciário; serviço comum é **contratado**. Um vídeo gerou o bordão
"mais perícia, menos burocracia", que também fala de um trabalho só.

## Onde muda

1. **Harness e produto**: `AGENTS.md`, `PRODUCT.md`, `docs/glossary.md`, `docs/templates/feature-doc.md`,
   `apps/web/CLAUDE.md`, `apps/api/CLAUDE.md`, `apps/web/DESIGN.md`, `apps/web/.impeccable/design.json`,
   `brand/logo/board/spec.json`, skills `fielddesk-docs`, `fielddesk-permissions`, `fielddesk-commit-standards`.
2. **Textos de divulgação e telas gerais** (`packages/i18n/src/index.ts`, `apps/site`): "da contratação ao
   recebimento", público como profissional técnico, trabalho em campo e equipe; missão sem "perito" nem "perícias".
3. **A pessoa que valida o sistema** deixa de ser "a perita" nos docs vivos (`docs/roadmap.md`, `feature.md`,
   comentários de código): passa a ser "a usuária de validação".

## O que fica (regra que só existe no tipo perícia, AD-308)

- Tipo de serviço Perícia, esfera, fases "Nomeado" e "Nomeação aceita", "Data da nomeação" na perícia.
- Atuação Perito/Assistente técnico, Prospecção pelo DJEN ("Para perito") e os termos que ela procura nas publicações.
- Modelos de laudo e marcadores `[NOME_PERITO]`/`[PERITO_*]`: estão gravados nos modelos dos escritórios em
  produção; trocar pede migração de dados.
- `.specs/**` e o log da `STATE.md`: registros congelados; a AD nova reforça a AD-308.

## Bordão

Nenhum bordão nomeia um tipo de serviço. Proposta em `PRODUCT.md`: "Field Desk: menos burocracia, mais tempo para
o trabalho técnico."
