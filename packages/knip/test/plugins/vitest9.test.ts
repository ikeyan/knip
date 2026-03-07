import assert from 'node:assert/strict';
import test from 'node:test';
import { main } from '../../src/index.ts';
import baseCounters from '../helpers/baseCounters.ts';
import { createOptions } from '../helpers/create-options.ts';
import { resolve } from '../helpers/resolve.ts';

const cwd = resolve('fixtures/plugins/vitest9');

test('Find dependencies in vitest configuration (projects with inline and external)', async () => {
  const options = await createOptions({ cwd });
  const { issues, counters } = await main(options);

  assert(issues.unlisted['vitest.config.ts']['jsdom']);
  assert(issues.unlisted['packages/client/vitest.config.e2e.ts']['happy-dom']);

  assert.deepEqual(counters, {
    ...baseCounters,
    // FIXME: files should be 0 because packages/server should be resolved
    files: 2,
    devDependencies: 0,
    unlisted: 2,
    unresolved: 0,
    processed: 10,
    total: 10,
  });
});
