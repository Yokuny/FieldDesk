// @vitest-environment jsdom
import { APP_URL, BILLING_PLAN_CENTS } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Plans } from './plans.js';

// Testing Library normalizes the non-breaking space of the currency format to a plain space.
const money = (cents: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100).replace(/\s/g, ' ');
const MONTHLY = [
  BILLING_PLAN_CENTS.monthly,
  BILLING_PLAN_CENTS.automation_monthly,
  BILLING_PLAN_CENTS.complete_monthly,
];
const YEARLY = [BILLING_PLAN_CENTS.yearly, BILLING_PLAN_CENTS.automation_yearly, BILLING_PLAN_CENTS.complete_yearly];

afterEach(cleanup);

describe('Plans (MKT-04 AC-01)', () => {
  it('prices every plan from the contract, by month and by year', () => {
    render(<Plans />);
    for (const cents of MONTHLY) expect(screen.getByText(money(cents), { exact: false })).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: t('billing_yearly') }));
    for (const cents of YEARLY) {
      expect(screen.getByText(money(Math.round(cents / 12)), { exact: false })).toBeDefined();
      expect(screen.getByText(money(cents), { exact: false })).toBeDefined();
    }
    expect(screen.queryByText(t('billing_monthly_charge'))).toBeNull();
  });

  it('shows the trial and leads every plan to the sign-up', () => {
    render(<Plans />);
    expect(screen.getByText(money(BILLING_PLAN_CENTS.trial), { exact: false })).toBeDefined();
    const links = screen.getAllByRole('link', { name: t('get_started') });
    expect(links).toHaveLength(MONTHLY.length);
    for (const link of links) expect(link.getAttribute('href')).toBe(`${APP_URL}/auth`);
  });
});
