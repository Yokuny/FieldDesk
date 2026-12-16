# UI compartilhada

Base shadcn/Base UI e identidade visual do `apps/web` e do `apps/site` (AD-379): os componentes, o tema
(`theme.css`, com os sete temas e as fontes Geist em `src/fonts/`), a marca (`FieldDeskMark`, `FieldDeskBanner`) e
a lista de perguntas (`FaqList`). O pacote não importa roteador, sessão, API ou componentes das aplicações.

```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@fielddesk/ui/components/card';
import { Button } from '@fielddesk/ui/components/button';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@fielddesk/ui/components/chart';
```

A aplicação importa `@fielddesk/ui/theme.css` e inclui `@source "../../../packages/ui/src"` no CSS de entrada para o
Tailwind gerar as classes do pacote. Os exports por componente evitam carregar bibliotecas não utilizadas. React e
React DOM são peer dependencies.

`components.json` aponta o shadcn para esta base. Composições e personalizações exclusivas ficam
próximas dos usos, no web: `components/page-card.tsx` (breadcrumb, menu e títulos de rota),
`panel.tsx`, `data-table.tsx`, `record.tsx`, `form-fields.tsx`, `money-input.tsx`,
`date-picker.tsx` e `finance-flow-chart.tsx`.

`chart.tsx` segue o molde do shadcn sobre recharts 3 (AD-104): cores por `config` com tokens do tema.

Ao adicionar um componente, compartilhe a primitiva. Mantenha regras de negócio, status do domínio e
integrações de navegação na aplicação consumidora.
