---
feature: Vistoria no laudo e revisão do laudo
slug: laudo-vistoria
descricao: Relatório fotográfico e anotações da vistoria no laudo, reabrir laudo concluído e excluir com confirmação explícita
data: 2026-11-01
status: planejado
areas: [apps/api, apps/web, packages/contracts]
decisoes: [AD-126, AD-129, AD-130, AD-149]
spec: [.specs/features/laudo-vistoria]
---

# Vistoria no laudo e revisão do laudo

**Status**: planejado · **Atualizado**: 2026-11-01 · **Áreas**: `apps/api`,`` `apps/web`,`` `packages/contracts`

> Documento vivo. Ainda não implementado: a intenção e os requisitos estão em
> `.specs/features/laudo-vistoria/spec.md` (perguntas em aberto a confirmar com a usuária de validação antes do design).
> Correlação com o git: `git log --oneline -i --grep='laudo-vistoria'`.

## O que foi feito

- Nada ainda: só a spec.

## Por que

O que o usuário colhe em campo ainda é redigitado no laudo (relatório fotográfico e anotações), e um laudo concluído por engano só sai excluindo a perícia. A AD-149 libera reabrir e excluir o laudo concluído, com a exclusão protegida por confirmação digitada.

## Como

A definir no `design.md`.

## Como testar

A definir no `tasks.md`.

## Pendências

- [ ] Confirmar com a usuária de validação a tabela "Assumptions & Open Questions" da spec.
- [ ] `design.md` e `tasks.md` (skill `fielddesk-spec-driven`).
- [ ] Implementação, validação e UAT.

## Histórico

- 2026-12-18 — Candidata a primeira etapa do editor de laudos (`editor-laudos`, pergunta 12): as fotos e anotações no laudo não dependem de inteligência artificial.
- 2026-11-01 — Spec criada (`.specs/features/laudo-vistoria/spec.md`).

## Referências

- Spec (congelada): `.specs/features/laudo-vistoria/`
