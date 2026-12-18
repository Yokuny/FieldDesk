import { APP_URL, BILLING_PLAN_CENTS } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { Badge } from '@fielddesk/ui/components/badge';
import { buttonVariants } from '@fielddesk/ui/components/button';
import { ToggleGroup, ToggleGroupItem } from '@fielddesk/ui/components/toggle-group';
import { cn } from '@fielddesk/ui/lib/utils';
import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import { largeButton } from './start-button.js';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const money = (cents: number) => currency.format(cents / 100);

// The plans of the plans screen of the app, priced from the contract (BILLING_PLAN_CENTS), so a price change reaches
// both in the same push. The recommended one is the same there.
const PLANS = [
  {
    monthly: { name: t('billing_monthly'), cents: BILLING_PLAN_CENTS.monthly },
    yearly: { name: t('billing_yearly'), cents: BILLING_PLAN_CENTS.yearly },
    features: [
      t('billing_benefit_deadlines'),
      t('billing_benefit_fees'),
      t('billing_benefit_reports'),
      t('billing_benefit_field'),
      t('billing_benefit_team'),
    ],
    recommended: true,
  },
  {
    monthly: { name: t('billing_automation_monthly'), cents: BILLING_PLAN_CENTS.automation_monthly },
    yearly: { name: t('billing_automation_yearly'), cents: BILLING_PLAN_CENTS.automation_yearly },
    includes: { monthly: t('billing_monthly'), yearly: t('billing_yearly') },
    features: [t('billing_benefit_court_tracking'), t('billing_benefit_court_suggestions')],
  },
  {
    monthly: { name: t('billing_complete_monthly'), cents: BILLING_PLAN_CENTS.complete_monthly },
    yearly: { name: t('billing_complete_yearly'), cents: BILLING_PLAN_CENTS.complete_yearly },
    includes: { monthly: t('billing_automation_monthly'), yearly: t('billing_automation_yearly') },
    features: [t('billing_benefit_prospecting_region'), t('billing_benefit_prospecting_nomination')],
  },
];
const discount = Math.round((1 - BILLING_PLAN_CENTS.yearly / (BILLING_PLAN_CENTS.monthly * 12)) * 100);

type Period = 'monthly' | 'yearly';

export function Plans() {
  const [period, setPeriod] = useState<Period>('monthly');

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-4">
        <ToggleGroup
          value={period}
          onValueChange={(value) => setPeriod(value as Period)}
          aria-label={t('billing_charge')}
          className="bg-sheet"
        >
          <ToggleGroupItem value="monthly" className="h-10 px-4 text-sm">
            {t('billing_monthly')}
          </ToggleGroupItem>
          <ToggleGroupItem value="yearly" className="h-10 px-4 text-sm">
            {t('billing_yearly')}
          </ToggleGroupItem>
        </ToggleGroup>
        <p className="text-[15px] text-muted-foreground">{`${discount}% ${t('billing_discount')} ${t('on_yearly_plan')}`}</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {PLANS.map(({ features, includes, recommended, ...plan }) => {
          const { name, cents } = plan[period];
          return (
            <div
              key={plan.monthly.name}
              className={cn(
                'flex flex-col gap-7 rounded-xl border p-6 text-foreground lg:p-7',
                recommended ? 'night bg-background' : 'bg-sheet',
              )}
            >
              <div className="flex h-6 items-center justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-tight text-impact">{name}</h3>
                {recommended && <Badge variant="outline">{t('recommended')}</Badge>}
              </div>
              <div className="flex flex-col gap-1.5">
                <p className="text-[34px] leading-10 font-semibold tracking-tight text-impact tabular-nums">
                  {money(period === 'yearly' ? Math.round(cents / 12) : cents)}
                  <span className="text-base font-normal tracking-normal text-muted-foreground">{`/${t('month').toLowerCase()}`}</span>
                </p>
                <p className="text-[13px] text-muted-foreground tabular-nums">
                  {period === 'yearly' ? `${money(cents)} ${t('billing_yearly_charge')}` : t('billing_monthly_charge')}
                </p>
              </div>
              <a
                href={`${APP_URL}/auth`}
                className={cn(buttonVariants({ variant: recommended ? 'default' : 'outline' }), largeButton)}
              >
                {t('get_started')}
              </a>
              <ul className="flex flex-col gap-3 text-[15px] leading-snug text-muted-foreground">
                {includes && (
                  <li className="text-impact">{`${t('billing_everything_in')} ${includes[period]}, ${t('billing_and_more')}:`}</li>
                )}
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-impact" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <p className="text-[15px] text-muted-foreground">
        {`${t('billing_trial')}: ${money(BILLING_PLAN_CENTS.trial)} ${t('billing_trial_period').toLowerCase()}. ${t('billing_trial_charge')}.`}
      </p>
    </div>
  );
}
