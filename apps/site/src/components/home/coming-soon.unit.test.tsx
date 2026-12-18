// @vitest-environment jsdom
import { t } from '@fielddesk/i18n';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { COMING_SOON, ComingSoon } from './coming-soon.js';
import { FEATURES } from './features.js';

describe('ComingSoon (AD-388)', () => {
  it('every card has the badge, and none is among the features of today', () => {
    render(<ComingSoon />);
    const titles = screen.getAllByRole('heading', { level: 3 });
    expect(titles).toHaveLength(COMING_SOON.length);
    for (const title of titles) {
      expect(within(title.parentElement as HTMLElement).getByText(t('coming_soon'))).toBeDefined();
      expect(FEATURES.map((feature) => feature.title)).not.toContain(title.textContent);
    }
  });
});
