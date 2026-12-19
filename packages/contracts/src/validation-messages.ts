import { z } from 'zod';

// Text of every field whose schema has no message of its own (AD-405): the form shows it under the field, and the Zod
// default is in English and lists the stored values.
z.config({
  customError: (issue) => {
    const limit = 'maximum' in issue ? issue.maximum : 'minimum' in issue ? issue.minimum : undefined;
    const unit =
      'origin' in issue && issue.origin === 'string' ? (Number(limit) === 1 ? ' caractere' : ' caracteres') : '';
    if (issue.code === 'too_big') return `no máximo ${limit}${unit}`;
    if (issue.code === 'too_small') return issue.input === '' ? 'preencha este campo' : `no mínimo ${limit}${unit}`;
    const empty = issue.input === undefined || issue.input === null || issue.input === '' || Number.isNaN(issue.input);
    return empty ? 'preencha este campo' : 'valor inválido';
  },
});
