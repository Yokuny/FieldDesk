# Field Desk — produto

## O que é

Plataforma multi-tenant de **gestão de serviços técnicos**, da contratação ao recebimento: o serviço com o
cliente e os prazos, a agenda das vistorias, o laudo feito a partir de modelos e o financeiro com o que falta
receber. Atende qualquer serviço técnico; a perícia judicial e a assistência técnica são tipos de serviço entre
outros, e o escritório cria os seus próprios (AD-158, AD-308).

Para serviços que correm num processo judicial, a **Automação processual** (premium, Automação Datajud no código)
acompanha o processo no tribunal, e a Prospecção encontra processos novos nas publicações dos tribunais.

Promessa: *menos burocracia, mais tempo para o trabalho técnico.* O desafio de quem presta serviço técnico não é o
conhecimento técnico, é a gestão do caos: clientes, prazos, vistorias, honorários e documentos espalhados.

## Linguagem

- O produto fala de **serviço** e de **contratação**. Perícia, perito e nomeação são termos do judiciário e só
  aparecem onde a regra é só do serviço judicial (esfera, fases da perícia, Prospecção, laudo pericial) — AD-385.
- Nenhum bordão, título ou texto de divulgação nomeia um tipo de serviço ou de profissional.
- Bordão (aprovado pelo usuário em 2026-12-17): **Field Desk: menos burocracia, mais tempo para o trabalho técnico.**

## Para quem

| Perfil | O que precisa |
| --- | --- |
| Profissional técnico (sozinho ou com escritório) | Não perder prazo, organizar vistorias, saber o que tem a receber |
| Equipe do escritório | Cadastrar serviços, agendar, lançar despesas |

Um tenant = um profissional ou escritório. Papéis (`admin`, `manager`, `operator`) seguem
`.agents/skills/fielddesk-permissions/SKILL.md`.

## Dores que o produto ataca

- **Garimpo de dados**: ler documentos longos só para extrair cliente, objeto e prazos.
- **Risco de prazos**: perder um prazo e prejudicar a reputação com os clientes.
- **Honorários esquecidos**: valores a receber que passam despercebidos.
- **Vistorias analógicas**: sistemas que travam em campo (fábrica, zona rural) sem internet.
- **Laudos manuais**: fotos e anotações espalhadas na hora de redigir o laudo.

## Princípios de produto

- O serviço é fonte única: prazo, honorário e compromisso apontam para ele.
- O que é automático é visível (`origem: automatico` na agenda, receita lançada por evento).
- Dinheiro só para quem precisa ver (financeiro restrito a admin/manager, AD-107).
- Texto de interface em português, chaves de tradução (`t()`), datas no fuso de São Paulo (AD-036, AD-103).

O que existe hoje, área por área: `docs/features/*/feature.md` (índice em `docs/index.md`). Próximos passos:
`docs/roadmap.md`.
