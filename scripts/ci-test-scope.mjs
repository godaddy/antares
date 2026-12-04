import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { successfulMainBaseline } from './ci-lint-scope.mjs';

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

/** Release PRs and unverified or shared changes must run every test. */
export function ciTestSelection({ eventName, repository, headRef }, run = execFileSync) {
  if (eventName !== 'pull_request' || !headRef || headRef.startsWith('changeset-release/')) return { scope: 'full' };
  const baseline = successfulMainBaseline({ eventName, repository }, run);
  if (!baseline) return { scope: 'full' };

  try {
    const options = { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] };
    const paths = run('git', ['diff', '--no-renames', '--name-only', '-z', baseline.base, baseline.head], options)
      .split('\0')
      .filter(Boolean);
    return canUseAffectedTests(paths) ? { scope: 'affected', ...baseline } : { scope: 'full' };
  } catch {
    return { scope: 'full' };
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { scope, base, head } = ciTestSelection({
    eventName: process.env.GITHUB_EVENT_NAME,
    repository: process.env.GITHUB_REPOSITORY,
    headRef: process.env.PR_HEAD_REF
  });
  console.log(scope === 'affected' ? `${scope} ${base} ${head}` : scope);
}
