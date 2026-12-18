---
feature: Editor de laudos e resumo do processo
slug: editor-laudos
descricao: A tela Laudos vira um editor com áudios, documentos, fotos e assinaturas do serviço, e o PDF do processo vira resumo em texto e áudio
data: 2026-12-18
status: planejado
areas: [apps/api, apps/web, packages/contracts, packages/db]
decisoes: [AD-114, AD-124, AD-145, AD-149, AD-152, AD-308, AD-339, AD-388, AD-389]
spec: [.specs/features/editor-laudos]
---

# Editor de laudos e resumo do processo

**Status**: planejado · **Atualizado**: 2026-12-18 · **Áreas**: `apps/api`, `apps/web`, `packages/contracts`, `packages/db`

> Documento vivo. Ainda não implementado: a intenção está em `.specs/features/editor-laudos/spec.md`.
> Correlação com o git: `git log --oneline -i --grep='editor-laudos'`.

## O que foi feito

- Nada no sistema. Só a spec inicial, com o processo da perícia pesquisado, os termos certos, o que já existe e as
  perguntas em aberto.

## Por que

O material do serviço fica em telas separadas, e ler os autos inteiros toma tempo antes da vistoria. O usuário pediu, em
2026-12-18, que a tela Laudos passe a reunir tudo e ganhe transcrição e resumo. A inteligência artificial volta ao plano
(AD-389), mas a trava da AD-124 continua: nenhum código antes de decidir fornecedor, limite e LGPD.

## Como

A definir no `design.md`. `laudo-vistoria` é a candidata a primeira etapa, porque não usa inteligência artificial.

## Como testar

A definir no `tasks.md`.

## Pendências

- [ ] Responder as perguntas da spec: 1 a 8 com a usuária de validação, 9 a 12 com o usuário.
- [ ] Opinião jurídica sobre segredo de justiça e envio de dados a serviço de inteligência artificial.
- [ ] `design.md` e `tasks.md`, com fornecedor, custo por serviço e limite.

## Histórico

- 2026-12-18 — Spec inicial. A página de marketing mostra as duas funções com o selo "Em breve" (AD-388,
  `pagina-marketing`).

## Referências

- Spec: `.specs/features/editor-laudos/`
- Relacionadas: `laudos`, `laudo-montagem`, `laudo-vistoria`, `campo-vistorias`, `servico-pasta-anexos`,
  `importacao-processos`
