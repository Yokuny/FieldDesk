// @vitest-environment jsdom
import { t } from '@fielddesk/i18n';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FeatureCards } from './feature-cards.js';
import { FEATURES } from './features.js';

describe('FeatureCards', () => {
  it('a feature that depends on the plan says which one, and only it (MKT-03 AC-02)', () => {
    render(<FeatureCards />);
    const cards = new Map(
      screen
        .getAllByRole('heading', { level: 3 })
        .map((title) => [title.textContent, title.parentElement as HTMLElement]),
    );
    expect(cards.size).toBe(FEATURES.length);
    for (const [title, card] of cards) {
      const plan =
        within(card).queryByText(t('prospecting_required')) ?? within(card).queryByText(t('automation_required'));
      expect(Boolean(plan), String(title)).toBe(
        [t('prospecting'), t('automation_offer_title')].includes(String(title)),
      );
    }
  });

  it('Prospecção comes first, as in the title of the page', () => {
    expect(FEATURES[0]?.title).toBe(t('prospecting'));
  });
});
