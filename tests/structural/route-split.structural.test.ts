import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// AD-404: the router only splits a page into its own file when the route does not export it. An exported component
// goes to the first file of the app, which every visitor downloads.
const ROUTES = join(import.meta.dirname, '..', '..', 'apps', 'web', 'src', 'routes');
const exportedComponents = (source: string) =>
  [...source.matchAll(/^export (?:default |async )*(?:function|const|class) ([A-Z]\w*)/gm)]
    .map(([, name]) => name)
    .filter((name) => name !== 'Route');

describe('route splitting (AD-404)', () => {
  it('self-check: catches an exported page and accepts the route and its guard', () => {
    expect(exportedComponents('export function XPage() {}\nexport const Route = 1;')).toEqual(['XPage']);
    expect(exportedComponents('function XPage() {}\nexport const beforeLoad = 1;\nexport const Route = 1;')).toEqual(
      [],
    );
  });

  it('no route file exports its component', () => {
    const files = readdirSync(ROUTES, { recursive: true, encoding: 'utf8' }).filter((file) =>
      /(^|\/)(index|route)\.tsx$/.test(file),
    );
    expect(files.length).toBeGreaterThan(40);
    expect(files.filter((file) => exportedComponents(readFileSync(join(ROUTES, file), 'utf8')).length > 0)).toEqual([]);
  });
});
