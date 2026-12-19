import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { contactMessageSchema, signupSchema } from './index.js';

const messages = (schema: z.ZodType, input: unknown) => {
  const result = schema.safeParse(input);
  return result.success ? [] : result.error.issues.map((issue) => issue.message);
};

describe('default validation messages (AD-405)', () => {
  it('a field without a message of its own answers in plain Portuguese, without stored values', () => {
    const office = { signupToken: 't', name: 'Ana Lima', officeName: 'Perícias Ana', document: '11.222.333/0001-81' };
    expect(messages(signupSchema, office)).toEqual(['preencha este campo']);
    expect(messages(z.enum(['a', 'b']), 'c')).toEqual(['valor inválido']);
    expect(messages(z.number(), Number.NaN)).toEqual(['preencha este campo']);
    expect(messages(z.string().min(1), '')).toEqual(['preencha este campo']);
    expect(messages(z.string().min(3), 'ab')).toEqual(['no mínimo 3 caracteres']);
    expect(messages(z.number().max(10), 11)).toEqual(['no máximo 10']);
  });

  it('the message of the schema still wins; its limit without message falls back to the default', () => {
    const contact = { email: 'ana@exemplo.com', phone: '11 99999-0000', subject: 'support', message: 'Oi' };
    expect(messages(contactMessageSchema, { ...contact, name: '' })).toEqual(['informe o nome']);
    expect(messages(contactMessageSchema, { ...contact, name: 'a'.repeat(121) })).toEqual(['no máximo 120 caracteres']);
  });
});
