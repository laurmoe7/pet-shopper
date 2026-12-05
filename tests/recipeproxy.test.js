'use strict';
// The recipe helper (worker/recipe-proxy.js): only the app may use it, each connection gets a few requests a minute, and only public web pages are fetched.
const test = require('node:test');
const assert = require('node:assert/strict');

const PAGE = '<html><head><script type="application/ld+json">{"@type":"Recipe","name":"Pancakes"}</script></head><body>hi</body></html>';
async function helper() { return (await import('../worker/recipe-proxy.js')).default; }
function req(url, origin) { return new Request('https://helper.test/?url=' + encodeURIComponent(url), { headers: origin ? { Origin: origin } : {} }); }
function fakeFetch(fn) {
  const real = globalThis.fetch;
  globalThis.fetch = async (href) => fn(href);
  return () => { globalThis.fetch = real; };
}
const okPage = (href) => { const r = new Response(PAGE, { status: 200, headers: { 'Content-Type': 'text/html' } }); Object.defineProperty(r, 'url', { value: href }); return r; };

test('only the app may use the helper: no origin or another website gets 403, the app and a configured origin get the recipe', async () => {
  const H = await helper(), restore = fakeFetch(okPage);
  try {
    assert.equal((await H.fetch(req('https://example.com/recipe'), {})).status, 403);
    assert.equal((await H.fetch(req('https://example.com/recipe', 'https://evil.example'), {})).status, 403);
    const res = await H.fetch(req('https://example.com/recipe', 'https://laurmoe7.github.io'), {});
    assert.equal(res.status, 200);
    assert.match(await res.text(), /Pancakes/);
    assert.equal((await H.fetch(req('https://example.com/recipe', 'https://preview.example'), { ALLOWED_ORIGINS: 'https://other.example, https://preview.example' })).status, 200);
    assert.equal((await H.fetch(req('https://example.com/recipe', 'http://localhost:8123'), {})).status, 200, 'a local test page may');
    assert.equal((await H.fetch(new Request('https://helper.test/', { method: 'OPTIONS' }), {})).status, 204, 'the browser\'s preflight needs no origin check');
  } finally { restore(); }
});

test('a connection that asks too often gets 429, and a local or numeric address is refused', async () => {
  const H = await helper(), restore = fakeFetch(okPage);
  try {
    const env = { LIMIT: { limit: async ({ key }) => ({ success: key !== '1.2.3.4' }) } };
    const busy = new Request('https://helper.test/?url=' + encodeURIComponent('https://example.com/r'), { headers: { Origin: 'https://laurmoe7.github.io', 'CF-Connecting-IP': '1.2.3.4' } });
    assert.equal((await H.fetch(busy, env)).status, 429);
    const fine = new Request('https://helper.test/?url=' + encodeURIComponent('https://example.com/r'), { headers: { Origin: 'https://laurmoe7.github.io', 'CF-Connecting-IP': '5.6.7.8' } });
    assert.equal((await H.fetch(fine, env)).status, 200);
    for (const bad of ['http://localhost/x', 'http://127.0.0.1/x', 'https://[::1]/x', 'ftp://example.com/x', 'https://user:pw@example.com/x', 'https://example.com:8080/x', 'https://box.internal/x']) {
      assert.equal((await H.fetch(req(bad, 'https://laurmoe7.github.io'), {})).status, 400, bad);
    }
  } finally { restore(); }
});

test('redirects are followed by hand and each hop is checked; a hop to a local or numeric address is refused', async () => {
  const H = await helper(), seen = [];
  const redirect = (to) => new Response(null, { status: 302, headers: { Location: to } });
  const restore = fakeFetch((href) => {
    seen.push(href);
    if (href === 'https://example.com/a') return redirect('/b');
    if (href === 'https://example.com/b') return redirect('https://recipes.example/final');
    if (href === 'https://recipes.example/final') return okPage(href);
    if (href === 'https://example.com/evil') return redirect('http://169.254.169.254/latest/meta-data');
    if (href === 'https://example.com/local') return redirect('http://localhost:8080/admin');
    if (href.startsWith('https://example.com/loop')) return redirect('/loop' + (seen.length));
    throw new Error('fetched ' + href);
  });
  try {
    const ok = await H.fetch(req('https://example.com/a', 'https://laurmoe7.github.io'), {});
    assert.equal(ok.status, 200);
    assert.match(await ok.text(), /Pancakes/);
    assert.deepEqual(seen, ['https://example.com/a', 'https://example.com/b', 'https://recipes.example/final']);
    seen.length = 0;
    assert.equal((await H.fetch(req('https://example.com/evil', 'https://laurmoe7.github.io'), {})).status, 400);
    assert.equal((await H.fetch(req('https://example.com/local', 'https://laurmoe7.github.io'), {})).status, 400);
    assert.ok(!seen.some((h) => /169\.254|localhost/.test(h)), 'the bad hop was never fetched');
    assert.equal((await H.fetch(req('https://example.com/loop', 'https://laurmoe7.github.io'), {})).status, 502);
  } finally { restore(); }
});

test('a huge page is read only up to the limit, and a page full of unclosed script tags is scanned quickly', async () => {
  const H = await helper(), MAX_BYTES = 3 * 1024 * 1024;   // (MAX_BYTES in the helper)
  const asPage = (href, body) => { const r = new Response(body, { status: 200, headers: { 'Content-Type': 'text/html' } }); Object.defineProperty(r, 'url', { value: href }); return r; };
  let pulled = 0;
  const chunk = new TextEncoder().encode(PAGE + 'x'.repeat(64 * 1024));
  let restore = fakeFetch((href) => asPage(href, new ReadableStream({ pull(c) { pulled += chunk.byteLength; c.enqueue(chunk); } })));   // a page that never ends
  try {
    const res = await H.fetch(req('https://example.com/huge', 'https://laurmoe7.github.io'), {});
    assert.equal(res.status, 200);
    assert.match(await res.text(), /Pancakes/);
    assert.ok(pulled < MAX_BYTES + 4 * chunk.byteLength, 'stopped reading near the limit: ' + pulled);
  } finally { restore(); }
  let body = '<script '.repeat(300000) + 'type="application/ld+json"';
  restore = fakeFetch((href) => asPage(href, body));
  try {
    const t0 = Date.now();
    const res = await H.fetch(req('https://example.com/nasty', 'https://laurmoe7.github.io'), {});
    assert.equal(await res.text(), '<!-- no recipe data -->');
    assert.ok(Date.now() - t0 < 1500, 'took ' + (Date.now() - t0) + ' ms');
    body = '<SCRIPT TYPE=application/ld+json>{"a":1}</SCRIPT><script>x</script><script type="application/ld+json" id=b>{"b":2}</script>';
    assert.equal(await (await H.fetch(req('https://example.com/two', 'https://laurmoe7.github.io'), {})).text(),
      '<SCRIPT TYPE=application/ld+json>{"a":1}</script>\n<script type="application/ld+json" id=b>{"b":2}</script>');
  } finally { restore(); }
});
