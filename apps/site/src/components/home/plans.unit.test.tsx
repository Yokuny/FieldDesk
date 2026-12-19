// @vitest-environment jsdom
import { APP_URL, BILLING_PLAN_CENTS } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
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
// The table and the cards are both in the page (the width picks one), so every fact of a plan is there twice.
const VIEWS = 2;

afterEach(cleanup);

describe('Plans (MKT-04 AC-01)', () => {
  it('prices every plan from the contract, by month and by year, in the table and in the cards', () => {
    render(<Plans />);
    for (const cents of MONTHLY) expect(screen.getAllByText(money(cents))).toHaveLength(VIEWS);

    const [first] = screen.getAllByRole('switch', { name: t('billing_yearly') });
    fireEvent.click(first as HTMLElement);
    for (const cents of YEARLY) {
      expect(screen.getAllByText(money(Math.round(cents / 12)))).toHaveLength(VIEWS);
      expect(screen.getAllByText(`${money(cents)} ${t('billing_yearly_charge')}`)).toHaveLength(VIEWS);
    }
    expect(screen.queryByText(t('billing_monthly_charge'))).toBeNull();
    for (const one of screen.getAllByRole('switch')) expect(one.getAttribute('aria-checked')).toBe('true');
  });

  it('says which plan has each feature', () => {
    render(<Plans />);
    const answers = (label: string) => {
      const row = screen.getByRole('rowheader', { name: new RegExp(`^${label}`) }).closest('tr') as HTMLElement;
      return within(row)
        .getAllByRole('img')
        .map((icon) => icon.getAttribute('aria-label'));
    };
    expect(answers(t('billing_team_unlimited'))).toEqual([t('yes'), t('yes'), t('yes')]);
    expect(answers(t('automation_offer_title'))).toEqual([t('no'), t('yes'), t('yes')]);
    expect(answers(t('prospecting'))).toEqual([t('no'), t('no'), t('yes')]);
  });

  it('shows the trial and leads every plan to the sign-up', () => {
    render(<Plans />);
    expect(screen.getByText(money(BILLING_PLAN_CENTS.trial), { exact: false })).toBeDefined();
    const links = screen.getAllByRole('link', { name: t('get_started') });
    expect(links).toHaveLength(MONTHLY.length * VIEWS);
    for (const link of links) expect(link.getAttribute('href')).toBe(`${APP_URL}/auth`);
  });
});
