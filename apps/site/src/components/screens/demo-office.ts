// The invented office of every screen of the home page (AD-386): names, values and days of the week with no month or
// year, so nothing here ages. The words of the app (phase, "Prazos", "Agenda") are not here: they come from t().
export const OFFICE_NAME = 'Horizonte Engenharia';

export type DemoService = {
  // Number the office gives to the service (`Controle` in the app).
  control: string;
  name: string;
  client: string;
  // Key of the phase in the dictionary, the same one the app shows (apps/web/src/components/case-labels.ts).
  phase: 'contracted' | 'in_progress' | 'delivered' | 'report_in_progress' | 'report_delivered';
  deadline?: string;
};

// The service of the story of the top: registered, inspected, reported and paid.
export const AURORA = {
  control: '048',
  name: 'Vistoria cautelar',
  client: 'Edifício Aurora',
  inspection: 'qui, 12',
  deadline: 'sex, 20',
  feeCents: 480000,
  object: 'Registro do estado do edifício antes do início da obra no terreno vizinho.',
  finding: 'Trinca vertical na parede leste do térreo, com 0,8 mm de abertura e 1,42 m de extensão.',
  caption: 'Figura 1. Parede leste, térreo.',
  attendee: 'Helena Prado, síndica',
  conclusion: 'A trinca é anterior à obra. Recomenda-se nova leitura a cada 30 dias, com selo de gesso.',
};

export const SERVICES: DemoService[] = [
  {
    control: '047',
    name: 'Avaliação de imóvel',
    client: 'Galpão Vila Nova',
    phase: 'in_progress',
    deadline: 'qua, 11',
  },
  { control: '046', name: 'Inspeção predial', client: 'Condomínio Aroeira', phase: 'contracted', deadline: 'seg, 16' },
  { control: '045', name: 'Laudo de insalubridade', client: 'Metalúrgica Serrana', phase: 'delivered' },
  {
    control: '044',
    name: 'Perícia judicial',
    client: 'Residencial Jatobá',
    phase: 'report_in_progress',
    deadline: 'ter, 17',
  },
  {
    control: '043',
    name: 'Consultoria de acessibilidade',
    client: 'Colégio Sabiá',
    phase: 'in_progress',
    deadline: 'qua, 18',
  },
  {
    control: '042',
    name: 'Assistência técnica',
    client: 'Construtora Pinhal',
    phase: 'contracted',
    deadline: 'qui, 19',
  },
];

const delivered = SERVICES.filter((service) => service.phase === 'delivered').length;
// The office with the service of the story delivered.
export const COUNTS = {
  open: SERVICES.length - delivered,
  due: SERVICES.filter((service) => service.deadline).length,
  delivered: delivered + 1,
};

// Already received, and still to receive without the fee of the story.
export const FINANCE = { receivedCents: 1230000, receivableCents: 955000 };

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const money = (cents: number): string => currency.format(cents / 100);
