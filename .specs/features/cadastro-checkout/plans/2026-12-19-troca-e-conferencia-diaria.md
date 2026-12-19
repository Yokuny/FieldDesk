# Troca de plano segura e conferência diária das cobranças

Data: 2026-12-19. Pedido do usuário: corrigir os dois pontos achados ao comparar a cobrança com as boas práticas de SaaS.

## Problemas

1. `POST /billing/pay` apaga a assinatura atual no Asaas antes de a nova ser paga. Quem desiste da fatura do upgrade fica sem renovação, sem perceber.
2. A conferência no Asaas (CHK-14) só libera acesso. Estorno ou chargeback cujo webhook se perde nunca tira o período, que no anual é de um ano.

## Desenho

**Troca de plano**

- A assinatura nova nasce em `Tenant.billing.pendingSubscriptionId`; a que vale continua em `subscriptionId`.
- Pagar de novo apaga só a pendente anterior, que nunca foi paga.
- Cobrança paga da assinatura pendente (webhook ou conferência): a anterior é apagada no Asaas e a pendente vira `subscriptionId`. Asaas fora do ar: continua pendente e a próxima conferência tenta de novo; o webhook responde 200.
- `subscriptionPlan` sai do banco e do código: o plano vem na cobrança (AD-351) e produção não tem assinatura anterior a isso (conferido em 2026-12-19, só leitura).

**Conferência**

- Uma leitura só, `applyCharges`: lista as cobranças do escritório no Asaas e acerta as datas com as pagas e com as estornadas. Usada pela tela de planos, pela sessão e pelo webhook de estorno.
- Estorno por data (acesso, Automação, Prospecção): só mexe quando a data gravada cai dentro do período que a cobrança estornada pagou; volta ao início desse período ou ao fim do que outra cobrança paga ainda cobre, o que for maior. Repetir não muda nada, e data dada por outra cobrança ou à mão fica.
- Frequência por escritório: 30 s com o acesso fechado ou cobrança criada há menos de 7 dias; 24 h nos demais.
- Quem pede: `GET /billing` (espera a resposta) e `GET /auth/session` (não espera). Sem cliente no Asaas, não há conferência.
- A lista passa de 10 para 100 cobranças (máximo do Asaas), porque uma assinatura não paga também gera cobranças.

## Alternativa descartada

Rotina no `apps/worker` (AD-267): pediria um pacote novo com o client e as regras da cobrança, e a chave do Asaas em mais um serviço da Railway. O acesso só importa para quem abre o sistema, e é aí que a conferência roda.

## Passos

1. Sandbox do Asaas: status do estorno total e parcial, e as datas que ficam na cobrança estornada.
2. Testes em `billing.router.e2e.test.ts`, depois `billing.service.ts`, `billing.repository.ts`, `tenant.model.ts`, `asaas-client.ts` e a sessão.
3. Conferir no sandbox a troca paga, a troca abandonada e o estorno sem webhook.
4. `pnpm run check`, registro (`feature.md`, `STATE.md`, roadmap) e envio.
