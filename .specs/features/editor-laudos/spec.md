# Editor de laudos e resumo do processo — Specification

**Origem**: pedido do usuário em 2026-12-18, aberto de propósito: ele é o desenvolvedor e pediu que o agente pesquisasse
o processo e os termos. Prefixo de requisito: `EDL`. É a spec própria que a AD-124 exige antes de qualquer código com
inteligência artificial; a direção está na AD-389. **Sem design** até as perguntas abaixo serem respondidas.

## Problem Statement

O que o profissional colhe num serviço fica espalhado: áudio e fotos na vistoria, PDFs nos anexos, texto no laudo. Para
escrever, ele abre uma tela de cada vez, ouve o áudio e digita. No serviço judicial há um trabalho anterior: ler o
processo inteiro, muitas vezes com centenas de páginas, antes de saber o que vai periciar.

São duas entregas ligadas pelo mesmo material:

1. **Editor de laudos**: a tela Laudos passa a reunir, dentro do serviço, tudo o que foi colhido, ao lado do texto.
2. **Resumo do processo**: o PDF vinculado ao serviço vira uma visão geral em texto e em áudio, para a pessoa se preparar.

## Como o processo funciona

Conferido no texto oficial do CPC (Lei 13.105/2015, planalto.gov.br) em 2026-12-18, salvo onde está dito. A Justiça do
Trabalho tem regras próprias, que não foram pesquisadas.

| Passo | Quem | Regra |
| --- | --- | --- |
| Nomeação | o **juiz** nomeia o perito e fixa o prazo do laudo | art. 465 |
| Resposta do perito | em **5 dias**: proposta de honorários, currículo e contatos. Pode se escusar por motivo legítimo, em 15 dias | arts. 465 § 2º e 157 § 1º |
| Indicação do assistente | cada **parte** indica o seu assistente técnico e apresenta **quesitos**, em 15 dias. O assistente não é nomeado pelo juiz | art. 465 § 1º |
| Vistoria (no processo, diligência) | o perito avisa os assistentes com pelo menos 5 dias | art. 466 § 2º |
| Laudo | objeto, análise técnica, método e resposta conclusiva a **todos** os quesitos, em linguagem simples | art. 473 |
| Entrega | no prazo do juiz, pelo menos 20 dias antes da audiência | art. 477 |
| Parecer e esclarecimentos | o assistente apresenta parecer em 15 dias; o perito esclarece divergências em 15 dias | art. 477 §§ 1º e 2º |

### Os termos

| O usuário disse | Termo certo |
| --- | --- |
| "PDF dos autos do processo" | **autos do processo** (no sistema do tribunal, "autos digitais"): todas as peças, documentos e decisões |
| "o tribunal, o fórum" | a **vara**, onde o juiz atua; quem cuida do processo lá é a **secretaria**. Fórum é o prédio; tribunal é o órgão acima |
| "repassa o PDF" | não é bem um repasse: nomeado e cadastrado como perito, o profissional **abre os autos no sistema do tribunal**. É o que dizem os manuais do TJBA e do TJCE. Como o PDF chega a ele na prática, e como chega ao assistente, é a pergunta 1 |
| "perito ou assistente nomeados" | o perito é **nomeado** pelo juiz; o assistente técnico é **indicado** pela parte |

## O que já existe e o que falta

| Pedido | Já existe | Falta |
| --- | --- | --- |
| Áudios e transcrição | gravar e guardar áudio na vistoria (`campo-vistorias`) | ouvir na tela do laudo; transcrever |
| Documentos e PDF | anexos do serviço (`servico-pasta-anexos`); "Preencher pelo processo" lê o PDF por regras e preenche quesitos e pedidos (`laudo-montagem`) | abrir o documento ao lado do texto; o PDF do processo não fica guardado |
| Imagens | "Inserir foto" e quadro de fotos no editor | todas as fotos num painel só; relatório fotográfico em bloco (`laudo-vistoria`) |
| Assinaturas | assinatura dos presentes na tela, na vistoria | chegarem ao laudo (pergunta 6) |
| Pré-visualização | "Visualizar PDF" antes de concluir | — |
| Resumo do que foi colhido | — | tudo |
| Resumo do processo em texto e áudio | — | tudo |
| Nome da tela | "Laudos" | nome novo (pergunta 9) |

## Goals

- [ ] Escrever o laudo sem sair da tela para buscar áudio, foto, documento ou assinatura.
- [ ] Nenhuma função de hoje se perde: modelos, seções, variáveis, quadro de fotos, PDF, Word, anexar laudo e concluir.
- [ ] Antes da vistoria, a pessoa entende o serviço lendo ou ouvindo um resumo curto.
- [ ] Tudo o que vem da inteligência artificial pode ser conferido na fonte e corrigido.

## Out of Scope

- Escolher fornecedor de inteligência artificial. Fica para o design, depois das perguntas.
- Baixar os autos sozinho do sistema do tribunal.
- Protocolar o laudo no processo.

## Assumptions & Open Questions

### Para a usuária de validação

| # | Pergunta | Padrão proposto pelo agente |
| --- | --- | --- |
| 1 | Como o PDF dos autos chega até você hoje, como perita e como assistente técnica? | A pessoa baixa do sistema do tribunal, ou recebe do advogado da parte, e anexa no serviço. |
| 2 | O resumo serve antes de aceitar? Nos 5 dias da proposta de honorários já é preciso saber o tamanho do trabalho e se há impedimento. | Sim: funciona assim que o PDF é anexado, em qualquer fase, já em "Nomeado". |
| 3 | O que a visão geral precisa ter? | Partes e advogados, o que se pede, objeto da perícia, quesitos de cada lado, local, datas e prazos, documentos importantes e o que está faltando. Cada item com a página de origem. |
| 4 | Quanto deve durar o áudio? | De 3 a 5 minutos, para ouvir no caminho. |
| 5 | O que você grava na vistoria: suas anotações ou a fala dos presentes? | As duas. O áudio original fica guardado, e a transcrição é corrigível e mostra o trecho do áudio. |
| 6 | "Receber assinaturas" é a dos presentes na vistoria ou a sua, no laudo, com certificado digital? | A dos presentes, que já é colhida, passa a entrar no laudo. A sua continua no sistema do tribunal, na hora de protocolar. |
| 7 | Até onde o sistema pode escrever? | Monta o rascunho com o que foi colhido (presentes, locais, fotos, trechos transcritos, quesitos). **Análise técnica, conclusão e resposta aos quesitos são suas.** |
| 8 | Você atua em processo em segredo de justiça? | Enquanto a regra não for confirmada, o resumo não roda nesses processos. |

### Para o usuário

| # | Pergunta | Padrão proposto pelo agente |
| --- | --- | --- |
| 9 | Nome novo da tela | "Editor de laudos", como no pedido. O menu continua "Laudos" até a decisão. |
| 10 | Em qual plano entra, e com que limite? Transcrição e resumo custam por uso. | Sem padrão: o custo por serviço é estimado antes do design. |
| 11 | O resumo serve só aos autos ou aos documentos de qualquer serviço? | A qualquer serviço (AD-308): contrato, planta e memorial também se resumem. "Autos" é o caso judicial. |
| 12 | `laudo-vistoria` (fotos e anotações no laudo, reabrir laudo) já tem spec. Vem antes? | Sim: é a primeira etapa do editor e não usa inteligência artificial. |

### Para o design resolver

| Assunto | O que pesa |
| --- | --- |
| Dado pessoal | Autos e laudos têm dado de saúde, e enviar a terceiro foi o motivo de adiar (AD-114, AD-124). Pede contrato com o fornecedor, sem treino com os dados, e texto novo na política de privacidade. |
| Onde roda | A AD-339 pede São Paulo; exceção só onde o provedor não tem Brasil, numa AD. Hoje a regra da skill `fielddesk-mcp` proíbe o app de chamar a ElevenLabs. |
| Segredo de justiça | O CPC restringe a consulta desses autos (art. 189 § 1º). A Resolução CNJ 615/2025 veda, no Judiciário, usar inteligência artificial externa com dado sigiloso sem proteção garantida. Se ela alcança a ferramenta particular do perito **não está claro**: pedir opinião jurídica. |
| PDF grande | O anexo aceita até 20 MB e o escritório tem 1 GB no total. Autos passam disso. |
| PDF escaneado | Sem texto não há leitura hoje (AD-114). Autos costumam trazer páginas escaneadas: precisa de OCR. |
| Confiança | Em abril de 2026 o STJ mandou retirar de um caso criminal um laudo feito por inteligência artificial, sem método verificável (HC 1.059.475, segundo a ConJur; o acórdão não foi lido). O laudo aqui é do profissional, e o sistema guarda a fonte de cada trecho. |

## User Stories

### P1: Tudo do serviço ao lado do texto — EDL-01
- **AC-01**: com o laudo aberto, a pessoa vê e usa fotos, áudios, documentos e assinaturas do serviço sem trocar de tela.
- **AC-02**: inserir um item leva ao ponto do cursor, no PDF e no Word.
- **AC-03**: todas as funções atuais da tela continuam.

### P1: Transcrever áudio — EDL-02
- **AC-01**: o áudio da vistoria vira texto corrigível, ligado ao áudio original.
- **AC-02**: sem conexão ou com erro, o áudio continua guardado e a pessoa pode pedir de novo.

### P1: Resumo do processo — EDL-03
- **AC-01**: com o PDF vinculado ao serviço, a visão geral mostra os itens da pergunta 3, cada um com a página de origem.
- **AC-02**: o que não foi encontrado aparece como não encontrado; nada é completado por suposição.

### P2: Ouvir o resumo — EDL-04
- **AC-01**: a visão geral toca em áudio no celular, com pausa e velocidade.

### P2: Resumo do que foi colhido — EDL-05
- **AC-01**: antes de concluir, a pessoa vê o que entrou no laudo, o que ficou de fora e os quesitos sem resposta.

### P1: Conferência humana — EDL-06
- **AC-01**: texto gerado aparece marcado até a pessoa revisar; o laudo não conclui com trecho sem revisão.

### P1: Limite e privacidade — EDL-07
- **AC-01**: o uso respeita o limite do plano e mostra quanto falta.
- **AC-02**: a pessoa sabe que o conteúdo vai para um serviço de inteligência artificial antes do primeiro uso.

## Success Criteria

- [ ] A usuária de validação escreve um laudo real sem abrir outra tela para buscar material.
- [ ] Ela lê ou ouve o resumo de um processo real e confirma que nada importante ficou errado.

## Fontes

- CPC: <https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm>
- Resolução CNJ 615/2025: <https://atos.cnj.jus.br/files/original1555302025031467d4517244566.pdf>
- Autos no PJe, manual do perito do TJBA: <https://www.tjba.jus.br/portal/wp-content/uploads/2024/11/MANUAL-DO-PJE-PARA-PERITOS.pdf>
- Perfil de perito no PJe, TJCE: <https://www.tjce.jus.br/credenciamento-peritos/manual-do-perito-no-pje/>
- STJ, HC 1.059.475: <https://www.conjur.com.br/2026-abr-07/laudo-produzido-por-ia-generativa-nao-pode-embasar-denuncia-decide-stj/>
