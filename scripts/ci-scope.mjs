import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHA_PATTERN = /^[a-f0-9]{40}$/;
const REPO_PATTERN = /^[\w.-]+\/[\w.-]+$/;
const EXEC_OPTIONS = { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] };

/** Only narrow lint for site-only PRs. */
export function canUseAffectedLint(paths) {
  return paths.length > 0 && paths.every((path) => path.startsWith('apps/site/'));
}

/** Files outside known project roots can affect tests without appearing in the project graph. */
export function canUseAffectedTests(paths) {
  return (
    paths.length > 0 &&
    paths.every(function isProjectFile(path) {
      if (path.startsWith('apps/docs/.storybook/')) return false;
      if (/^\.changeset\/[^/]+\.md$/.test(path)) return true;
      if (/(^|\/)(package\.json|project\.json)$/.test(path) || path === 'apps/docs/tsconfig.json') return false;
      return /^(?:packages\/(?:@bento|@godaddy|dev)\/[^/]+\/|apps\/(?:site|docs)\/|scripts\/)/.test(path);
    })
  );
}

const SCOPE_PREDICATES = {
  lint: canUseAffectedLint,
  test: canUseAffectedTests
};

/** Find a successful main CI run that is an ancestor of the checked-out commit. */
export function successfulMainBaseline({ repository }, run = execFileSync) {
  if (!REPO_PATTERN.test(repository ?? '')) return null;

  try {
    const head = run('git', ['rev-parse', 'HEAD'], EXEC_OPTIONS).trim();
    if (!SHA_PATTERN.test(head)) return null;
    const response = JSON.parse(
      run(
        'gh',
        [
          'api',
          '-X',
          'GET',
          `repos/${repository}/actions/workflows/ci.yaml/runs`,
          '-f',
          'branch=main',
          '-f',
          'event=push',
          '-f',
          'status=success',
          '-F',
          'per_page=100'
        ],
        EXEC_OPTIONS
      )
    );
    if (!Array.isArray(response?.workflow_runs)) return null;
    for (const workflow of response.workflow_runs) {
      const base = workflow.head_sha;
      if (!SHA_PATTERN.test(base ?? '')) continue;
      try {
        run('git', ['merge-base', '--is-ancestor', base, head], EXEC_OPTIONS);
      } catch {
        continue;
      }
      return { base, head };
    }
  } catch {
    // API errors and incomplete history must not narrow checks.
  }
  return null;
}

/** Select affected vs full CI scope for a check mode ('lint' | 'test'). */
export function selectCiScope(mode, { eventName, repository, headRef }, run = execFileSync) {
  const canUseAffected = SCOPE_PREDICATES[mode];
  if (!canUseAffected) throw new Error(`Unknown CI scope mode: ${mode}`);
  if (eventName !== 'pull_request' || !headRef || headRef.startsWith('changeset-release/')) {
    return { scope: 'full' };
  }

  const baseline = successfulMainBaseline({ repository }, run);
  if (!baseline) return { scope: 'full' };

  try {
    const paths = run('git', ['diff', '--no-renames', '--name-only', '-z', baseline.base, baseline.head], EXEC_OPTIONS)
      .split('\0')
      .filter(Boolean);
    return canUseAffected(paths) ? { scope: 'affected', ...baseline } : { scope: 'full' };
  } catch {
    // Never silently omit checks if history or diff discovery fails.
    return { scope: 'full' };
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { scope, base, head } = selectCiScope(process.argv[2], {
    eventName: process.env.GITHUB_EVENT_NAME,
    repository: process.env.GITHUB_REPOSITORY,
    headRef: process.env.PR_HEAD_REF
  });
  console.log(scope === 'affected' ? `${scope} ${base} ${head}` : scope);
}
