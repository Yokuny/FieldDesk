import { APP_URL, BILLING_PLAN_CENTS } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { buttonVariants } from '@fielddesk/ui/components/button';
import { ItemDescription, ItemTitle } from '@fielddesk/ui/components/item';
import { CheckIcon } from 'lucide-react';

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const perMonth = (cents: number) => money.format(cents / 100);

// SIT-02: the plans of the plans screen of the app, priced from the contract (BILLING_PLAN_CENTS), so a price
// change reaches both in the same push. Each card shows the monthly price and the yearly price per month.
const PLANS = [
  {
    name: t('billing_monthly'),
    tagline: t('billing_monthly_tagline'),
    monthly: BILLING_PLAN_CENTS.monthly,
    yearly: BILLING_PLAN_CENTS.yearly,
    features: [
      t('billing_benefit_deadlines'),
      t('billing_benefit_fees'),
      t('billing_benefit_reports'),
      t('billing_benefit_field'),
      t('billing_benefit_team'),
    ],
  },
  {
    name: t('billing_automation_monthly'),
    tagline: t('billing_automation_monthly_tagline'),
    monthly: BILLING_PLAN_CENTS.automation_monthly,
    yearly: BILLING_PLAN_CENTS.automation_yearly,
    features: [t('billing_benefit_court_tracking'), t('billing_benefit_court_suggestions')],
  },
  {
    name: t('billing_complete_monthly'),
    tagline: t('billing_complete_monthly_tagline'),
    monthly: BILLING_PLAN_CENTS.complete_monthly,
    yearly: BILLING_PLAN_CENTS.complete_yearly,
    features: [t('billing_benefit_prospecting_region'), t('billing_benefit_prospecting_nomination')],
  },
];

export function Plans() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <div key={plan.name} className="flex flex-col gap-6 rounded-xl border p-6">
            <div className="flex flex-col gap-2">
              <ItemTitle // biome-ignore lint/a11y/useHeadingContent: the title arrives as the ItemTitle children
                render={<h3 />}
                className="text-xl"
              >
                {plan.name}
              </ItemTitle>
              <ItemDescription className="line-clamp-none">{plan.tagline}</ItemDescription>
            </div>
            <div className="flex flex-col gap-1">
              <ItemTitle className="text-4xl font-semibold tracking-tight">
                {perMonth(plan.monthly)}
                <span className="text-base font-normal text-muted-foreground">/{t('month').toLowerCase()}</span>
              </ItemTitle>
              <ItemDescription className="line-clamp-none">
                {`${perMonth(Math.round(plan.yearly / 12))} ${t('per_month').toLowerCase()} ${t('on_yearly_plan')}`}
              </ItemDescription>
            </div>
            <ul className="flex flex-1 flex-col gap-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <ItemDescription className="line-clamp-none">{feature}</ItemDescription>
                </li>
              ))}
            </ul>
            <a href={`${APP_URL}/auth`} className={buttonVariants({ className: 'w-full' })}>
              {t('get_started')}
            </a>
          </div>
        ))}
      </div>
      <ItemDescription className="line-clamp-none">
        {`${t('billing_trial')}: ${perMonth(BILLING_PLAN_CENTS.trial)} ${t('billing_trial_period').toLowerCase()}. ${t('billing_trial_charge')}.`}
      </ItemDescription>
    </div>
  );
}
