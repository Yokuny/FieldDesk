// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { BILLING_PLAN_CENTS } from '@fielddesk/contracts';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Plans } from './plans.js';

// Testing Library normalizes the non-breaking space of the currency format to a plain space.
const money = (cents: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100).replace(/\s/g, ' ');

describe('plans of the site (SIT-02)', () => {
  it('prices every plan from the contract and leads to the sign-up', () => {
    render(<Plans />);
    for (const cents of [
      BILLING_PLAN_CENTS.monthly,
      BILLING_PLAN_CENTS.automation_monthly,
      BILLING_PLAN_CENTS.complete_monthly,
    ]) {
      expect(screen.getByText(money(cents), { exact: false })).toBeInTheDocument();
    }
    expect(screen.getByText(money(Math.round(BILLING_PLAN_CENTS.yearly / 12)), { exact: false })).toBeInTheDocument();
    expect(screen.getByText(money(BILLING_PLAN_CENTS.trial), { exact: false })).toBeInTheDocument();
    for (const link of screen.getAllByRole('link', { name: 'Começar' })) {
      expect(link).toHaveAttribute('href', 'https://app.fielddesk.com.br/auth');
    }
  });
});
