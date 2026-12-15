// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

const getMock = vi.fn();
const postMock = vi.fn();
vi.mock('@/lib/api/client.api.js', () => ({ get: getMock, post: postMock, del: vi.fn() }));

const { CalendarLinkActions } = await import('./calendar-link-actions.js');

describe('CalendarLinkActions (GAG-01)', () => {
  afterEach(() => {
    cleanup();
    getMock.mockReset();
    postMock.mockReset();
    vi.unstubAllGlobals();
  });

  // The "…" menu of /agenda unmounts the item on click, before the API answers.
  it('vai para o Google mesmo com o componente desmontado antes da resposta', async () => {
    const assign = vi.fn();
    vi.stubGlobal('location', { ...window.location, assign });
    getMock.mockResolvedValue({ success: true, data: { available: true } });
    let answer: (value: unknown) => void = () => {};
    postMock.mockReturnValue(new Promise((resolve) => (answer = resolve)));
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const view = render(
      <QueryClientProvider client={client}>
        <CalendarLinkActions variant="section" onUnlink={vi.fn()} />
      </QueryClientProvider>,
    );

    await userEvent.click(await screen.findByRole('button', { name: 'Vincular Google Agenda' }));
    view.unmount();
    answer({ success: true, data: { url: 'https://accounts.google.com/o/oauth2/v2/auth?x=1' } });

    await waitFor(() => expect(assign).toHaveBeenCalledWith('https://accounts.google.com/o/oauth2/v2/auth?x=1'));
  });
});
