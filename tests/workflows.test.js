'use strict';
// The GitHub workflows: the release ones build without write access and without the token left in .git/config, only a small publish
// job may write; the Android build uses its lockfile; the stable release uploads before it deletes; the site only publishes tested commits.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const wf = (name) => fs.readFileSync(path.join(__dirname, '../.github/workflows', name), 'utf8');
/** The text of one job (from its name to the next job). */
function job(text, name) {
  const at = text.indexOf('\n  ' + name + ':\n');
  assert.ok(at >= 0, 'no job ' + name);
  const rest = text.slice(at + 1), next = rest.slice(3).search(/\n {2}[a-z-]+:\n/);
  return next < 0 ? rest : rest.slice(0, next + 3);
}

for (const [file, build] of [['desktop.yml', 'windows'], ['desktop-stable.yml', 'windows'], ['android.yml', 'apk']]) {
  test(file + ': the build has read access only and keeps no token; only the publish job writes', () => {
    const t = wf(file);
    assert.match(t, /^permissions:\n {2}contents: read\n/m);
    const b = job(t, build), p = job(t, 'publish');
    assert.doesNotMatch(b, /contents: write/);
    assert.doesNotMatch(b, /GITHUB_TOKEN/);
    assert.match(b, /persist-credentials: false/);
    assert.match(p, /permissions:\n\s+contents: write/);
    assert.doesNotMatch(p, /actions\/checkout/, 'the publish job runs no code from the repository');
    assert.match(p, /needs: /);
  });
}

test('the Android build installs exactly what its lockfile says (Capacitor 9, Node 24, JDK 21)', () => {
  assert.match(wf('android.yml'), /npm ci/);
  assert.doesNotMatch(wf('android.yml'), /npm install/);
  const lock = require('../android/package-lock.json');
  const pkg = require('../android/package.json');
  for (const name of Object.keys(pkg.dependencies)) {
    const v = lock.packages['node_modules/' + name].version;
    if (name.startsWith('@capacitor/')) assert.match(v, /^9\./, name + ' ' + v);
  }
  assert.match(wf('android.yml'), /node-version: 24/);
  assert.match(wf('android.yml'), /java-version: 21/);
});

test('the stable release gets the new installer before the old ones are deleted, and stays a pre-release', () => {
  const t = job(wf('desktop-stable.yml'), 'publish');
  assert.ok(t.indexOf('gh release upload stable') < t.indexOf('delete-asset'));
  assert.match(t, /gh release edit stable --prerelease/);
});

test('the site publishes only the commits tested in the same run, for both branches', () => {
  const t = wf('pages.yml'), d = job(t, 'deploy');
  assert.match(d, /needs: \[test, other\]/);
  assert.match(d, /ref: \$\{\{ needs\.other\.outputs\.main \}\}/);
  assert.match(d, /git archive "\$STABLE"/);
  assert.doesNotMatch(d, /origin\/stable/);
  assert.match(job(t, 'other'), /npm test/);
});

test('a failed publish can be rerun: the upload is named per attempt, every publish step asks for that name, and only the last one may fail the job', () => {
  const steps = job(wf('pages.yml'), 'deploy').split(/\n {6}- /).slice(1);
  const name = 'github-pages-${{ github.run_attempt }}';
  const up = steps.filter((s) => s.includes('actions/upload-pages-artifact@')), out = steps.filter((s) => s.includes('actions/deploy-pages@'));
  assert.equal(up.length, 1);
  assert.ok(up[0].split('\n').includes('          name: ' + name));
  assert.equal(out.length, 2);
  for (const s of out) assert.ok(s.split('\n').includes('          artifact_name: ' + name), s);
  assert.match(out[0], /^id: deployment\n {8}continue-on-error: true\n/);
  assert.match(out[1], /if: steps\.deployment\.outcome == 'failure'/);
  assert.doesNotMatch(out[1], /continue-on-error/);
});
