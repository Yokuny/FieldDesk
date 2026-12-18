import { t } from '@fielddesk/i18n';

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
  stamp: 'Rua das Acácias, 210 · qui, 12 · 9:14',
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

// Names of services, to show who the system is for.
export const SERVICE_TYPES = [
  'Vistoria cautelar',
  'Avaliação de imóvel',
  'Inspeção predial',
  'Perícia judicial',
  'Insalubridade',
  'Assistência técnica',
  'Consultoria',
];

// One service in places that do not talk to each other: three dates, three files and a fee nobody marked.
export const SCATTERED = {
  dates: [
    { place: 'Agenda', text: 'Entrega Aurora', day: '20' },
    { place: 'E-mail', text: 'Podemos fechar para segunda?', day: '23' },
    { place: 'Caderno', text: 'Aurora: laudo até quinta', day: '19' },
  ],
  files: [
    { file: 'IMG_4821.jpg' },
    { file: 'anotações (2).txt', text: 'trinca na parede leste\nabertura 0,8? medir de novo\nfalar com a síndica' },
    {
      file: 'laudo_v3.docx',
      text: 'LAUDO TÉCNICO\nCliente: [preencher]\nVistoria em: [data]\nFotos: [colar aqui]',
    },
  ],
  columns: ['Cliente', 'Valor', 'Entregue', 'Recebido'],
  sheet: [
    ['Aurora', '4.800,00', 'sim', ''],
    ['Vila Nova', '6.200,00', 'sim', ''],
    ['Aroeira', '3.350,00', 'não', ''],
  ],
};

// The service of the scene in the middle of the page and the files that were away from it.
export const AROEIRA = {
  control: '046',
  name: 'Inspeção predial',
  client: 'Condomínio Aroeira',
  phase: 'contracted',
  deadline: 'seg, 16',
  feeCents: 335000,
  files: {
    photos: [
      { kind: 'crack', file: 'IMG_4821.jpg' },
      { kind: 'moisture', file: 'IMG_4822.jpg' },
      { kind: 'rebar', file: 'IMG_4830.jpg' },
    ],
    audios: ['0:42', '1:15'],
    documents: [
      { file: 'contrato.pdf', size: '1,2 MB' },
      { file: 'planta.pdf', size: '3,8 MB' },
    ],
  },
} as const;

export const PROSPECTING_AREA = 'Raio de 40 km';
export const PROSPECTS = [
  { name: 'Avaliação de imóvel', court: '2ª Vara Cível', distance: '12 km' },
  { name: 'Vícios de construção', court: '5ª Vara Cível', distance: '18 km' },
  { name: 'Insalubridade', court: '1ª Vara do Trabalho', distance: '27 km' },
  { name: 'Avaliação de máquinas', court: '3ª Vara Cível', distance: '34 km' },
];

export const MOVEMENT = {
  latest: 'Laudo homologado',
  previous: [
    { text: 'Juntada de petição', day: 'seg, 9' },
    { text: 'Intimação das partes', day: 'qua, 4' },
    { text: 'Vista ao Ministério Público', day: 'seg, 2' },
  ],
};

// What is done at the end of the day, for each way of working.
export const WAYS = {
  alone: [
    { text: 'Prazo da entrega criado', detail: 'sex, 20' },
    { text: 'Vistoria na agenda', detail: 'qui, 12' },
    { text: 'Laudo em PDF', detail: '14 páginas' },
    { text: 'Honorário recebido', detail: 'R$ 4.800,00' },
  ],
  office: [
    { text: 'Marina agendou a vistoria', detail: '9:12' },
    { text: 'Caio anexou as fotos', detail: '10:40' },
    { text: 'Marina concluiu o laudo', detail: '16:05' },
    { text: 'Caio lançou a despesa', detail: '16:20' },
  ],
  field: [
    { text: 'Primeira parada feita', detail: '9:50' },
    { text: '12 fotos guardadas', detail: '9:52' },
    { text: 'Termo assinado', detail: '9:58' },
    { text: 'Tudo enviado', detail: '10:31' },
  ],
  court: [
    { text: 'Cadastro preenchido', detail: 'pelo PDF' },
    { text: 'Prazo do laudo criado', detail: '30 dias' },
    { text: 'Movimentação nova', detail: 'hoje' },
    { text: 'Honorário fixado', detail: 'R$ 3.200,00' },
  ],
};

// Files of a court case and the audio of an inspection, for what is still to come (AD-388).
export const COURT_FILE = {
  name: 'Autos · 412 páginas',
  transcript: [
    'Trinca vertical na parede leste do térreo.',
    'Abertura de 0,8 mm, medida com fissurômetro.',
    'Sem sinal de umidade no entorno.',
  ],
  summary: [
    { text: 'Pedido: reparo de vícios de construção', page: 'p. 3' },
    { text: 'Defesa: falta de manutenção do prédio', page: 'p. 87' },
    { text: 'Nomeação e prazo de 30 dias', page: 'p. 203' },
    { text: 'Doze quesitos a responder', page: 'p. 218' },
  ],
};

// The day in the field and what its way cost.
export const DAY_STOPS = [
  { time: '9:00', place: 'Edifício Aurora' },
  { time: '11:15', place: 'Condomínio Aroeira' },
  { time: '14:30', place: 'Residencial Jatobá' },
  { time: '16:00', place: 'Colégio Sabiá' },
];

// Where the month and the day of the scenes of the agenda and of the route are.
export const AGENDA_MONTH = 'Março';
export const ROUTE_DAY = 'qui, 12 de março';
export const TRAVEL = [
  { label: t('distance'), value: '46 km' },
  { label: t('fuel'), value: 'R$ 31,70' },
  { label: t('tolls_on_route'), value: 'R$ 9,40' },
];

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const money = (cents: number): string => currency.format(cents / 100);
