// Creates a release: verifies the state, runs all checks, commits the built dist/ on a detached
// commit and tags it. Never pushes. Usage: node scripts/release.mjs <version> [--dry-run]
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const semver =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;

function fail(message) {
  console.error(`release: ${message}`);
  process.exit(1);
}

function run(command, args, options = {}) {
  return execFileSync(command, args, { cwd: root, encoding: 'utf8', ...options });
}

function git(...args) {
  return run('git', args).trim();
}

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const unknown = args.filter((arg) => arg.startsWith('-') && arg !== '--dry-run');
const positional = args.filter((arg) => !arg.startsWith('-'));
if (unknown.length > 0) fail(`unknown option ${unknown.join(', ')}`);
if (positional.length !== 1) fail('usage: npm run release -- <version> [--dry-run]');

const version = positional[0];
const tag = `v${version}`;
if (!semver.test(version)) fail(`"${version}" is not a SemVer version (e.g. 0.1.0)`);

if (git('status', '--porcelain') !== '') fail('working tree is not clean; commit or stash first');

const pkg = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
if (pkg.version !== version) {
  fail(`package.json version is ${pkg.version}, expected ${version}`);
}

const changelog = readFileSync(new URL('CHANGELOG.md', root), 'utf8');
const escaped = version.replace(/[.+]/g, '\\$&');
if (!new RegExp(`^## \\[${escaped}\\]`, 'm').test(changelog)) {
  fail(`CHANGELOG.md has no "## [${version}]" section`);
}

if (git('tag', '--list', tag) !== '') fail(`tag ${tag} already exists`);

let branch = '';
try {
  branch = git('symbolic-ref', '--short', '-q', 'HEAD');
} catch {
  fail('HEAD is detached; check out the branch to release from');
}

console.log(`release: checks passed for ${tag} on ${branch}; running npm run check`);
run('npm', ['run', 'check'], { stdio: 'inherit' });

if (dryRun) {
  console.log(
    `release: dry run for ${tag} finished, nothing written to Git. Without --dry-run it would:`,
  );
  console.log('  git switch --detach');
  console.log('  git add -f dist');
  console.log(`  git commit -m "release: ${tag}"`);
  console.log(`  git tag -a ${tag} -m "${tag}"`);
  console.log(`  git switch ${branch}`);
  process.exit(0);
}

git('switch', '--detach');
try {
  git('add', '-f', 'dist');
  git('commit', '-m', `release: ${tag}`);
  git('tag', '-a', tag, '-m', tag);
} finally {
  git('switch', branch);
}

console.log(`release: created tag ${tag} (with dist/) and switched back to ${branch}.`);
console.log('Push when ready:');
console.log(`  git push origin ${branch}`);
console.log(`  git push origin ${tag}`);
