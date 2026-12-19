import {
  APP_URL,
  AUTOMATION_PLANS,
  BILLING_PLAN_CENTS,
  type BillingPlan,
  PROSPECTING_PLANS,
} from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { Badge } from '@fielddesk/ui/components/badge';
import { buttonVariants } from '@fielddesk/ui/components/button';
import { Popover, PopoverContent, PopoverDescription, PopoverTrigger } from '@fielddesk/ui/components/popover';
import { Switch } from '@fielddesk/ui/components/switch';
import { cn } from '@fielddesk/ui/lib/utils';
import { CheckIcon, InfoIcon, MinusIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { FEATURES } from './features.js';
import { largeButton } from './start-button.js';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const money = (cents: number) => currency.format(cents / 100);

type Period = 'monthly' | 'yearly';
type Plan = Record<Period, { id: BillingPlan; name: string }> & { description: string; recommended?: boolean };

// The plans of the plans screen of the app, priced from the contract (BILLING_PLAN_CENTS), so a price change reaches
// both in the same push. The recommended one is the same there. Each plan has everything of the one before it.
const PLANS: Plan[] = [
  {
    monthly: { id: 'monthly', name: t('billing_monthly') },
    yearly: { id: 'yearly', name: t('billing_yearly') },
    description: t('billing_monthly_tagline'),
    recommended: true,
  },
  {
    monthly: { id: 'automation_monthly', name: t('billing_automation_monthly') },
    yearly: { id: 'automation_yearly', name: t('billing_automation_yearly') },
    description: t('to_follow_cases_in_court'),
  },
  {
    monthly: { id: 'complete_monthly', name: t('billing_complete_monthly') },
    yearly: { id: 'complete_yearly', name: t('billing_complete_yearly') },
    description: t('to_find_new_services_in_court'),
  },
];
const discount = Math.round((1 - BILLING_PLAN_CENTS.yearly / (BILLING_PLAN_CENTS.monthly * 12)) * 100);

// `plans`: the plans that have it; without it, every plan does.
type Row = { label: string; help: string; plans?: readonly BillingPlan[] };

const GROUPS: { title: string; rows: Row[] }[] = [
  {
    title: t('billing_group_routine'),
    rows: [
      { label: t('billing_team_unlimited'), help: t('billing_benefit_team') },
      ...FEATURES.filter(({ module }) => !module).map(({ title, text }) => ({ label: title, help: text })),
    ],
  },
  {
    title: t('in_court'),
    rows: [
      { label: t('automation_offer_title'), help: t('billing_benefit_court_tracking'), plans: AUTOMATION_PLANS },
      { label: t('court_suggestions'), help: t('billing_benefit_court_suggestions'), plans: AUTOMATION_PLANS },
      { label: t('prospecting'), help: t('billing_benefit_prospecting_region'), plans: PROSPECTING_PLANS },
      { label: t('nomination_notice'), help: t('billing_benefit_prospecting_nomination'), plans: PROSPECTING_PLANS },
    ],
  },
];
const has = (plan: Plan | undefined, row: Row) => Boolean(plan && (!row.plans || row.plans.includes(plan.monthly.id)));

type PeriodSwitchProps = { period: Period; onChange: (period: Period) => void; className?: string };

function PeriodSwitch({ period, onChange, className }: PeriodSwitchProps) {
  const yearly = useId();

  return (
    <div className={cn('flex flex-col gap-1 font-normal', className)}>
      <div className="flex h-11 items-center gap-3 text-base font-medium text-impact">
        {t('billing_monthly')}
        {/* biome-ignore lint/a11y/noLabelWithoutControl: the Switch inside is the control */}
        <label className="flex h-full cursor-pointer items-center gap-3">
          <Switch
            aria-labelledby={yearly}
            checked={period === 'yearly'}
            onCheckedChange={(checked) => onChange(checked ? 'yearly' : 'monthly')}
          />
          <span id={yearly}>{t('billing_yearly')}</span>
        </label>
      </div>
      <p className="text-[13px] text-muted-foreground">{`${discount}% ${t('billing_discount')} ${t('on_yearly_plan')}`}</p>
    </div>
  );
}

// The head of the column in the table and of the card on smaller screens. `as`: a table header cannot hold a heading.
function PlanName({ plan, period, as: Name }: { plan: Plan; period: Period; as: 'h3' | 'p' }) {
  return (
    <div className="flex flex-col gap-2 text-center">
      {plan.recommended && (
        <Badge variant="outline" className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-sheet">
          {t('recommended')}
        </Badge>
      )}
      <Name className="text-xl leading-7 font-semibold tracking-tight text-impact lg:text-lg xl:text-xl">
        {plan[period].name}
      </Name>
      <p className="text-sm font-normal text-balance text-muted-foreground">{plan.description}</p>
    </div>
  );
}

function PlanPrice({ plan, period }: { plan: Plan; period: Period }) {
  const cents = BILLING_PLAN_CENTS[plan[period].id];
  return (
    <div className="flex flex-col text-center">
      <p className="text-4xl font-semibold tracking-tight text-impact tabular-nums lg:text-3xl xl:text-4xl">
        {money(period === 'yearly' ? Math.round(cents / 12) : cents)}
      </p>
      <p className="text-sm leading-6 text-muted-foreground">{`/${t('month').toLowerCase()}`}</p>
      {/* Room for the two lines of the yearly charge, so the table stays still when the period changes. */}
      <p className="text-[13px] text-balance text-muted-foreground tabular-nums lg:min-h-10">
        {period === 'yearly' ? `${money(cents)} ${t('billing_yearly_charge')}` : t('billing_monthly_charge')}
      </p>
      <a
        href={`${APP_URL}/auth`}
        className={cn(
          buttonVariants({ variant: plan.recommended ? 'default' : 'outline' }),
          largeButton,
          'mt-6 w-full lg:mt-4',
        )}
      >
        {t('get_started')}
      </a>
    </div>
  );
}

// Opens with the mouse, the finger and the keyboard: a tooltip would stay closed on the phone.
function RowHelp({ label, help }: Row) {
  return (
    <Popover>
      <PopoverTrigger
        openOnHover
        delay={80}
        aria-label={`${t('details')}: ${label}`}
        className="-mr-2.5 grid size-9 shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <InfoIcon className="size-4" aria-hidden />
      </PopoverTrigger>
      <PopoverContent side="top" className="w-64 p-3">
        <PopoverDescription className="text-[13px] leading-snug text-popover-foreground">{help}</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}

// Comparison in the shadcnblocks model chosen by the user (AD-400): a table on the computer and, on smaller screens, one
// card for each plan, where the second and the third list only what they add.
export function Plans() {
  const [period, setPeriod] = useState<Period>('monthly');

  return (
    <div className="flex flex-col gap-10">
      <div className="mx-auto flex w-full max-w-md flex-col gap-8 lg:hidden">
        <PeriodSwitch period={period} onChange={setPeriod} className="items-center" />
        {PLANS.map((plan, index) => {
          const previous = PLANS[index - 1];
          return (
            <div key={plan.description} className="relative flex flex-col gap-8 rounded-xl border bg-sheet p-6 sm:p-8">
              <PlanName plan={plan} period={period} as="h3" />
              <PlanPrice plan={plan} period={period} />
              <div className="flex flex-col gap-1 text-[15px]">
                {previous && (
                  <p className="pb-2 font-medium text-impact">
                    {`${t('billing_everything_in')} ${previous[period].name}, ${t('billing_and_more')}:`}
                  </p>
                )}
                <ul>
                  {GROUPS.flatMap(({ rows }) => rows)
                    .filter((row) => has(plan, row) && !has(previous, row))
                    .map((row) => (
                      <li key={row.label} className="flex items-center gap-3">
                        <CheckIcon className="size-5 shrink-0 text-impact" aria-hidden />
                        <span className="flex-1">{row.label}</span>
                        <RowHelp {...row} />
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* The space between the columns also goes outside the first and the last: the margin takes it back. */}
      <table className="-mx-5 hidden w-[calc(100%+2.5rem)] table-fixed border-separate border-spacing-x-5 border-spacing-y-0 text-left lg:table">
        <thead>
          <tr>
            <td />
            {PLANS.map((plan) => (
              <th key={plan.description} scope="col" className="relative border-x px-4 pt-8 align-top xl:px-8">
                <PlanName plan={plan} period={period} as="p" />
              </th>
            ))}
          </tr>
          <tr>
            <td className="pt-10 align-top">
              <p className="text-sm text-muted-foreground">{t('billing_charge')}</p>
              <PeriodSwitch period={period} onChange={setPeriod} />
            </td>
            {PLANS.map((plan) => (
              <td key={plan.description} className="border-x px-4 pt-10 align-top xl:px-8">
                <PlanPrice plan={plan} period={period} />
              </td>
            ))}
          </tr>
        </thead>
        {GROUPS.map(({ title, rows }) => (
          <tbody key={title}>
            <tr>
              <th scope="rowgroup" className="pt-12 pb-3 text-[15px] font-semibold text-impact">
                {title}
              </th>
              {PLANS.map((plan) => (
                <td key={plan.description} className="border-x" />
              ))}
            </tr>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="py-1.5 text-[15px] font-normal">
                  <div className="flex items-center justify-between gap-2">
                    {row.label}
                    <RowHelp {...row} />
                  </div>
                </th>
                {PLANS.map((plan) => (
                  <td key={plan.description} className="border-x">
                    {has(plan, row) ? (
                      <CheckIcon className="mx-auto size-5 text-impact" role="img" aria-label={t('yes')} />
                    ) : (
                      <MinusIcon className="mx-auto size-5 text-muted-foreground" role="img" aria-label={t('no')} />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>

      <p className="text-center text-[15px] text-balance text-muted-foreground">
        {`${t('billing_trial')}: ${money(BILLING_PLAN_CENTS.trial)} ${t('billing_trial_period').toLowerCase()}. ${t('billing_trial_charge')}.`}
      </p>
    </div>
  );
}
