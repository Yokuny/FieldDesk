import { t } from '@fielddesk/i18n';
import { Badge } from '@fielddesk/ui/components/badge';
import { cn } from '@fielddesk/ui/lib/utils';
import { CheckIcon, LandmarkIcon } from 'lucide-react';
import {
  AGENDA_MONTH,
  AURORA,
  MOVEMENT,
  money,
  PROSPECTING_AREA,
  PROSPECTS,
  ROUTE_DAY,
  TRAVEL,
} from '../screens/demo-office.js';
import { Signature } from '../screens/inspection-phone.js';
import { smallBadge } from '../screens/phase.js';
import { Photo, type PhotoKind } from '../screens/photo.js';

// The small screen on top of each feature card, with one action happening. As in every scene, the markup is the final
// frame and the `play-*` classes of site.css bring each piece from where it was.

const Screen = ({ title, children }: { title?: string; children: React.ReactNode }) => (
  <div className="flex h-full flex-col gap-3 rounded-t-lg border border-b-0 bg-sheet px-4 pt-3.5 text-[12px] leading-tight shadow-lg shadow-foreground/8">
    {title && <p className="label-small">{title}</p>}
    {children}
  </div>
);

const Two = ({ name, detail }: { name: string; detail: string }) => (
  <span className="min-w-0 flex-1">
    <span className="block truncate font-medium text-impact">{name}</span>
    <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">{detail}</span>
  </span>
);

const row = 'flex h-12 items-center gap-3 border-b last:border-b-0';

export const ProspectingScene = () => (
  <Screen title={PROSPECTING_AREA}>
    <div>
      {PROSPECTS.map(({ name, court, distance }, index) => (
        <div key={court} className={row}>
          <Two name={name} detail={court} />
          <span className="grid justify-items-end *:[grid-area:1/1]">
            <span
              className={cn(
                'self-center text-[11px] text-muted-foreground',
                index === 0 && 'play-leave opacity-0 [--at:1s]',
              )}
            >
              {distance}
            </span>
            {index === 0 && (
              <Badge variant="success" className={cn(smallBadge, 'play-appear [--at:1.2s]')}>
                {t('contracted')}
              </Badge>
            )}
          </span>
        </div>
      ))}
    </div>
  </Screen>
);

const PHASES = [t('contracted'), t('in_progress'), t('delivered'), t('fees_received')];

export const ServicesScene = () => (
  <Screen>
    <div className="flex border-b pb-3">
      <Two name={AURORA.name} detail={AURORA.client} />
      <span className="text-[11px] text-muted-foreground tabular-nums">{AURORA.control}</span>
    </div>
    <div className="relative flex flex-col gap-5 pt-1.5">
      <span className="absolute top-3.5 left-[6.5px] h-[102px] w-px bg-border" />
      <span className="play-grow-y absolute top-3.5 left-[6.5px] h-[68px] w-px origin-top bg-impact [--at:0.4s] [--time:1.4s]" />
      {PHASES.map((phase, index) => (
        <span key={phase} className={cn('relative flex items-center gap-3', index === 3 && 'text-muted-foreground')}>
          <span className="relative grid size-3.5 place-items-center rounded-full border bg-sheet">
            {index < 3 && (
              <span
                style={{ '--at': `${0.3 + index * 0.65}s` } as React.CSSProperties}
                className="play-appear absolute -inset-px grid place-items-center rounded-full bg-impact"
              >
                <CheckIcon className="size-2.5 text-background" strokeWidth={3} aria-hidden />
              </span>
            )}
          </span>
          {phase}
        </span>
      ))}
    </div>
  </Screen>
);

export const DeadlinesScene = () => (
  <Screen title={t('week')}>
    <div>
      <div className={cn(row, 'play-slide relative z-10 bg-sheet [--at:0.8s] [--from:0_96px] [--time:0.8s]')}>
        <Two name={t('service_delivery')} detail="Galpão Vila Nova" />
        <Badge variant="warning" className={cn(smallBadge, 'play-appear [--at:0.4s]')}>
          {t('today')}
        </Badge>
      </div>
      {[
        ['Condomínio Aroeira', 'seg, 16'],
        ['Residencial Jatobá', 'ter, 17'],
        ['Colégio Sabiá', 'qua, 18'],
      ].map(([client = '', day], index) => (
        <div key={client} className={cn(row, index < 2 && 'play-slide [--at:0.8s] [--from:0_-48px] [--time:0.8s]')}>
          <Two name={t('service_delivery')} detail={client} />
          <span className="text-[11px] text-muted-foreground tabular-nums">{day}</span>
        </div>
      ))}
    </div>
  </Screen>
);

const WEEK = ['seg 9', 'ter 10', 'qua 11', 'qui 12'];

export const AgendaScene = () => (
  <Screen title={AGENDA_MONTH}>
    <div className="relative -mx-4 grid flex-1 grid-cols-4 border-t">
      {WEEK.map((day) => (
        <span key={day} className="border-r pt-1.5 text-center text-[10px] text-muted-foreground last:border-r-0">
          {day}
        </span>
      ))}
      {[70, 110, 150].map((top) => (
        <span key={top} style={{ top }} className="absolute inset-x-0 h-px bg-border" />
      ))}
      <span className="absolute top-[74px] left-0 w-1/4 p-1">
        <span className="block rounded-sm tone-warning px-1.5 py-1.5 text-[10px] font-medium">{t('deadline')}</span>
      </span>
      <span className="play-slide absolute top-9 left-3/4 w-1/4 p-1 [--at:0.7s] [--from:-200%_40px] [--time:0.9s]">
        <span className="block rounded-sm tone-info px-1.5 py-1.5 text-[10px] font-medium">
          {t('inspection')}
          <span className="block font-normal">9:00</span>
        </span>
      </span>
    </div>
  </Screen>
);

const PHOTOS: PhotoKind[] = ['crack', 'moisture', 'rebar'];

export const InspectionsScene = () => (
  <Screen title={t('photos')}>
    <div className="grid grid-cols-3 gap-1.5">
      {PHOTOS.map((kind, index) => (
        <div
          key={kind}
          style={{ '--at': `${0.2 + index * 0.25}s` } as React.CSSProperties}
          className="play-appear overflow-hidden rounded-sm"
        >
          <Photo kind={kind} className="h-[68px]" />
        </div>
      ))}
    </div>
    <div className="mt-1">
      <p className="text-[11px] text-muted-foreground">{t('signature')}</p>
      <Signature className="mt-1 h-12 w-36" stroke="play-draw [--at:1.2s] [--time:1.3s]" />
      <p className="border-t pt-2 text-[11px] text-muted-foreground">{AURORA.attendee}</p>
    </div>
  </Screen>
);

export const RoutesScene = () => (
  <Screen title={ROUTE_DAY}>
    <div className="relative -mx-4 flex-1 border-t bg-surface-raised">
      <svg
        viewBox="0 0 290 130"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
        className="absolute inset-0 size-full"
      >
        <path
          d="M0 28h290M0 62h290M0 98h290M38 0v130M86 0v130M134 0v130M190 0v130M244 0v130M0 120L120 0M170 130L290 18"
          fill="none"
          className="stroke-border"
        />
        <path
          d="M38 98V62H134V28H190V62H244"
          fill="none"
          strokeWidth="2.5"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          className="play-draw stroke-primary [--at:0.4s] [--time:1.8s]"
        />
        {[
          [38, 98],
          [134, 46],
          [244, 62],
        ].map(([x, y], index) => (
          <g key={x} style={{ '--at': `${0.3 + index * 0.85}s` } as React.CSSProperties} className="play-appear">
            <circle cx={x} cy={y} r="9" className="fill-impact" />
            <text x={x} y={y} dy="3.5" textAnchor="middle" className="fill-background text-[10px] font-semibold">
              {index + 1}
            </text>
          </g>
        ))}
      </svg>
    </div>
    <div className="-mx-4 -mt-3 grid grid-cols-3 border-t">
      {TRAVEL.map(({ label, value }, index) => (
        <span
          key={label}
          style={{ '--at': `${1.8 + index * 0.2}s` } as React.CSSProperties}
          className="play-appear px-4 py-2.5 not-first:border-l"
        >
          <span className="block text-[10px] text-muted-foreground">{label}</span>
          <span className="mt-0.5 block font-semibold text-impact tabular-nums">{value}</span>
        </span>
      ))}
    </div>
  </Screen>
);

// Each section has the number from before under the number from after: the new one enters and the others move on.
const SECTIONS = [
  { title: t('object'), now: 1 },
  { title: t('methodology'), now: 2, added: true },
  { title: t('inspection'), now: 3, before: 2 },
  { title: t('conclusion'), now: 4, before: 3 },
];

export const ReportsScene = () => (
  <Screen title={t('sections')}>
    <div>
      {SECTIONS.map(({ title, now, before, added }) => (
        <div
          key={title}
          className={cn(
            row,
            'h-10 font-medium text-impact',
            added && 'play-appear [--at:1.1s]',
            before && 'play-slide [--at:0.7s] [--from:0_-40px]',
          )}
        >
          <span className="grid w-3 tabular-nums *:[grid-area:1/1]">
            <span className={cn(before && 'play-appear [--at:1s]')}>{now}</span>
            {before && <span className="play-leave opacity-0 [--at:0.9s]">{before}</span>}
          </span>
          {title}
        </div>
      ))}
    </div>
  </Screen>
);

export const FinanceScene = () => (
  <Screen>
    <div>
      <p className="text-[11px] text-muted-foreground">{t('received')}</p>
      <p className="mt-1 text-[20px] font-semibold tracking-tight text-impact tabular-nums">{money(480000)}</p>
      <span className="mt-2.5 block h-1 overflow-hidden rounded-full bg-border">
        <span className="play-grow-x block h-full w-2/3 origin-left bg-impact [--at:0.9s] [--time:0.9s]" />
      </span>
    </div>
    <div>
      {[1, 2, 3].map((number) => (
        <div key={number} className={cn(row, 'h-10')}>
          <span className="flex-1 text-impact">{`${t('installment')} ${number}/3`}</span>
          <span className="text-muted-foreground tabular-nums">{money(240000)}</span>
          <span className="grid w-16 justify-items-end *:[grid-area:1/1]">
            {number > 1 && (
              <Badge variant="info" className={cn(smallBadge, number === 2 && 'play-leave opacity-0 [--at:0.7s]')}>
                {t('expected')}
              </Badge>
            )}
            {number < 3 && (
              <Badge variant="success" className={cn(smallBadge, number === 2 && 'play-appear [--at:0.8s]')}>
                {t('settled')}
              </Badge>
            )}
          </span>
        </div>
      ))}
    </div>
  </Screen>
);

// Height of each month in percent: the six months before and the last six.
const MONTHS = [
  [38, 52],
  [46, 60],
  [30, 48],
  [52, 70],
  [44, 66],
  [58, 92],
];

export const DashboardScene = () => (
  <Screen title={t('last_6_months')}>
    <p className="text-[20px] font-semibold tracking-tight text-impact tabular-nums">{money(6840000)}</p>
    <div className="flex flex-1 items-end gap-3 pt-1">
      {MONTHS.map(([before, last], index) => (
        <span
          key={last}
          style={{ '--at': `${0.3 + index * 0.1}s` } as React.CSSProperties}
          className="flex h-full flex-1 items-end gap-0.5"
        >
          <span style={{ height: `${before}%` }} className="play-grow-y flex-1 origin-bottom bg-foreground/20" />
          <span style={{ height: `${last}%` }} className="play-grow-y flex-1 origin-bottom bg-impact" />
        </span>
      ))}
    </div>
  </Screen>
);

export const TeamScene = () => (
  <Screen title={t('permissions')}>
    <div className="flex border-b pb-3">
      <Two name="Caio Martins" detail={t('operator')} />
    </div>
    <div>
      {[t('expert_cases'), t('agenda'), t('finance')].map((module, index) => (
        <div key={module} className={cn(row, 'h-11')}>
          <span className={cn('flex-1', index === 2 ? 'text-muted-foreground' : 'text-impact')}>{module}</span>
          <span className={cn('relative h-4.5 w-8 rounded-full', index === 2 ? 'bg-foreground/20' : 'bg-impact')}>
            {index === 2 && (
              <span className="play-leave absolute inset-0 rounded-full bg-impact opacity-0 [--at:0.9s] [--time:0.3s]" />
            )}
            <span
              className={cn(
                'absolute top-0.5 size-3.5 rounded-full bg-sheet',
                index === 2 ? 'play-slide left-0.5 [--at:0.9s] [--from:14px_0] [--time:0.3s]' : 'right-0.5',
              )}
            />
          </span>
        </div>
      ))}
    </div>
  </Screen>
);

export const CourtScene = () => (
  <Screen title={t('movements')}>
    <div className="play-appear flex items-center gap-3 rounded-md border bg-surface-raised p-3 [--at:0.8s]">
      <LandmarkIcon className="size-4 shrink-0 text-highlight" aria-hidden />
      <Two name={t('new_movement')} detail={MOVEMENT.latest} />
      <span className="text-[11px] text-muted-foreground">{t('today')}</span>
    </div>
    <div>
      {MOVEMENT.previous.map(({ text, day }) => (
        <div key={text} className={cn(row, 'play-slide h-10 [--at:0.6s] [--from:0_-58px]')}>
          <span className="flex-1 truncate text-impact">{text}</span>
          <span className="text-[11px] text-muted-foreground tabular-nums">{day}</span>
        </div>
      ))}
    </div>
  </Screen>
);
