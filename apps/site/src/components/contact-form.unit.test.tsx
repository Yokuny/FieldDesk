// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from './contact-form.js';

const fetchMock = vi.fn();
vi.stubGlobal('fetch', fetchMock);
const answer = (body: unknown) => fetchMock.mockResolvedValue({ json: async () => body });

async function fillAndSend() {
  const user = userEvent.setup();
  render(<ContactForm />);
  await user.type(screen.getByLabelText('Nome'), 'Ana Lima');
  await user.type(screen.getByLabelText('E-mail'), 'ana@exemplo.com');
  await user.type(screen.getByLabelText('Telefone'), '11 99999-0000');
  await user.type(screen.getByLabelText('Mensagem'), 'Quero saber do plano anual.');
  await user.click(screen.getByRole('button', { name: 'Enviar agora' }));
}

describe('contact form of the site', () => {
  afterEach(() => {
    cleanup();
    fetchMock.mockReset();
  });

  it('sends the message to /api/contact and shows the confirmation (PUB-01, PUB-02)', async () => {
    answer({ success: true, data: { sent: true } });
    await fillAndSend();
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('/api/contact');
    expect(JSON.parse(String(init.body))).toEqual({
      name: 'Ana Lima',
      email: 'ana@exemplo.com',
      phone: '11 99999-0000',
      subject: 'support',
      message: 'Quero saber do plano anual.',
      website: '',
    });
    expect(await screen.findByText('Mensagem enviada')).toBeInTheDocument();
  });

  it('translates the key of the API error and keeps the form (PUB-03)', async () => {
    answer({ success: false, message: 'contact_not_configured' });
    await fillAndSend();
    expect(await screen.findByRole('alert')).toHaveTextContent('indisponível');
    expect(screen.getByRole('button', { name: 'Enviar agora' })).toBeInTheDocument();
  });
});
