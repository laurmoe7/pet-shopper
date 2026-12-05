// Which addresses the shell trusts, which it may hand to the browser, and how long to wait before loading the page again.
// Kept apart from main.js so the rules can be tested without Electron.
'use strict';

/**
 * The app's own pages: the same origin AND under the app's own folder (dev is /pet-shopper/, stable /pet-shopper/stable/).
 * Another Pages site on the same account shares the origin, so the origin alone is not enough.
 * @param {string} url The address to check. @param {string} appUrl The page the shell loads (ends in /).
 * @returns {boolean}
 */
function ours(url, appUrl) {
  try {
    const u = new URL(url), a = new URL(appUrl);
    if (u.origin !== a.origin) return false;
    const dir = a.pathname.endsWith('/') ? a.pathname : a.pathname.replace(/[^/]*$/, '');
    return u.pathname === dir.replace(/\/$/, '') || u.pathname.startsWith(dir);
  } catch (e) { return false; }
}

/** @param {string} url @returns {boolean} Whether the shell may open it in the player's browser: plain https only, no spaces, not too long. */
function externalOk(url) {
  if (typeof url !== 'string' || url.length > 2048 || /\s/.test(url)) return false;
  try { return new URL(url).protocol === 'https:'; } catch (e) { return false; }
}

/**
 * A simple rate limit: at most `max` yes answers in any `ms` window.
 * @param {number} max @param {number} ms @param {function(): number} [now]
 * @returns {function(): boolean} Call it before acting; false means wait.
 */
function limiter(max, ms, now) {
  const clock = now || Date.now;
  let times = [];
  return function () {
    const t = clock();
    times = times.filter((x) => t - x < ms);
    if (times.length >= max) return false;
    times.push(t);
    return true;
  };
}

/** @param {number} tries How many loads failed in a row (1 = the first). @returns {number} ms to wait before the next try: 2 s, 5 s, 15 s, 30 s, then every minute. */
function retryDelay(tries) {
  const steps = [2000, 5000, 15000, 30000, 60000];
  return steps[Math.max(0, Math.min(steps.length - 1, (tries | 0) - 1))];
}

module.exports = { ours, externalOk, limiter, retryDelay };
