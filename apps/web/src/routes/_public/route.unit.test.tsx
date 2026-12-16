// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@tanstack/react-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@tanstack/react-router')>();
  return {
    ...actual,
    Link: ({ to, children, className }: { to: string; children?: unknown; className?: string }) => (
      <a href={to} className={className}>
        {children as string}
      </a>
    ),
  };
});

const { PublicFooter } = await import('./@components/public-footer.js');

describe('public footer', () => {
  it('leads to every page of the site (AD-381)', () => {
    render(<PublicFooter />);
    const links = screen.getAllByRole('link').map((link) => [link.textContent, link.getAttribute('href')]);
    expect(links).toEqual(
      expect.arrayContaining([
        ['Sobre', 'https://fielddesk.com.br/about'],
        ['Novidades', 'https://fielddesk.com.br/news'],
        ['Segurança', 'https://fielddesk.com.br/security'],
        ['Suporte', 'https://fielddesk.com.br/support'],
        ['Contato', 'https://fielddesk.com.br/contact'],
        ['Termos de uso', 'https://fielddesk.com.br/terms'],
        ['Política de privacidade', 'https://fielddesk.com.br/privacy'],
      ]),
    );
  });
});
