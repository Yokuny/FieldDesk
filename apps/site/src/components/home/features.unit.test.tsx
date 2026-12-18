// @vitest-environment jsdom
import { t } from '@fielddesk/i18n';
import { render, screen, within } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { FEATURES, Features } from './features.js';

beforeAll(() => {
  // Embla watches the size of the cards and which of them are on the screen; jsdom has neither.
  const observer = class {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
  };
  vi.stubGlobal('ResizeObserver', observer);
  vi.stubGlobal('IntersectionObserver', observer);
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
});

describe('Features', () => {
  it('a feature that depends on the plan says which one, and only it (MKT-03 AC-02)', () => {
    render(<Features />);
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
