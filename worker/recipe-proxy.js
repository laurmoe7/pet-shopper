// Recipe helper for Pet Shopper: a tiny Cloudflare Worker.
// A web page cannot read another website directly (the browser blocks it), so the app asks this Worker instead:
//   GET https://<your-worker>.workers.dev/?url=https://example.com/some-recipe
// It fetches that page and sends back only the recipe data the page gives to search engines (the JSON-LD scripts),
// which the app reads with recipe.js. It stores nothing and keeps no logs of its own.
// How to put it online: see worker/README.md.

const MAX_BYTES = 3 * 1024 * 1024;
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS', 'Access-Control-Allow-Headers': '*' };
// Only the app may use it (an open fetcher would be used by strangers and burn the free plan): the page's origin must be one of these,
// or one listed in ALLOWED_ORIGINS in wrangler.toml (comma-separated). A local test page (localhost) may too.
const ORIGINS = ['https://laurmoe7.github.io'];

function fromApp(request, env) {
  const origin = request.headers.get('Origin') || '';
  const list = ORIGINS.concat(String((env && env.ALLOWED_ORIGINS) || '').split(',').map((s) => s.trim()).filter(Boolean));
  return list.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

/** The rate-limit binding LIMIT (wrangler.toml): a connection gets a few requests a minute. Without the binding there is no limit. */
async function tooOften(request, env) {
  if (!env || !env.LIMIT) return false;
  try { return !(await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' })).success; } catch (e) { return false; }
}

function reply(body, status, type) {
  return new Response(body, { status, headers: Object.assign({ 'Content-Type': type || 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=600' }, CORS) });
}

/** Only public web addresses: http(s), no logins, no ports, no local or numeric hosts. */
function allowed(u) {
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
  if (u.username || u.password || u.port) return false;
  const h = u.hostname.toLowerCase();
  if (!h.includes('.') || h.endsWith('.local') || h.endsWith('.internal') || h === 'localhost') return false;
  if (/^[\d.]+$/.test(h) || h.includes(':')) return false;
  return true;
}

const MAX_HOPS = 5;
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (compatible; PetShopperRecipeHelper/1.0)', 'Accept': 'text/html,application/xhtml+xml' };

/**
 * Fetches the page, following redirects by hand so every hop is checked with the same rules (a public page must not be able to send
 * the helper on to a local or numeric address). @returns {Promise<Response|string>} The final answer, or why it stopped.
 */
async function fetchChecked(target) {
  let at = target;
  for (let hop = 0; hop <= MAX_HOPS; hop++) {
    let res;
    try { res = await fetch(at.href, { redirect: 'manual', headers: HEADERS, cf: { cacheTtl: 600 } }); } catch (e) { return 'unreachable'; }
    if (res.status < 300 || res.status > 399) return res;
    const where = res.headers.get('Location');
    if (!where) return res;
    try { at = new URL(where, at); } catch (e) { return 'not allowed'; }
    if (!allowed(at)) return 'not allowed';
  }
  return 'too many redirects';
}

/** Reads at most MAX_BYTES of the body and stops reading there (a huge page is never read whole). @returns {Promise<string>} */
async function readCapped(res) {
  if (!res.body) return '';
  const reader = res.body.getReader(), dec = new TextDecoder();
  let text = '', bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    const room = MAX_BYTES - bytes;
    const chunk = value.byteLength > room ? value.subarray(0, room) : value;
    bytes += chunk.byteLength;
    text += dec.decode(chunk, { stream: true });
    if (bytes >= MAX_BYTES) { try { await reader.cancel(); } catch (e) { /* already closed */ } break; }
  }
  return text + dec.decode();
}

/**
 * The page's JSON-LD script blocks, found by a plain scan (no regular expression over the whole page: one with `[^>]+` took ages on a page
 * full of `<script ` without a `>`).
 * @param {string} html @returns {string[]}
 */
function ldBlocks(html) {
  const low = html.toLowerCase(), out = [];
  let from = 0;
  for (;;) {
    const open = low.indexOf('<script', from);
    if (open < 0) break;
    const end = low.indexOf('>', open + 7);
    if (end < 0) break;
    const close = low.indexOf('</script', end);
    if (close < 0) break;
    const tag = low.slice(open + 7, Math.min(end, open + 2000));
    if (/type\s*=\s*["']?application\/ld\+json/.test(tag)) out.push(html.slice(open, close) + '</script>');
    from = close + 8;
  }
  return out;
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return reply(null, 204);
    if (request.method !== 'GET') return reply('GET only', 405);
    if (!fromApp(request, env)) return reply('Only the Fumufumu app may use this helper', 403);
    if (await tooOften(request, env)) return reply('Too many requests, try again in a minute', 429);
    let target;
    try { target = new URL(new URL(request.url).searchParams.get('url') || ''); } catch (e) { return reply('Give a recipe address: ?url=https://…', 400); }
    if (!allowed(target)) return reply('That address is not allowed', 400);
    const res = await fetchChecked(target);
    if (res === 'unreachable') return reply('Could not reach that page', 502);
    if (res === 'not allowed') return reply('That address is not allowed', 400);
    if (typeof res === 'string') return reply('That page sends you round in circles', 502);
    if (!res.ok) return reply('That page answered ' + res.status, 502);
    const type = res.headers.get('Content-Type') || '';
    if (!/html|xml|json/i.test(type)) return reply('That is not a web page', 415);
    const blocks = ldBlocks(await readCapped(res));
    return reply(blocks.join('\n') || '<!-- no recipe data -->', 200, 'text/plain; charset=utf-8');
  },
};

