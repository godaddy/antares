import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { canUseAffectedLint, canUseAffectedTests, selectCiScope } from '../ci-scope.mjs';

const base = 'a'.repeat(40);
const head = 'b'.repeat(40);
const pullRequest = { eventName: 'pull_request', repository: 'godaddy/antares', headRef: 'feature/button' };

function mockCommands(paths: string[], workflowRuns = [{ head_sha: base }]) {
  return vi.fn(function runCommand(command: string, args: string[]) {
    if (command === 'gh') return JSON.stringify({ workflow_runs: workflowRuns });
    if (args[0] === 'rev-parse') return `${head}\n`;
    if (args[0] === 'merge-base') return '';
    if (args[0] === 'diff') return `${paths.join('\0')}\0`;
    throw new Error('unexpected command');
  });
}

describe('CI scope selection', function ciScopeSuite() {
  describe('lint mode', function lintMode() {
    it('uses affected lint for site-only pull requests', function siteOnly() {
      const run = mockCommands(['apps/site/app/page.tsx', 'apps/site/content/doc.mdx']);
      expect(selectCiScope('lint', pullRequest, run)).toEqual({ scope: 'affected', base, head });
      expect(run.mock.calls.find(([, args]) => args[0] === 'diff')?.[1]).toContain('--no-renames');
      const apiArgs = run.mock.calls.find(([command]) => command === 'gh')?.[1];
      expect(apiArgs).toEqual(expect.arrayContaining(['branch=main', 'event=push', 'status=success']));
    });

    it.each([
      { paths: [] },
      { paths: ['apps/site/app/page.tsx', 'nx.json'] },
      { paths: ['packages/@godaddy/antares/index.ts'] },
      { paths: ['apps/site-old/file.ts'] }
    ])('runs full lint for other changes: $paths', function otherChanges({ paths }) {
      expect(canUseAffectedLint(paths)).toBe(false);
      expect(selectCiScope('lint', pullRequest, mockCommands(paths))).toEqual({ scope: 'full' });
    });
  });

  describe('test mode', function testMode() {
    it('uses affected tests for project-only PRs', function affectedProjects() {
      const run = mockCommands(['packages/@bento/button/src/index.tsx', 'scripts/test/bundle-analysis.node.test.ts']);
      expect(selectCiScope('test', pullRequest, run)).toEqual({ scope: 'affected', base, head });
      expect(run.mock.calls.find(([, args]) => args[0] === 'diff')?.[1]).toContain('--no-renames');
    });

    it.each([
      { paths: ['.changeset/small-fix.md'] },
      { paths: ['.changeset/small-fix.md', 'packages/@bento/button/src/index.tsx'] }
    ])('allows changeset Markdown in affected PRs: $paths', function changesetMarkdown({ paths }) {
      expect(canUseAffectedTests(paths)).toBe(true);
      expect(selectCiScope('test', pullRequest, mockCommands(paths))).toEqual({ scope: 'affected', base, head });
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
      expect(selectCiScope('test', pullRequest, mockCommands(paths))).toEqual({ scope: 'full' });
    });

    it('keeps the shared browser stylesheet in cached test inputs and builds before visual tests', function sharedStylesheetInputs() {
      const config = JSON.parse(readFileSync(new URL('../../nx.json', import.meta.url), 'utf8')) as {
        namedInputs?: Record<string, unknown[]>;
        targetDefaults: Record<string, { dependsOn?: unknown[]; inputs?: unknown[]; cache?: boolean }>;
      };
      expect(config.namedInputs?.vitest).toEqual(
        expect.arrayContaining([
          '{workspaceRoot}/configs/vitest.config.mts',
          '{workspaceRoot}/configs/vitest.setup.mts',
          '{workspaceRoot}/apps/docs/.storybook/legacy-tokens.css'
        ])
      );
      for (const target of ['test', 'test:browser', 'test:visual', 'vite:test']) {
        expect(config.targetDefaults[target]?.inputs, target).toContain('vitest');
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
      expect(config.targetDefaults['test:visual']?.dependsOn).toContain('build');
      expect(config.targetDefaults['test:visual']?.cache).not.toBe(true);
      expect(config.targetDefaults['test:browser']?.cache).not.toBe(true);
    });
  });

  describe('shared baseline and safety guards', function sharedGuards() {
    it.each(['lint', 'test'] as const)('runs full %s for release PRs', function releasePr(mode) {
      for (const headRef of ['changeset-release/main', 'changeset-release/next']) {
        const run = mockCommands(['apps/site/app/page.tsx']);
        expect(selectCiScope(mode, { ...pullRequest, headRef }, run)).toEqual({ scope: 'full' });
        expect(run).not.toHaveBeenCalled();
      }
    });

    it.each(['push', 'merge_group', 'workflow_dispatch'])(
      'runs full scope on %s without invoking git or gh',
      function fullEvents(eventName) {
        for (const mode of ['lint', 'test'] as const) {
          const run = mockCommands(['apps/site/app/page.tsx']);
          expect(selectCiScope(mode, { ...pullRequest, eventName }, run)).toEqual({ scope: 'full' });
          expect(run).not.toHaveBeenCalled();
        }
      }
    );

    it('ignores successful runs that are not ancestors of the checkout', function ignoresUnrelatedRuns() {
      const unrelated = 'c'.repeat(40);
      const run = vi.fn(function runCommand(command: string, args: string[]) {
        if (command === 'gh') return JSON.stringify({ workflow_runs: [{ head_sha: unrelated }, { head_sha: base }] });
        if (args[0] === 'merge-base' && args[2] === unrelated) throw new Error('not an ancestor');
        return mockCommands(['apps/site/app/page.tsx'])(command, args);
      });
      expect(selectCiScope('lint', pullRequest, run)).toEqual({ scope: 'affected', base, head });
    });

    it('falls back to full when headRef, repository, baseline, or history cannot be verified', function fallback() {
      expect(selectCiScope('test', { ...pullRequest, headRef: '' }, mockCommands(['apps/site/app/page.tsx']))).toEqual({
        scope: 'full'
      });
      expect(
        selectCiScope('test', { ...pullRequest, repository: 'invalid' }, mockCommands(['apps/site/app/page.tsx']))
      ).toEqual({ scope: 'full' });
      expect(selectCiScope('lint', pullRequest, mockCommands(['apps/site/app/page.tsx'], []))).toEqual({
        scope: 'full'
      });
      expect(
        selectCiScope('test', pullRequest, function unavailable() {
          throw new Error('API unavailable');
        })
      ).toEqual({ scope: 'full' });
      const badDiff = vi.fn(function runCommand(command: string, args: string[]) {
        if (args[0] === 'diff') throw new Error('diff failed');
        return mockCommands(['apps/site/app/page.tsx'])(command, args);
      });
      expect(selectCiScope('test', pullRequest, badDiff)).toEqual({ scope: 'full' });
    });

    it('throws for unknown scope modes', function unknownMode() {
      expect(function invalidMode() {
        selectCiScope('unknown', pullRequest, mockCommands(['apps/site/app/page.tsx']));
      }).toThrow('Unknown CI scope mode: unknown');
    });
  });
});
