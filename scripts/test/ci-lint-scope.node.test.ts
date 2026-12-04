import { describe, expect, it, vi } from 'vitest';
import { ciLintSelection, lintScope } from '../ci-lint-scope.mjs';

const base = 'a'.repeat(40);
const head = 'b'.repeat(40);
const pullRequest = { eventName: 'pull_request', base, head };

function mockGit(paths: string[]) {
  return vi.fn(function gitCommand(_command: string, args: string[]) {
    if (args[0] === 'rev-parse') return `${head}\n`;
    if (args[0] === 'merge-base') return '';
    if (args[0] === 'diff') return `${paths.join('\0')}\0`;
    throw new Error('unexpected git command');
  });
}

describe('CI lint scope', function ciLintScope() {
  it('uses affected lint for site-only pull requests', function siteOnly() {
    const git = mockGit(['apps/site/app/page.tsx', 'apps/site/content/doc.mdx']);
    expect(lintScope(pullRequest, git)).toBe('affected');
    expect(git.mock.calls[2][1]).toContain('--no-renames');
  });

  it.each([
    { paths: [] },
    { paths: ['apps/site/app/page.tsx', 'nx.json'] },
    { paths: ['packages/@godaddy/antares/index.ts'] },
    { paths: ['apps/site-old/file.ts'] }
  ])('runs full lint for other changes: $paths', function otherChanges({ paths }) {
    expect(lintScope(pullRequest, mockGit(paths))).toBe('full');
  });

  it('falls back to full lint without a verified baseline', function invalidBaseline() {
    expect(lintScope({ ...pullRequest, base: '' }, mockGit(['apps/site/app/page.tsx']))).toBe('full');
    expect(lintScope({ ...pullRequest, eventName: 'push' }, mockGit(['apps/site/app/page.tsx']))).toBe('full');
    expect(
      lintScope(pullRequest, function missingHistory() {
        throw new Error('missing history');
      })
    ).toBe('full');
    expect(lintScope(pullRequest, () => 'different-head')).toBe('full');
  });

  it('selects an ancestor from successful main runs', function successfulMainBaseline() {
    const run = vi.fn(function runCommand(command: string, args: string[]) {
      if (command === 'gh') return JSON.stringify({ workflow_runs: [{ head_sha: base }] });
      return mockGit(['apps/site/app/page.tsx'])(command, args);
    });
    expect(ciLintSelection({ eventName: 'pull_request', repository: 'godaddy/antares' }, run)).toEqual({
      scope: 'affected',
      base,
      head
    });
    const apiArgs = run.mock.calls.find(([command]) => command === 'gh')?.[1];
    expect(apiArgs).toEqual(expect.arrayContaining(['branch=main', 'event=push', 'status=success']));
  });

  it('runs full lint when baseline lookup fails or has no successful run', function missingMainBaseline() {
    const run = vi.fn(function runCommand(command: string) {
      if (command === 'gh') return JSON.stringify({ workflow_runs: [] });
      return `${head}\n`;
    });
    expect(ciLintSelection({ eventName: 'pull_request', repository: 'godaddy/antares' }, run)).toEqual({
      scope: 'full'
    });
    expect(ciLintSelection({ eventName: 'push', repository: 'godaddy/antares' }, run)).toEqual({ scope: 'full' });
    expect(
      ciLintSelection({ eventName: 'pull_request', repository: 'godaddy/antares' }, function unavailable() {
        throw new Error('API unavailable');
      })
    ).toEqual({ scope: 'full' });
  });

  it('ignores successful runs that are not ancestors of the checkout', function ignoresUnrelatedRuns() {
    const unrelated = 'c'.repeat(40);
    const run = vi.fn(function runCommand(command: string, args: string[]) {
      if (command === 'gh') return JSON.stringify({ workflow_runs: [{ head_sha: unrelated }, { head_sha: base }] });
      if (args[0] === 'merge-base' && args[2] === unrelated) throw new Error('not an ancestor');
      return mockGit(['apps/site/app/page.tsx'])(command, args);
    });
    expect(ciLintSelection({ eventName: 'pull_request', repository: 'godaddy/antares' }, run)).toEqual({
      scope: 'affected',
      base,
      head
    });
  });
});
