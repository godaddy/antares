import { execFileSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { canUseAffectedLint, canUseAffectedTests, discoverNxProjectRoots, selectCiScope } from '../ci-scope.mjs';

const base = 'a'.repeat(40);
const head = 'b'.repeat(40);
const pullRequest = { eventName: 'pull_request', repository: 'godaddy/antares', headRef: 'feature/button' };
const defaultProjectRoots = [
  'apps/docs',
  'apps/site',
  'packages/@bento/button',
  'packages/@godaddy/antares',
  'packages/dev/environment',
  'scripts'
];

function nxGraphJson(projectRoots: string[]) {
  const nodes = Object.fromEntries(projectRoots.map((root, index) => [`project-${index}`, { data: { root } }]));
  return JSON.stringify({ graph: { nodes } });
}

function mockCommands(paths: string[], runShas = [base], projectRoots = defaultProjectRoots) {
  return vi.fn(function runCommand(command: string, args: string[]) {
    if (command === 'gh') return JSON.stringify(runShas);
    if (command === 'pnpm' && args[0] === 'nx' && args[1] === 'graph' && args[2] === '--print') {
      return nxGraphJson(projectRoots);
    }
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
      expect(apiArgs).toEqual(
        expect.arrayContaining(['branch=main', 'event=push', 'status=success', '--jq', '[.workflow_runs[].head_sha]'])
      );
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
      expect(run.mock.calls.find(([command]) => command === 'pnpm')?.[1]).toEqual(['nx', 'graph', '--print']);
    });

    it.each([
      { paths: ['.changeset/small-fix.md'] },
      { paths: ['.changeset/small-fix.md', 'packages/@bento/button/src/index.tsx'] }
    ])('allows changeset Markdown in affected PRs: $paths', function changesetMarkdown({ paths }) {
      expect(canUseAffectedTests(paths, defaultProjectRoots)).toBe(true);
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
      { paths: ['packages/dev/unregistered-project/helper.ts'] },
      { paths: ['packages/@bento/unregistered/src/index.tsx'] },
      { paths: ['packages/@godaddy/unregistered/index.ts'] },
      { paths: ['packages/@bento/button-extra/src/index.tsx'] },
      { paths: ['packages/@bento/button/src/index.tsx', 'packages/dev/unregistered-project/helper.ts'] },
      { paths: ['apps/site/app/page.tsx', 'package.json'] }
    ])('runs the full suite for shared or unknown files: $paths', function sharedFiles({ paths }) {
      expect(canUseAffectedTests(paths, defaultProjectRoots)).toBe(false);
      expect(selectCiScope('test', pullRequest, mockCommands(paths))).toEqual({ scope: 'full' });
    });

    it('falls back to full when Nx project ownership cannot be verified', function ownershipFallback() {
      const paths = ['packages/@bento/button/src/index.tsx'];
      for (const invalidRoots of [undefined, null, [], ['.'], [''], ['/abs'], ['../outside']]) {
        expect(canUseAffectedTests(paths, invalidRoots as unknown as string[])).toBe(false);
        expect(canUseAffectedTests(['.changeset/small-fix.md'], invalidRoots as unknown as string[])).toBe(false);
      }

      const graphFailure = vi.fn(function runCommand(command: string, args: string[]) {
        if (command === 'pnpm') throw new Error('nx graph failed');
        return mockCommands(paths)(command, args);
      });
      expect(discoverNxProjectRoots(graphFailure)).toBeNull();
      expect(selectCiScope('test', pullRequest, graphFailure)).toEqual({ scope: 'full' });

      for (const badPayload of [
        'not json',
        JSON.stringify({}),
        JSON.stringify({ graph: {} }),
        JSON.stringify({ graph: { nodes: [] } }),
        JSON.stringify({ graph: { nodes: {} } }),
        JSON.stringify({ graph: { nodes: { broken: { data: {} } } } }),
        JSON.stringify({ graph: { nodes: { root: { data: { root: '.' } } } } }),
        JSON.stringify({ graph: { nodes: { invalid: { data: { root: '../outside' } } } } }),
        JSON.stringify({ graph: { nodes: { invalid: { data: { root: '/abs/path' } } } } })
      ]) {
        const badGraph = vi.fn(function runCommand(command: string, args: string[]) {
          if (command === 'pnpm') return badPayload;
          return mockCommands(paths)(command, args);
        });
        expect(discoverNxProjectRoots(badGraph), badPayload).toBeNull();
        expect(selectCiScope('test', pullRequest, badGraph), badPayload).toEqual({ scope: 'full' });
      }
    });

    it('ignores a workspace root node while keeping subdirectory project roots', function ignoresWorkspaceRoot() {
      const roots = ['.', './packages/@bento/button/', 'scripts'];
      const run = mockCommands(['packages/@bento/button/src/index.tsx'], [base], roots);
      expect(discoverNxProjectRoots(run)).toEqual(['packages/@bento/button', 'scripts']);
      expect(selectCiScope('test', pullRequest, run)).toEqual({ scope: 'affected', base, head });
      expect(selectCiScope('test', pullRequest, mockCommands(['nx.json'], [base], roots))).toEqual({
        scope: 'full'
      });
    });

    it('discovers real Nx project roots from the workspace graph', function realWorkspaceRoots() {
      const roots = discoverNxProjectRoots();
      expect(roots).toEqual(
        expect.arrayContaining([
          'apps/docs',
          'apps/site',
          'packages/@bento/button',
          'packages/@godaddy/antares',
          'scripts'
        ])
      );
      expect(canUseAffectedTests(['packages/@bento/button/src/index.tsx'], roots)).toBe(true);
      expect(canUseAffectedTests(['packages/dev/unregistered-project/helper.ts'], roots)).toBe(false);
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
        if (command === 'gh') return JSON.stringify([unrelated, base]);
        if (args[0] === 'merge-base' && args[2] === unrelated) throw new Error('not an ancestor');
        return mockCommands(['apps/site/app/page.tsx'])(command, args);
      });
      expect(selectCiScope('lint', pullRequest, run)).toEqual({ scope: 'affected', base, head });
    });

    it('falls back to full when headRef, baseline, or history cannot be verified', function fallback() {
      expect(selectCiScope('test', { ...pullRequest, headRef: '' }, mockCommands(['apps/site/app/page.tsx']))).toEqual({
        scope: 'full'
      });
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

  describe('CLI output', function cliOutput() {
    const script = fileURLToPath(new URL('../ci-scope.mjs', import.meta.url));
    let tempDir: string | undefined;

    afterEach(function cleanup() {
      if (tempDir) rmSync(tempDir, { recursive: true, force: true });
      tempDir = undefined;
    });

    function git(cwd: string, ...args: string[]) {
      return execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
    }

    function runCli(eventName: string) {
      tempDir = mkdtempSync(join(tmpdir(), 'ci-scope-'));
      const repo = join(tempDir, 'repo');
      const bin = join(tempDir, 'bin');
      mkdirSync(join(repo, 'apps/site'), { recursive: true });
      mkdirSync(bin);
      git(repo, 'init', '-q');
      git(repo, 'config', 'user.email', 'ci@example.com');
      git(repo, 'config', 'user.name', 'CI');
      git(repo, 'config', 'commit.gpgsign', 'false');
      git(repo, 'commit', '-q', '--allow-empty', '-m', 'base');
      const baseSha = git(repo, 'rev-parse', 'HEAD');
      writeFileSync(join(repo, 'apps/site/page.tsx'), 'export {};\n');
      git(repo, 'add', '.');
      git(repo, 'commit', '-q', '-m', 'head');
      const headSha = git(repo, 'rev-parse', 'HEAD');
      writeFileSync(join(bin, 'gh'), `#!/bin/sh\necho '["${baseSha}"]'\n`);
      chmodSync(join(bin, 'gh'), 0o755);

      const stdout = execFileSync(process.execPath, [script, 'lint'], {
        cwd: repo,
        encoding: 'utf8',
        env: {
          ...process.env,
          PATH: `${bin}:${process.env.PATH}`,
          GITHUB_EVENT_NAME: eventName,
          GITHUB_REPOSITORY: 'godaddy/antares',
          PR_HEAD_REF: 'feature/site'
        }
      });
      return { stdout, baseSha, headSha };
    }

    it('prints "affected <base> <head>" for the workflow to read', function affectedOutput() {
      const { stdout, baseSha, headSha } = runCli('pull_request');
      expect(stdout).toBe(`affected ${baseSha} ${headSha}\n`);
    });

    it('prints "full" when the scope cannot be narrowed', function fullOutput() {
      expect(runCli('push').stdout).toBe('full\n');
    });
  });
});
