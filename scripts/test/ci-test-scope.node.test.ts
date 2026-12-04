import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { canUseAffectedTests, ciTestSelection } from '../ci-test-scope.mjs';

const base = 'a'.repeat(40);
const head = 'b'.repeat(40);
const pullRequest = { eventName: 'pull_request', repository: 'godaddy/antares', headRef: 'feature/button' };

function mockCommands(paths: string[]) {
  return vi.fn(function runCommand(command: string, args: string[]) {
    if (command === 'gh') return JSON.stringify({ workflow_runs: [{ head_sha: base }] });
    if (args[0] === 'rev-parse') return `${head}\n`;
    if (args[0] === 'merge-base') return '';
    if (args[0] === 'diff') return `${paths.join('\0')}\0`;
    throw new Error('unexpected command');
  });
}

describe('CI test scope', function ciTestScope() {
  it('uses affected tests for project-only PRs', function affectedProjects() {
    const run = mockCommands(['packages/@bento/button/src/index.tsx', 'scripts/test/bundle-analysis.node.test.ts']);
    expect(ciTestSelection(pullRequest, run)).toEqual({ scope: 'affected', base, head });
    expect(run.mock.calls.find(([, args]) => args[0] === 'diff')?.[1]).toContain('--no-renames');
  });

  it.each([
    { paths: ['.changeset/small-fix.md'] },
    { paths: ['.changeset/small-fix.md', 'packages/@bento/button/src/index.tsx'] }
  ])('allows changeset Markdown in affected PRs: $paths', function changesetMarkdown({ paths }) {
    expect(canUseAffectedTests(paths)).toBe(true);
    expect(ciTestSelection(pullRequest, mockCommands(paths))).toEqual({ scope: 'affected', base, head });
  });

  it('keeps the shared browser stylesheet in cached test inputs', function sharedStylesheetInputs() {
    const config = JSON.parse(readFileSync(new URL('../../nx.json', import.meta.url), 'utf8')) as {
      targetDefaults: Record<string, { inputs?: unknown[]; cache?: boolean }>;
    };
    const stylesheet = '{workspaceRoot}/apps/docs/.storybook/legacy-tokens.css';
    for (const target of ['test', 'test:browser', 'test:visual', 'vite:test']) {
      expect(config.targetDefaults[target]?.inputs, target).toContain(stylesheet);
    }
    expect(config.targetDefaults['vite:test']?.inputs).toContainEqual({
      json: '{workspaceRoot}/configs/tsconfig.json',
      fields: ['compilerOptions']
    });
    expect(config.targetDefaults['vite:test']?.inputs).toContainEqual({ externalDependencies: ['vitest'] });
    expect(config.targetDefaults['vite:test']?.inputs).toContainEqual({ env: 'CI' });
    expect(config.targetDefaults['vite:test']?.inputs).toContainEqual({
      dependentTasksOutputFiles: '**/*.js',
      transitive: true
    });
    expect(config.targetDefaults['test:visual']?.cache).not.toBe(true);
    expect(config.targetDefaults['test:browser']?.cache).not.toBe(true);
  });

  it.each([
    { paths: [] },
    { paths: ['nx.json'] },
    { paths: ['configs/vitest.config.mts'] },
    { paths: ['pnpm-lock.yaml'] },
    { paths: ['.github/workflows/ci.yaml'] },
    { paths: ['apps/docs/.storybook/legacy-tokens.css'] },
    { paths: ['apps/docs/.storybook/main.ts', '.changeset/small-fix.md'] },
    { paths: ['packages/@bento/button/src/index.tsx', 'apps/docs/.storybook/legacy-tokens.css'] },
    { paths: ['.changeset/config.json'] },
    { paths: ['.changeset/changelog-config.js'] },
    { paths: ['.changeset/nested/small-fix.md'] },
    { paths: ['docs/guide.md'] },
    { paths: ['packages/@bento/button/package.json'] },
    { paths: ['packages/@bento/button/project.json'] },
    { paths: ['apps/docs/tsconfig.json'] },
    { paths: ['apps/new-project/index.ts'] },
    { paths: ['apps/site/app/page.tsx', 'package.json'] }
  ])('runs the full suite for shared or unknown files: $paths', function sharedFiles({ paths }) {
    expect(canUseAffectedTests(paths)).toBe(false);
    expect(ciTestSelection(pullRequest, mockCommands(paths))).toEqual({ scope: 'full' });
  });

  it.each(['changeset-release/main', 'changeset-release/next'])(
    'runs the full suite for release PR %s',
    function release(headRef) {
      const run = mockCommands(['packages/@bento/button/src/index.tsx', '.changeset/small-fix.md']);
      expect(ciTestSelection({ ...pullRequest, headRef }, run)).toEqual({ scope: 'full' });
      expect(run).not.toHaveBeenCalled();
    }
  );

  it.each(['push', 'merge_group', 'workflow_dispatch'])('runs the full suite on %s', function fullEvents(eventName) {
    const run = mockCommands(['apps/site/app/page.tsx']);
    expect(ciTestSelection({ ...pullRequest, eventName }, run)).toEqual({ scope: 'full' });
    expect(run).not.toHaveBeenCalled();
  });

  it('runs the full suite when the head ref, baseline or history cannot be verified', function fallback() {
    expect(ciTestSelection({ ...pullRequest, headRef: '' }, mockCommands(['apps/site/app/page.tsx']))).toEqual({
      scope: 'full'
    });
    expect(
      ciTestSelection(pullRequest, function unavailable() {
        throw new Error('missing history');
      })
    ).toEqual({ scope: 'full' });
    const noBaseline = vi.fn(function runCommand(command: string) {
      return command === 'gh' ? JSON.stringify({ workflow_runs: [] }) : `${head}\n`;
    });
    expect(ciTestSelection(pullRequest, noBaseline)).toEqual({ scope: 'full' });
  });
});
