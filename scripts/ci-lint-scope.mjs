import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Only narrow lint for site-only PRs with a verified successful main baseline. */
export function lintScope({ eventName, base, head }, git = execFileSync) {
  if (eventName !== 'pull_request' || !/^[a-f0-9]{40}$/.test(base ?? '') || !/^[a-f0-9]{40}$/.test(head ?? '')) {
    return 'full';
  }

  try {
    const options = { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] };
    if (git('git', ['rev-parse', 'HEAD'], options).trim() !== head) return 'full';
    git('git', ['merge-base', '--is-ancestor', base, head], options);
    const paths = git('git', ['diff', '--no-renames', '--name-only', '-z', base, head], options)
      .split('\0')
      .filter(Boolean);
    return paths.length > 0 && paths.every((path) => path.startsWith('apps/site/')) ? 'affected' : 'full';
  } catch {
    // Never silently omit checks if history or baseline discovery is unavailable.
    return 'full';
  }
}

/** Find a successful main CI run that is an ancestor of the checked-out commit. */
export function successfulMainBaseline({ eventName, repository }, run = execFileSync) {
  if (eventName !== 'pull_request' || !/^[\w.-]+\/[\w.-]+$/.test(repository ?? '')) return null;

  const options = { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] };
  try {
    const head = run('git', ['rev-parse', 'HEAD'], options).trim();
    if (!/^[a-f0-9]{40}$/.test(head)) return null;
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
        options
      )
    );
    for (const workflow of response.workflow_runs) {
      const base = workflow.head_sha;
      if (!/^[a-f0-9]{40}$/.test(base ?? '')) continue;
      try {
        run('git', ['merge-base', '--is-ancestor', base, head], options);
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

export function ciLintSelection({ eventName, repository }, run = execFileSync) {
  const baseline = successfulMainBaseline({ eventName, repository }, run);
  if (!baseline) return { scope: 'full' };
  const scope = lintScope({ eventName, ...baseline }, run);
  return scope === 'affected' ? { scope, ...baseline } : { scope: 'full' };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { scope, base, head } = ciLintSelection({
    eventName: process.env.GITHUB_EVENT_NAME,
    repository: process.env.GITHUB_REPOSITORY
  });
  console.log(scope === 'affected' ? `${scope} ${base} ${head}` : scope);
}
