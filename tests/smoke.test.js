'use strict';
// Boots the real page in Chromium and uses it like a player: adds an item, ticks it off, opens every dock sheet, Options and Developer tools, swaps to the to-do
// list, and checks that no script threw. The other tests only parse the page scripts, so a helper renamed in one file and still called from another only
// showed on the phone; here it fails. Needs Playwright (the Pages workflow installs it; locally `npm i --no-save playwright`); without it the test is skipped.
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const root = path.join(__dirname, '..');
function playwright() {
  try { return require('playwright'); } catch (e) { /* not installed here */ }
  try { return require(path.join(execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(), 'playwright')); } catch (e) { return null; }
}
const pw = playwright();

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };
/** Serves the repository's files, like Pages does (a file:// page has no localStorage in Chromium). */
function serve() {
  const server = http.createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((ok) => server.listen(0, '127.0.0.1', () => ok({ server, base: 'http://127.0.0.1:' + server.address().port })));
}

test('the page boots and works in Chromium', { skip: !pw && 'Playwright is not installed', timeout: 90000 }, async () => {
  const { server, base } = await serve();
  const browser = await pw.chromium.launch();
  const errors = [];   // uncaught errors and console errors from the page's own files
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2 });
    page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
    page.on('console', (m) => {
      if (m.type() !== 'error') return;
      const url = m.location().url || '';
      if (/Failed to load resource/.test(m.text()) && !url.startsWith(base)) return;   // fonts from Google do not load in a sandbox
      errors.push('console: ' + m.text() + (url ? ' (' + url.replace(base, '') + ')' : ''));
    });
    await page.goto(base + '/index.html');
    // the loading card goes once the scripts have built the page (over http there is no service worker to wait for)
    await page.waitForSelector('#boot', { state: 'detached', timeout: 20000 });
    assert.equal(await page.evaluate(() => document.documentElement.classList.contains('booting')), false);
    assert.equal(await page.evaluate(() => Errors.fresh.length), 0, 'errors while starting: ' + await page.evaluate(() => Errors.text()));
    assert.equal(await page.evaluate(() => typeof BUILD), 'string');

    // the core loop: add an item, then tick it off and he eats it
    const before = await page.locator('#todo .item').count();
    await page.fill('#addInput', 'smoke apples');
    await page.press('#addInput', 'Enter');
    const row = page.locator('#todo .item', { hasText: 'smoke apples' });
    await row.waitFor({ timeout: 5000 });
    assert.equal(await page.locator('#todo .item').count(), before + 1);
    await row.locator('.check').click();
    await page.locator('#done .item', { hasText: 'smoke apples' }).waitFor({ timeout: 8000 });

    // every dock button opens its sheet; Options opens Developer tools
    for (const [btn, sheet] of [['dressBtn', 'dressSheet'], ['roomBtn', 'roomSheet'], ['calBtn', 'calSheet'], ['profileBtn', 'profileSheet'], ['optionsBtn', 'optionsSheet']]) {
      await page.click('#' + btn);
      await page.waitForSelector('#' + sheet + '[open]', { timeout: 5000 });
      if (sheet === 'optionsSheet') {
        assert.match(await page.textContent('#buildLabel'), /^Build \d+$/);
        await page.click('#devBtn');
        await page.waitForSelector('#devSheet[open]', { timeout: 5000 });
        assert.equal((await page.textContent('#devErrorList')).trim(), 'None.');
      }
      await page.evaluate(() => closeSheets());
    }
    // the dressing room drew its species tiles when it opened
    assert.ok(await page.evaluate(() => document.querySelectorAll('#speciesGrid .pet.mini').length) > 10);

    // the to-do list and back (once he has finished eating: switchList waits for that)
    await page.waitForFunction(() => pending === 0, null, { timeout: 15000 });
    await page.evaluate(() => switchList());
    await page.waitForFunction(() => isTodo(), null, { timeout: 5000 });
    await page.evaluate(() => switchList());
    await page.waitForFunction(() => !isTodo(), null, { timeout: 5000 });

    // trying on a Shop pack is only for a look: his own outfit is back after the dressing room closes, and also when the app is closed in the middle of it
    const own = await page.evaluate(() => { L.toggleWorn(state.pet.outfit, 'hat', 'tophat'); save(); return JSON.stringify(state.pet.outfit); });
    const outfitNow = () => page.evaluate(() => JSON.stringify(state.pet.outfit));
    await page.evaluate(() => { document.getElementById('shopBtn').click(); tryPack(SHOP_PACKS[0].id); });
    assert.notEqual(await outfitNow(), own);
    await page.evaluate(() => dressSheet.close());
    await page.waitForFunction((o) => JSON.stringify(state.pet.outfit) === o, own, { timeout: 5000 });
    await page.evaluate(() => { document.getElementById('shopBtn').click(); tryPack(SHOP_PACKS[0].id); });
    await page.reload();
    await page.waitForSelector('#boot', { state: 'detached', timeout: 20000 });
    assert.equal(await outfitNow(), own);
    assert.equal(await page.evaluate(() => localStorage.getItem('nibble-tryon')), null);

    // the error catcher (index.html) keeps an uncaught error for Developer tools, and Clear empties it
    await page.evaluate(() => setTimeout(() => { smokeTestMissingFunction(); }, 0));
    await page.waitForFunction(() => Errors.fresh.length === 1, null, { timeout: 5000 });
    const kept = await page.evaluate(() => Errors.list());
    assert.equal(kept.length, 1);
    assert.match(kept[0].m, /smokeTestMissingFunction/);
    assert.equal(kept[0].b, await page.evaluate(() => BUILD));
    await page.click('#optionsBtn');
    assert.match(await page.textContent('#buildLabel'), /^Build \d+ · 1 error$/);
    await page.click('#devBtn');
    assert.match(await page.textContent('#devErrorList'), /smokeTestMissingFunction/);
    await page.click('#devErrClear');
    assert.equal((await page.textContent('#devErrorList')).trim(), 'None.');
    assert.equal(await page.evaluate(() => Errors.list().length), 0);
    errors.splice(errors.findIndex((e) => /smokeTestMissingFunction/.test(e)), 1);   // (that one was meant)

    // leaving a household while its sync is on the way: the late answer must not put you back in
    assert.equal(await page.evaluate(async () => {
      const realApi = accountApi, oldCode = account.code;
      let answer;
      window.accountApi = () => new Promise((ok) => { answer = ok; });
      account.code = 'TESTC-ODETE-STCOD-ETEST-CODEX'; house.in = true; house.me = 'm1';
      const busy = houseSyncNow();
      houseGone();
      answer({ ok: true, status: 200, json: { members: [{ id: 'm1', name: 'Me', me: true, owner: true }], owner: true, invite: 'X', doc: null } });
      await busy;
      const inAgain = house.in;
      window.accountApi = realApi; account.code = oldCode;
      return inAgain;
    }), false);

    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    server.close();
  }
});

test('in Dutch the page is translated, but never what the player typed; in the Shop he talks in its own speech box', { skip: !pw && 'Playwright is not installed', timeout: 60000 }, async () => {
  const { server, base } = await serve();
  const browser = await pw.chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 780 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.addInitScript(() => localStorage.setItem('nibble-lang', 'nl'));
    await page.goto(base + '/index.html');
    await page.waitForSelector('#boot', { state: 'detached', timeout: 20000 });
    // "Fish" and "Halo" have Dutch entries (Vis, Aureool) because the game uses those words itself
    assert.equal(await page.evaluate(() => T('Fish')), 'Vis');
    await page.evaluate(() => {
      state.player.name = 'Fish';
      addPlan('Fish', todayKey());
      L.recordFavourite(state.pet, { text: 'Fish', emoji: '🐟', cat: 'protein' }, new Date());
      L.recordFavourite(state.pet, { text: 'Halo', emoji: '🐟', cat: 'protein' }, new Date());
      L.toggleWorn(state.pet.outfit, 'hat', 'tophat');
      L.saveOutfit(state.pet.closet, 'Halo', state.pet.outfit, 'o1');
      renderFavourites(); renderCloset(); showProfile(); showRecipe('Soup', [{ name: 'Fish', qty: '2' }]);
      $('calBtn').click();
    });
    await page.waitForTimeout(200);   // (the translation follows the page's changes)
    const said = await page.evaluate(() => {
      const t = (sel) => document.querySelector(sel).textContent.trim();
      return [t('#calList .cal-text'), t('.pod-name'), t('.fav-name'), t('#closetGrid .closet-label'), t('#profileNameText'), t('#profileHello'), t('#recipeList label > span')];
    });
    assert.deepEqual(said, ['Fish', 'Fish', 'Halo', 'Halo', 'Fish', 'Hoi, Fish!', 'Fish']);
    // the note after an ingredient is the app's own and is translated
    assert.equal(await page.evaluate(() => { const s = document.createElement('span'); recipeLabel(s, 'Fish', ' (optional)'); document.body.append(s); return new Promise((ok) => setTimeout(() => { const t = s.textContent; s.remove(); ok(t); }, 50)); }), 'Fish (optioneel)');

    // the Shop hides him behind its counter: his own words go in the Shop's box and no bubble floats over the page
    await page.evaluate(() => { closeSheets(); $('shopBtn').click(); say('achoo!', 400); });
    assert.match(await page.textContent('#shopNote'), /hatsjoe/i);
    assert.equal(await page.evaluate(() => shopSheet.contains(bubble) && !bubble.hidden), false);
    await page.waitForFunction(() => !/hatsjoe/i.test(document.getElementById('shopNote').textContent), null, { timeout: 5000 });
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    server.close();
  }
});
