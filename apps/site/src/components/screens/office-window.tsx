import { t } from '@fielddesk/i18n';
import { Badge } from '@fielddesk/ui/components/badge';
import { FieldDeskMark } from '@fielddesk/ui/components/field-desk-mark';
import { cn } from '@fielddesk/ui/lib/utils';
import {
  BriefcaseBusinessIcon,
  CalendarClockIcon,
  CalendarDaysIcon,
  ChartColumnIcon,
  CheckIcon,
  FilePenLineIcon,
  HouseIcon,
  MapPinnedIcon,
  SearchIcon,
  TargetIcon,
  WalletIcon,
} from 'lucide-react';
import { AURORA, FINANCE, money, OFFICE_NAME, SERVICES } from './demo-office.js';
import { Phase, smallBadge } from './phase.js';

// The menu of the app, in its groups and order (apps/web workspace-navigation.tsx).
const MENU = [
  { label: t('overview'), items: [{ label: t('home'), icon: HouseIcon }] },
  {
    label: t('work'),
    items: [
      { label: t('expert_cases'), icon: BriefcaseBusinessIcon, active: true },
      { label: t('notifications'), icon: CalendarClockIcon },
      { label: t('agenda'), icon: CalendarDaysIcon },
      { label: t('logistics'), icon: MapPinnedIcon },
      { label: t('expert_reports'), icon: FilePenLineIcon },
      { label: t('prospecting'), icon: TargetIcon },
    ],
  },
  {
    label: t('management'),
    items: [
      { label: t('finance'), icon: WalletIcon },
      { label: t('dashboard'), icon: ChartColumnIcon },
    ],
  },
];

const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const DAYS = Array.from({ length: 14 }, (_, index) => index + 8);
const DUE_DAYS = new Set(SERVICES.map((service) => Number(service.deadline?.split(' ')[1])));

const DELIVERED = SERVICES.filter((service) => service.phase === 'delivered').length + 1;
const OPEN = SERVICES.length + 1 - DELIVERED;

const rowGrid = 'grid grid-cols-[3.75rem_1fr_9rem_4rem] items-center gap-3 px-5';

// Number over a ruler, as in the strip on top of the lists of the app.
function Indicator({ label, value, ...props }: { label: string; value: number } & React.ComponentProps<'span'>) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="label-small">{label}</span>
      <span {...props} className="text-[18px] leading-none font-semibold text-impact tabular-nums">
        {value}
      </span>
      <span className="flex h-1.5 justify-between">
        {Array.from({ length: 28 }, (_, tick) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: the marks of a ruler, never reordered.
            key={tick}
            className={cn('w-px', tick < value * 4 ? 'bg-foreground' : 'bg-border')}
          />
        ))}
      </span>
    </div>
  );
}

function ServiceRow({
  control,
  name,
  client,
  phase,
  deadline,
  ...props
}: {
  control: string;
  name: string;
  client: string;
  phase: React.ReactNode;
  deadline?: React.ReactNode;
} & React.ComponentProps<'div'>) {
  return (
    <div {...props} className={cn(rowGrid, 'h-[54px] border-b last:border-b-0')}>
      <span className="text-[11px] text-muted-foreground tabular-nums">{control}</span>
      <span className="min-w-0">
        <span className="block truncate text-[13px] font-medium text-impact">{name}</span>
        <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{client}</span>
      </span>
      <div>{phase}</div>
      <span className="text-[12px] text-muted-foreground tabular-nums">{deadline ?? '—'}</span>
    </div>
  );
}

const Panel = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-2 px-4 py-3.5 not-first:border-t">
    <p className="label-small">{title}</p>
    {children}
  </div>
);

// What the system creates alone comes with the amber ring, which fades when the scene goes on.
const born = 'rounded-sm ring-primary';

function DeadlineRow({ service, day, done }: { service: string; day: string; done?: boolean }) {
  return (
    <div data-el={done ? 'deadline' : undefined} className={cn('flex h-9 items-center gap-2.5', done && born)}>
      <span className="relative size-3.5 shrink-0 rounded-xs border border-foreground/40">
        {done && (
          <span data-el="deadline-check" className="absolute -inset-px grid place-items-center rounded-xs bg-impact">
            <CheckIcon className="size-2.5 text-background" strokeWidth={3} aria-hidden />
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="relative text-[12px] font-medium text-impact">
          {t('service_delivery')}
          {done && <span data-el="deadline-strike" className="absolute inset-x-0 top-1/2 h-px origin-left bg-impact" />}
        </span>
        <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{service}</span>
      </span>
      <span className="text-[11px] text-muted-foreground tabular-nums">{day}</span>
    </div>
  );
}

function FeeRow({
  client,
  cents,
  children,
  ...props
}: { client: string; cents: number } & React.ComponentProps<'div'>) {
  return (
    <div {...props} className={cn('flex h-9 items-center gap-3', props.className)}>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[12px] font-medium text-impact">{client}</span>
        <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{t('contracted_fees')}</span>
      </span>
      <span className="text-[12px] text-impact tabular-nums">{money(cents)}</span>
      <span className="grid w-16 justify-items-end *:[grid-area:1/1]">{children}</span>
    </div>
  );
}

const Total = ({ label, cents, name }: { label: string; cents: number; name: string }) => (
  <span className="flex flex-col gap-1">
    <span className="text-[11px] text-muted-foreground">{label}</span>
    <span data-el={name} className="text-[16px] font-semibold tracking-tight text-impact tabular-nums">
      {money(cents)}
    </span>
  </span>
);

const chip =
  'absolute inset-x-px bottom-px rounded-xs px-0.5 py-0.5 text-center text-[9px] leading-none font-medium tracking-tight';

// A line of what the system does alone: it leaves the first service (191 px from the top) and ends on the deadline
// (54 px) and on the fee (464 px) born with it.
const Line = ({ d }: { d: string }) => (
  <path
    data-el="line"
    d={d}
    fill="none"
    strokeWidth="1.5"
    pathLength={1}
    strokeDasharray={1}
    className="stroke-primary"
  />
);

// The window of the top (MKT-01): the services on the left and what they move on the right. The markup is the final
// frame, with the service delivered and paid; hero.astro tells the story that leads to it.
export function OfficeWindow() {
  return (
    <div className="grid h-[544px] grid-cols-[3.25rem_1fr_2.5rem_19.5rem] overflow-hidden rounded-xl border bg-sheet text-left leading-tight shadow-2xl shadow-foreground/15 xl:grid-cols-[11.5rem_1fr_2.5rem_20.5rem]">
      <nav className="flex flex-col gap-3.5 border-r bg-surface-raised px-2 py-3">
        <span className="flex h-7 items-center gap-2 px-1.5 text-[12px] font-semibold text-impact">
          <FieldDeskMark className="size-5 shrink-0" />
          <span className="hidden truncate xl:inline">{OFFICE_NAME}</span>
        </span>
        <span className="flex h-7 items-center gap-2 rounded-md border bg-sheet px-2 text-[11px] text-muted-foreground">
          <SearchIcon className="size-3.5 shrink-0" aria-hidden />
          <span className="hidden xl:inline">{t('go_to')}</span>
        </span>
        {MENU.map((group) => (
          <span key={group.label} className="flex flex-col gap-px">
            <span className="hidden px-2 pb-1 text-[10.5px] text-muted-foreground xl:block">{group.label}</span>
            {group.items.map(({ label, icon: Icon, active }) => (
              <span
                key={label}
                className={cn(
                  'flex h-7.5 items-center gap-2 rounded-md px-2 text-[12px] text-foreground',
                  active && 'bg-foreground/8 font-medium text-impact',
                )}
              >
                <Icon className={cn('size-3.5 shrink-0', active && 'text-highlight')} aria-hidden />
                <span className="hidden xl:inline">{label}</span>
              </span>
            ))}
          </span>
        ))}
      </nav>
      <div data-el="list" className="relative flex min-h-0 flex-col overflow-hidden">
        <div className="flex h-[52px] shrink-0 items-center justify-between px-5">
          <span className="text-[15px] font-semibold tracking-tight text-impact">{t('expert_cases')}</span>
          <span
            data-el="add"
            className="rounded-md bg-primary px-2.5 py-1.5 text-[11.5px] font-medium text-primary-foreground"
          >
            {t('add')}
          </span>
        </div>
        <div className="grid h-20 shrink-0 grid-cols-3 gap-8 border-y bg-surface-raised px-5 py-3.5">
          <Indicator data-el="open" label={t('open_expert_cases')} value={OPEN} />
          <Indicator label={t('deadlines_due_soon')} value={DUE_DAYS.size - 1} />
          <Indicator data-el="delivered" label={t('services_delivered')} value={DELIVERED} />
        </div>
        <div className={cn(rowGrid, 'label-small h-8 shrink-0 border-b')}>
          <span>{t('control')}</span>
          <span>{t('expert_case')}</span>
          <span>{t('service_phase')}</span>
          <span>{t('deadline')}</span>
        </div>
        <ServiceRow
          data-el="row"
          control={AURORA.control}
          name={AURORA.name}
          client={AURORA.client}
          deadline={
            <span className="grid *:[grid-area:1/1]">
              <span data-el="row-deadline" className="opacity-0">
                {AURORA.deadline}
              </span>
              <span data-el="row-no-deadline">—</span>
            </span>
          }
          phase={
            <span className="grid *:[grid-area:1/1]">
              <Phase data-el="phase-contracted" phase="contracted" className="opacity-0" />
              <Phase data-el="phase-delivered" phase="delivered" />
            </span>
          }
        />
        <div data-el="rows">
          {SERVICES.map((service) => (
            <ServiceRow key={service.control} {...service} phase={<Phase phase={service.phase} />} />
          ))}
        </div>
      </div>
      <svg className="relative h-full w-full overflow-visible border-x bg-surface-raised" aria-hidden>
        <Line d="M0 191h14a6 6 0 0 0 6-6V60a6 6 0 0 1 6-6h14" />
        <Line d="M0 191h14a6 6 0 0 1 6 6v261a6 6 0 0 0 6 6h14" />
        <path
          data-el="nodes"
          d="M0 191h0M40 54h0M40 464h0"
          strokeWidth="6"
          strokeLinecap="round"
          className="stroke-primary"
        />
      </svg>
      <div>
        <Panel title={t('deadlines')}>
          <DeadlineRow done service={AURORA.client} day={AURORA.deadline} />
          <div data-el="deadlines" className="flex flex-col gap-2">
            <DeadlineRow service="Galpão Vila Nova" day="qua, 11" />
            <DeadlineRow service="Condomínio Aroeira" day="seg, 16" />
          </div>
        </Panel>
        <Panel title={t('agenda')}>
          <div className="grid grid-cols-7 gap-px overflow-hidden rounded-sm border bg-border text-[10px] text-muted-foreground tabular-nums">
            {WEEKDAYS.map((weekday, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: the letters of the week repeat and never change order.
              <span key={index} className="bg-surface-raised py-1 text-center">
                {weekday}
              </span>
            ))}
            {DAYS.map((day) => (
              <span key={day} data-day={day} className="relative h-[55px] bg-sheet p-1">
                {day}
                {DUE_DAYS.has(day) && (
                  <span className="absolute bottom-1.5 left-1.5 size-1.5 rounded-full bg-tone-warning" />
                )}
                {day === 12 && (
                  <span data-el="agenda-inspection" className={cn(chip, 'tone-info')}>
                    {t('inspection')}
                  </span>
                )}
                {day === 20 && (
                  <span data-el="agenda-deadline" className={cn(chip, 'tone-warning')}>
                    {t('deadline')}
                  </span>
                )}
              </span>
            ))}
          </div>
        </Panel>
        <Panel title={t('finance')}>
          <div className="grid grid-cols-2 gap-3 pb-1">
            <Total name="received" label={t('received')} cents={FINANCE.receivedCents + AURORA.feeCents} />
            <Total name="receivable" label={t('receivable')} cents={FINANCE.receivableCents} />
          </div>
          <FeeRow data-el="fee" client={AURORA.client} cents={AURORA.feeCents} className={born}>
            <Badge data-el="fee-expected" variant="info" className={cn(smallBadge, 'opacity-0')}>
              {t('expected')}
            </Badge>
            <Badge data-el="fee-settled" variant="success" className={smallBadge}>
              {t('settled')}
            </Badge>
          </FeeRow>
          <FeeRow client="Galpão Vila Nova" cents={620000}>
            <Badge variant="info" className={smallBadge}>
              {t('expected')}
            </Badge>
          </FeeRow>
        </Panel>
      </div>
    </div>
  );
}
