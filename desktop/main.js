// Fumu on your desktop (Windows first): a small transparent window that is always on top and shows the
// real app in "pet only" mode, a tray icon, and the whole app in a bigger window when you open your list.
// The app itself is loaded from the web (so a big push updates it), see NIBBLE_URL below.
'use strict';
const { app, BrowserWindow, Tray, Menu, ipcMain, screen, nativeImage, shell, session, clipboard, globalShortcut, powerMonitor } = require('electron');
const path = require('path');
const fs = require('fs');
const place = require('./place.js');
const weatherPlace = require('./weather-place.js');
const windows = require('./windows.js');
const keys = require('./keys.js');
const privacy = require('./privacy.js');
const programs = require('./programs.js');
const createPanel = require('./panel-main.js');
const urls = require('./urls.js');

const CHANNEL = require('./channel.js').pick(require('./package.json'));   // dev (follows main) or stable (follows only what was promoted)
const APP_URL = process.env.NIBBLE_URL || CHANNEL.url;
const PET_SIZE = { width: 320, height: 250 };
const LIST_SIZE = { width: 440, height: 780 };
const LOG = !!process.env.NIBBLE_LOG;
// Clicks pass through the transparent parts only where Electron can forward the pointer to the page (Windows, macOS).
// NIBBLE_NO_THROUGH=1 turns click-through off, for testing on other systems.
const THROUGH = !process.env.NIBBLE_NO_THROUGH;
const log = (...a) => { if (LOG) console.log('[desk]', ...a); };

if (!app.requestSingleInstanceLock()) { app.quit(); } else { start(); }

function start() {
  let peekRest = null, displaced = false, perch = null, perchTimer = null, updateReady = false, win = null, tray = null, quitting = false, mode = 'pet', petBounds = null, dragFrom = null, shown = false;
  const prefsFile = () => path.join(app.getPath('userData'), 'window.json');
  let prefs = { alertStyle: 'auto', x: null, y: null, onTop: true, aboveFull: false, clickThrough: false, size: 'normal', roam: true, remind: true, hotkeys: true, idle: true, perch: false, hideToy: false, hideCushion: false, awareness: 2, petName: 'Fumu', bubbles: true, clouds: true, sparkles: true, backdrop: false, deskMode: 'room', toyRoam: true, mute: false, volume: 100, ambient: true, swipeLeft: 'done', swipeRight: 'away', swipeUp: 'snooze', swipeDown: 'snooze', moveNormal: 'normal', moveFull: 'still', chatNormal: 'normal', chatFull: 'normal', talkNormal: 'normal', talkFull: 'rare', standStill: false, standStillFull: true, celebBirthday: true, celebChristmas: true, celebHalloween: true, celebNewYear: true, celebEaster: true, celebKingsDay: true, celebScreen: true, myGames: {}, keys: null };
  prefs.weather = null;   // the weather setting ({on, lat, lon, place}); null until the player or the page sets it (the page then hands over what Options already had)
  const DEFAULTS = Object.assign({}, prefs);
  const SWIPE_ACTIONS = ['done', 'snooze', 'away', 'none'];   // what a swipe on an alert card can do (Done or copy, in 10 minutes, put away, nothing)
  let savedPrefs = {};
  try { savedPrefs = JSON.parse(fs.readFileSync(prefsFile(), 'utf8')) || {}; prefs = Object.assign(prefs, savedPrefs); } catch (e) { /* first run */ }
  // room mode (his room shows, he stays in it) or wander mode (no room or cushion, he walks about the desktop): new installs start in his room; an older save keeps what it had (a room background: room mode)
  // the sound switch became a volume slider: an old mute is a volume of zero
  if (typeof savedPrefs.volume !== 'number') prefs.volume = savedPrefs.mute ? 0 : 100;
  prefs.volume = Math.max(0, Math.min(100, Math.round(+prefs.volume) || 0));
  prefs.weather = weatherPlace.clean(prefs.weather);
  ['Left', 'Right', 'Up', 'Down'].forEach((d) => { if (!SWIPE_ACTIONS.includes(prefs['swipe' + d])) prefs['swipe' + d] = DEFAULTS['swipe' + d]; });   // (what each swipe direction does on an alert card)
  if (prefs.deskMode !== 'room' && prefs.deskMode !== 'wander') prefs.deskMode = Object.keys(savedPrefs).length && !savedPrefs.backdrop ? 'wander' : 'room';
  prefs.keys = keys.clean(prefs.keys);
  prefs.awareness = privacy.clean(prefs.awareness);
  prefs.petName = typeof prefs.petName === 'string' && prefs.petName.trim() ? prefs.petName.trim().slice(0, 16) : 'Fumu';
  if (prefs.chat === false) { prefs.chatNormal = 'off'; prefs.chatFull = 'off'; }   // the old on/off switch for his comments
  delete prefs.chat;
  // the one theme shared by the whole app, Mini Fumu and this settings window (id alertStyle, kept under that name): auto, light, dark, sweet, quest2, osrs, bonfire
  const THEMES = ['auto', 'light', 'dark', 'sweet', 'quest2', 'osrs', 'bonfire'];
  const OLD_THEMES = { quest: 'quest2', paper: 'light', night: 'dark', cool: 'light', scribble: 'light', classic: 'dark' };   // the paper, night, cool, scribble and classic looks are gone
  prefs.alertStyle = OLD_THEMES[prefs.alertStyle] || prefs.alertStyle;
  if (!THEMES.includes(prefs.alertStyle)) prefs.alertStyle = 'auto';
  prefs.chatNormal = privacy.cleanChat(prefs.chatNormal, 'normal'); prefs.chatFull = privacy.cleanChat(prefs.chatFull, 'normal');
  prefs.talkNormal = privacy.cleanChat(prefs.talkNormal, 'normal'); prefs.talkFull = privacy.cleanChat(prefs.talkFull, 'rare');
  // the old switches (wander, nap, stand still) became two movement choices
  if (!prefs.moveSaved) {
    prefs.moveNormal = prefs.standStill || prefs.roam === false ? 'still' : 'normal';
    prefs.moveFull = prefs.standStillFull === false && prefs.roam !== false ? 'normal' : 'still';
    prefs.moveSaved = true;
  }
  prefs.moveNormal = privacy.cleanMove(prefs.moveNormal, 'normal'); prefs.moveFull = privacy.cleanMove(prefs.moveFull, 'still');
  if (!prefs.myGames || typeof prefs.myGames !== 'object' || Array.isArray(prefs.myGames)) prefs.myGames = {};
  // written to a side file and then renamed over window.json, so a crash or power cut mid-write never leaves half a file (which would lose every setting)
  const savePrefs = () => {
    const file = prefsFile(), tmp = file + '.tmp';
    try { fs.writeFileSync(tmp, JSON.stringify(prefs)); fs.renameSync(tmp, file); } catch (e) { try { fs.unlinkSync(tmp); } catch (e2) { /* ignore */ } }
  };
  const areas = () => screen.getAllDisplays().map((d) => d.workArea);
  const here = () => screen.getDisplayMatching(win.getBounds()).workArea;
  // Fumu's size is a zoom of the page (the window grows with it), so the drawing is never scaled by hand
  const zoom = () => place.sizeFactor(prefs.size);
  const petSize = () => ({ width: Math.round(PET_SIZE.width * zoom()), height: Math.round(PET_SIZE.height * zoom()) });
  const applyZoom = () => { if (win) win.webContents.setZoomFactor(mode === 'pet' ? zoom() : 1); };
  // on top of other windows; with "above full-screen apps" it also floats over a full-screen window (not exclusive-mode games)
  const applyTop = () => {
    if (!win || mode !== 'pet') return;
    win.setAlwaysOnTop(prefs.onTop, prefs.onTop && prefs.aboveFull ? 'screen-saver' : 'floating');
    if (prefs.onTop && prefs.aboveFull) win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true, skipTransformProcessType: true });
    else win.setVisibleOnAllWorkspaces(false);
  };
  const wanderMode = () => prefs.deskMode === 'wander';
  const toyRoamOn = () => wanderMode() && prefs.toyRoam;   // (the toy only leaves his room in wander mode)
  const publicPrefs = () => ({ deskMode: prefs.deskMode, alertStyle: prefs.alertStyle, clickThrough: prefs.clickThrough, moveNormal: prefs.moveNormal, moveFull: prefs.moveFull, remind: prefs.remind, size: prefs.size, perch: wanderMode() && prefs.perch && windows.available() && privacy.allows(prefs.awareness, 'perch'), awareness: prefs.awareness, chatNormal: prefs.chatNormal, chatFull: prefs.chatFull, talkNormal: prefs.talkNormal, talkFull: prefs.talkFull, hideToy: prefs.hideToy, hideCushion: wanderMode() || prefs.hideCushion, volume: prefs.volume, ambient: prefs.ambient, swipeLeft: prefs.swipeLeft, swipeRight: prefs.swipeRight, swipeUp: prefs.swipeUp, swipeDown: prefs.swipeDown, bubbles: prefs.bubbles, clouds: prefs.clouds, sparkles: prefs.sparkles, backdrop: !wanderMode(), toyRoam: toyRoamOn(), celebBirthday: prefs.celebBirthday, celebChristmas: prefs.celebChristmas, celebHalloween: prefs.celebHalloween, celebNewYear: prefs.celebNewYear, celebEaster: prefs.celebEaster, celebKingsDay: prefs.celebKingsDay, celebScreen: prefs.celebScreen, weather: prefs.weather });
  const sendPrefs = () => { if (win) win.webContents.send('desk:prefs', publicPrefs()); panel.push(); };
  // moves the window smoothly (walking, peeking round the screen edge); anything that takes hold of it stops the move
  let tween = null;
  function stopTween() { if (tween) { clearInterval(tween.timer); const done = tween.done; tween = null; done(false); } }
  function glide(to, ms, lift) {
    stopTween();
    return new Promise((resolve) => {
      if (!win || mode !== 'pet') { resolve(false); return; }
      const from = win.getBounds(), t0 = Date.now();
      const timer = setInterval(() => {
        if (!win) { stopTween(); return; }
        const t = Math.min(1, (Date.now() - t0) / Math.max(1, ms));
        win.setBounds(lift ? place.arcAt(from, to, t, lift) : place.tweenAt(from, to, t));
        if (t >= 1) { clearInterval(timer); tween = null; resolve(true); }
      }, 8);
      tween = { timer, done: resolve };
    });
  }
  /** The bed springs back to `to`: it hops across in a few bounces that get smaller, and rocks a little past the spot before settling on it. */
  function springBack(to, ms) {
    stopTween();
    return new Promise((resolve) => {
      if (!win || mode !== 'pet') { resolve(false); return; }
      const from = win.getBounds(), t0 = Date.now(), dist = Math.hypot(to.x - from.x, to.y - from.y);
      const H = Math.max(40, Math.min(150, dist * 0.22)), HOPS = dist > 500 ? 4 : 3;
      let lastHop = 0;
      const c = Math.min(1.7, 450 / Math.max(1, Math.abs(to.x - from.x)));   // (how far it rocks past: about 10% of a short way, never more than about 25 px of a long one)
      const timer = setInterval(() => {
        if (!win) { stopTween(); return; }
        const t = Math.min(1, (Date.now() - t0) / Math.max(1, ms));
        const u = t - 1, sx = t >= 1 ? 1 : 1 + (c + 1) * u * u * u + c * u * u;   // travels steadily and rocks a little past the spot at the end, then back
        const base = t, hop = Math.abs(Math.sin(Math.PI * HOPS * t)) * Math.pow(1 - t, 1.4) * H;   // each hop lower than the one before
        win.setBounds({ x: Math.round(from.x + (to.x - from.x) * sx), y: Math.round(from.y + (to.y - from.y) * base - (t >= 1 ? 0 : hop)), width: from.width, height: from.height });
        const k = Math.floor(HOPS * t);   // another landing: a soft bounce sound
        if (k > lastHop && t < 0.97) { lastHop = k; win.webContents.send('desk:bounce', Math.max(.25, .7 * (1 - t)), ''); }
        if (t >= 1) { clearInterval(timer); tween = null; win.webContents.send('desk:bounce', .2, ''); resolve(true); }
      }, 8);
      tween = { timer, done: resolve };
    });
  }
  // his resting place also keeps the screen it is on and whether he sits on the floor, so a screen that changes size moves him with it
  function restHere() {
    const b = win.getBounds(), d = screen.getDisplayMatching(b);
    prefs.x = b.x; prefs.y = b.y; prefs.screen = Object.assign({ id: d.id }, d.bounds); prefs.floor = b.y >= lowestY(d, b) - 6;
    displaced = false; savePrefs();
  }

  // ---------- sitting on other windows (a switch in the menu, off by default; Windows only) ----------
  // `perch` is {id, dx}: the window he sits on and how far across it he is. While it is set he rides along when that window
  // moves and drops to the floor when it closes, is covered or minimized. His own resting place (prefs.x/y) is not changed.
  const PERCH_TICK = 250;
  const frames = () => windows.list().map((w) => Object.assign({ id: w.id }, screen.screenToDipRect(null, { x: w.x, y: w.y, width: w.width, height: w.height })));
  const perchesNow = () => place.perches(frames(), areas(), petSize().height * 0.6);
  function tellPerched() { if (win) win.webContents.send('desk:perched', !!perch); }
  function stopFollow() { if (perchTimer) { clearInterval(perchTimer); perchTimer = null; } }
  let perchOrigin = null;   // where he stood before he hopped up: he runs back there when he gets off
  function leavePerch() { if (!perch) return; perch = null; perchOrigin = null; stopFollow(); tellPerched(); }
  function startFollow() { stopFollow(); perchTimer = setInterval(followPerch, PERCH_TICK); }
  function sitOn(seg, rect) { perch = { id: seg.id, dx: win.getBounds().x - rect.x, last: { x: rect.x, y: rect.y } }; startFollow(); tellPerched(); }
  function followPerch() {
    if (!win || !perch || tween || dragFrom || mode !== 'pet') return;
    const all = frames(), r = all.find((f) => f.id === perch.id);
    const b = win.getBounds(), cx = b.x + b.width / 2;
    const seg = r && place.perches(all, areas(), petSize().height * 0.6).find((s) => s.id === perch.id && cx >= s.x1 - 30 && cx <= s.x2 + 30);
    if (!seg) { knockOff(); return; }   // the window closed or went away: he falls too
    // the window he sits on was moved: he does not ride along, he falls off, bounces once on the ground and runs back
    if (perch.last && (Math.abs(r.x - perch.last.x) > 2 || Math.abs(r.y - perch.last.y) > 2)) { knockOff(); return; }
    perch.last = { x: r.x, y: r.y };
    const to = place.perchBounds({ x: r.x + perch.dx, y: b.y, width: b.width, height: b.height }, seg);
    if (to.x !== b.x || to.y !== b.y) win.setBounds(to);
  }
  /** The window he sits on was moved: he drops with the flap of arms, bounces once on the ground, then runs back to where he was before. */
  function knockOff() {
    const home = perchOrigin ? place.within(perchOrigin, here()) : null;
    leavePerch();
    if (!win || mode !== 'pet') return;
    const b = win.getBounds();
    // he drops with a flap of arms, bounces a few times, and now and then spins round and lands on his head; "Ow! I'm okay"
    const head = Math.random() < 0.4;
    throwWindow(head ? (Math.random() < 0.5 ? 140 : -140) : 0, head ? -200 : 0, home || b, false, { maxBounces: 3, noSpin: !head, head, ouch: true });
  }
  async function fall() {
    const origin = perchOrigin;
    leavePerch();
    if (!win || mode !== 'pet') return;
    const fallMs = 1000;   // a slow fall: he waves his arms on the way down (the page shows that while "fall" is on)
    if (!origin) { win.webContents.send('desk:fall', true); const ok = await glide(place.floorBounds(win.getBounds(), here()), fallMs); if (win) win.webContents.send('desk:fall', false); if (ok) restHere(); return; }
    // off the window and back to where he was before: he drops straight down first, then runs along (the page shows his feet running)
    const b = win.getBounds(), back = place.within(origin, here());
    win.webContents.send('desk:fall', true);
    const landedOk = await glide({ x: b.x, y: back.y, width: b.width, height: b.height }, fallMs);
    if (win) win.webContents.send('desk:fall', false);
    if (!landedOk) return;
    if (Math.abs(back.x - b.x) > 20) {
      win.webContents.send('desk:run', back.x > b.x ? 1 : -1);
      const ok = await glide(back, Math.max(500, Math.min(2200, Math.abs(back.x - b.x) * 2)) * (drowsy ? 3 : 1));
      if (win) win.webContents.send('desk:run', 0);
      if (!ok) return;
    }
    restHere();
  }

  // where his visible body is inside the window (the page measures it, in page pixels: left, top, right, and the bottom of his cushion), so he
  // meets the edges of the screen and the top of the taskbar with HIM, not with the empty space round him
  let bodyBox = null;
  ipcMain.on('desk:body', (_e, box) => {
    if (Array.isArray(box) && box.length === 4 && box.every((n) => typeof n === 'number' && isFinite(n) && n >= 0 && n < 4000) && box[2] > box[0] && box[3] > box[1]) {
      const first = !bodyBox; bodyBox = box;
      // a spot saved by an older version has no screen yet: it is learned now, while he still stands on it
      if (first && win && mode === 'pet' && !prefs.screen && prefs.x !== null && !displaced) { const b = win.getBounds(); if (b.x === prefs.x && b.y === prefs.y) restHere(); }
    }
  });
  /** @returns {{l:number,t:number,r:number,b:number}} How far his body is in from each side of a window of size `b` (b = how far its lowest part is from the top). */
  function bodyIn(b) {
    const z = zoom();
    if (!bodyBox) return { l: -Math.round(b.width * 0.14), t: -Math.round(b.height * 0.3), r: -Math.round(b.width * 0.14), b: b.height + place.MARGIN / 2 };   // (not told yet: the old guess)
    return { l: bodyBox[0] * z, t: bodyBox[1] * z, r: bodyBox[2] * z, b: bodyBox[3] * z + 3 };
  }
  /** @returns {number} The lowest top edge the window may have on a screen: his cushion rests on the taskbar, TASKBAR_SINK px below the top of it (never below the screen). `display` is a Display. */
  const TASKBAR_SINK = 15;
  function lowestY(display, b) { const a = display.workArea, d = display.bounds; return Math.round(Math.min(a.y + a.height + TASKBAR_SINK, d.y + d.height) - bodyIn(b).b); }

  /** He is let go while moving fast: he flies on, bounces off the edges of the screens and the floor, then runs back to where he was picked up. */
  let lastThrow = null;   // where the last throw started, landed and ended (shown in the diagnostics, to track down a wrong run-back)
  async function throwWindow(vx, vy, home, inBed, opts) {
    opts = opts || {};
    stopTween();
    if (!win || mode !== 'pet') return;
    const all = areas(), b0 = win.getBounds();
    const box = { x: Math.min(...all.map((a) => a.x)), y: Math.min(...all.map((a) => a.y)), r: Math.max(...all.map((a) => a.x + a.width)), b: Math.max(...all.map((a) => a.y + a.height)) };
    const bedLift = inBed ? Math.round(38 * zoom()) : 0;
    const bi = bodyIn(b0);   // the window has clear space round him: it is his body that touches the edge, not the window
    // while he spins (a turn every half second, see .thrown in styles.css) the corners of his box swing out past his sides, and past the screen
    // edge those parts are not drawn: the wall is moved in by how far they reach at this moment of the turn
    const spinW = (bi.r - bi.l) / 2, spinH = Math.max(40, (bi.b - bi.t - 15 * zoom()) / 2);
    function spinReach(now) {
      if (inBed || opts.noSpin || !bodyBox) return { x: 0, y: 0 };
      const a = ((now - t0) / 500) * 2 * Math.PI, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a));
      return { x: Math.max(0, c * spinW + s * spinH - spinW) + 3, y: Math.max(0, s * spinW + c * spinH - spinH) + 3 };
    }
    if (inBed) { vx *= 0.42; vy *= 0.42; }   // asleep in his bed he is heavy: he does not go nearly as far
    const G = inBed ? 4600 : 2400, WALL = inBed ? 0.45 : 0.8, FLOOR = inBed ? 0.3 : 0.62;
    let floorHits = 0, x = b0.x, y = b0.y, lastHit = 0, spinDir = vx >= 0 ? 1 : -1;
    const t0 = Date.now();
    let last = t0;
    if (!inBed) win.webContents.send('desk:fall', true, !!opts.ouch);   // arms flap while he flies (asleep in bed he does not); knocked off a window he is dizzy from the first moment
    if (!opts.noSpin) win.webContents.send('desk:thrown', true, spinDir, inBed, { head: !!opts.head });   // and he spins round (in bed, the bed turns to face where it is going)
    let lastFlight = 0;
    const ok = await new Promise((resolve) => {
      const timer = setInterval(() => {
        if (!win) { stopTween(); return; }
        const now = Date.now(), dt = Math.min(0.034, (now - last) / 1000);
        last = now;
        vy += G * dt; x += vx * dt; y += vy * dt;
        const sr = spinReach(now);
        let hit = 0, wall = '';   // how hard he hit an edge this step (px/s), and which wall it was (l, r, t) for the squish
        // (in his bed he is far too heavy to bounce off a wall or the ceiling: he just stops against it)
        if (x < box.x - bi.l + sr.x) { x = box.x - bi.l + sr.x; if (inBed) vx = 0; else { hit = Math.abs(vx); wall = 'l'; vx = Math.abs(vx) * WALL; } }
        if (x > box.r - bi.r - sr.x) { x = box.r - bi.r - sr.x; if (inBed) vx = 0; else { hit = Math.abs(vx); wall = 'r'; vx = -Math.abs(vx) * WALL; } }
        if (y < box.y - bi.t + sr.y) { y = box.y - bi.t + sr.y; if (inBed) vy = 0; else { hit = Math.max(hit, Math.abs(vy)); wall = wall || 't'; vy = Math.abs(vy) * WALL; } }
        const fd = screen.getDisplayNearestPoint({ x: Math.round(x + b0.width / 2), y: Math.round(y + b0.height) });
        // (while he spins, the corners of his box swing below his cushion: they must not go below the bottom of the screen, where they are not drawn)
        const floorY = Math.min(lowestY(fd, b0), Math.round(fd.bounds.y + fd.bounds.height - bi.b - sr.y)) + bedLift;   // (the bed is drawn 38 px higher while it flies: its bottom meets the floor)
        let rest = false;
        if (y >= floorY) { y = floorY; if (Math.abs(vy) > (inBed ? 90 : 260) && !(opts.maxBounces && floorHits >= opts.maxBounces)) { floorHits++; hit = Math.max(hit, Math.abs(vy)); vy = -vy * FLOOR; } else { vy = 0; rest = true; } vx *= 0.85; }
        if (hit > (inBed ? 80 : 220) && now - lastHit > (inBed ? 60 : 90)) { lastHit = now; win.webContents.send('desk:bounce', Math.min(1, hit / 2500), wall); }
        if (Math.abs(vx) > 60) spinDir = vx > 0 ? 1 : -1;
        if (inBed && now - lastFlight > 40) { lastFlight = now; win.webContents.send('desk:flight', floorHits ? 0 : vx, floorHits ? 0 : vy); }   // (once it has touched down it lies flat)
        win.setBounds({ x: Math.round(x), y: Math.round(y), width: b0.width, height: b0.height });
        if ((rest && Math.abs(vx) < 30) || now - t0 > 7000) { clearInterval(timer); tween = null; resolve(true); }
      }, 8);
      tween = { timer, done: resolve };
    });
    if (win) { if (!inBed) win.webContents.send('desk:fall', false); if (!opts.noSpin || opts.ouch) win.webContents.send('desk:thrown', false, 0, inBed, { ouch: !!opts.ouch, head: !!opts.head }); }
    // the bed was drawn bedLift px higher while it flew: the page eases that lift away over 250 ms (.bed-settle in styles.css) while the window moves up by the same amount at the same pace, so the bed stays exactly where it is on screen (a single jump of the two showed as a flicker)
    if (ok && win && inBed && bedLift) {
      const bb = win.getBounds(), tl = Date.now();
      await new Promise((res) => {
        const tm = setInterval(() => {
          if (!win) { clearInterval(tm); res(); return; }
          const k = Math.min(1, (Date.now() - tl) / 250);
          win.setBounds({ x: bb.x, y: Math.round(bb.y - bedLift * k), width: bb.width, height: bb.height });
          if (k >= 1) { clearInterval(tm); res(); }
        }, 8);
      });
    }
    if (!ok || !win) return;
    if (inBed) {   // in his bed: after bouncing about on the floor the whole bed springs back to where it was (no running: he is asleep)
      const cur0 = win.getBounds(), disp0 = screen.getDisplayMatching(home).bounds;
      const back0 = { x: place.keepPartlyOn(home.x, home.width, disp0), y: Math.max(disp0.y, Math.min(Math.round(home.y), lowestY(screen.getDisplayMatching(home), home))), width: home.width, height: home.height };
      lastThrow = { home, back: back0, landed: cur0, area: here(), inBed: true };
      await new Promise((r) => setTimeout(r, 450));   // (it lies where it landed for a moment first)
      if (!win || mode !== 'pet') return;
      if (Math.abs(back0.x - cur0.x) > 3 || Math.abs(back0.y - cur0.y) > 3) {
        const done0 = await springBack(back0, Math.max(1100, Math.min(2400, Math.hypot(back0.x - cur0.x, back0.y - cur0.y) * 1.6)));
        if (!done0) return;
      }
      restHere();
      if (lastThrow) lastThrow.end = win.getBounds();
      return;
    }
    if (opts.head) { await new Promise((r) => setTimeout(r, 1650)); if (!win || mode !== 'pet') return; }   // (he lies on his head for a moment, then rights himself (page: pageThrown); only then does he run back, on his feet)
    // back to exactly where he was picked up: that may be half off the side of the screen (peeking in), so it is not squeezed back inside the
    // screen; only a spot that is mostly off the screen, or below it, is pulled in
    const cur = win.getBounds(), disp = screen.getDisplayMatching(home).bounds;
    const back = { x: place.keepPartlyOn(home.x, home.width, disp), y: Math.max(disp.y, Math.min(Math.round(home.y), lowestY(screen.getDisplayMatching(home), home))), width: home.width, height: home.height };
    lastThrow = { home, back, landed: cur, area: here() };
    if (Math.abs(back.x - cur.x) > 20 || Math.abs(back.y - cur.y) > 20) {
      win.webContents.send('desk:run', back.x > cur.x ? 1 : -1);
      const done = await glide(back, Math.max(600, Math.min(2800, Math.hypot(back.x - cur.x, back.y - cur.y) * 1.6)) * (drowsy ? 3 : 1));
      if (win) win.webContents.send('desk:run', 0);
      if (!done) return;
    } else if (back.x !== cur.x || back.y !== cur.y) {
      // a short way off (his spot was right at the bottom, where the floor stops him a little above it): settle on it exactly, no run
      if (!(await glide(back, 160))) return;
    }
    restHere();
    if (lastThrow) lastThrow.end = win.getBounds();
  }

  function applyMode(next) {
    if (!win || next === mode) { if (win) { win.webContents.send('desk:mode', mode); if (mode === 'list') { win.show(); win.moveTop(); win.focus(); } } return; }
    if (next === 'list') {
      hideToy(); try { wreck.stop(); } catch (e) { /* not made yet */ }
      petBounds = win.getBounds();
      if (perch) { petBounds = place.floorBounds(petBounds, here()); leavePerch(); }
      mode = 'list';
      win.setIgnoreMouseEvents(false); solidState = null;
      win.setAlwaysOnTop(false);
      win.setSkipTaskbar(false);   // the whole app is an ordinary window: it shows in the taskbar and Alt+Tab, so a full-screen game cannot hide it for good
      stopTween(); peekRest = null;
      win.setBounds(place.listBounds(petBounds, here(), LIST_SIZE));
      applyZoom();
      win.focus();
    } else {
      mode = 'pet';
      win.setSkipTaskbar(true);
      applyZoom();
      win.setBounds(place.startBounds(petBounds, petSize(), areas(), screen.getPrimaryDisplay().workArea));
      if (THROUGH) win.setIgnoreMouseEvents(true, { forward: true });
      solidState = null;
      applyTop();
      // Windows can drop the click-through setting when the window changes size: say it again a moment later and ask the page to answer again
      setTimeout(() => { if (win && mode === 'pet' && THROUGH) { win.setIgnoreMouseEvents(true, { forward: true }); solidState = null; win.webContents.send('desk:resync'); } }, 200);
    }
    win.webContents.send('desk:mode', mode);
    log('mode', mode);
    refreshMenus();
  }
  // Windows is meant to forward the pointer to the page while clicks pass through, but that can stop working after the window
  // changes size. So the shell also watches the pointer itself and tells the page where it is; the page decides if it is on Fumu.
  let cursorTimer = null, wasInside = false, rects = null, holdSolid = false, solidState = null, sweepOn = false, sweepAt = '', lastAssert = 0, programDisplay = null;
  /** @returns {boolean} Whether clicks pass through him: only when the player turned click-through on (the switch or Ctrl+Alt+G); nothing else ever turns it on. */
  function gamingNow() { return !!(prefs.clickThrough && win); }
  const HIT_PAD = 6;   // a few pixels of slack round the solid parts, so the window is already catching clicks when the pointer arrives
  function watchCursor() {
    if (!THROUGH || cursorTimer) return;
    // about 120 times a second. With the page's rectangles the check is a few comparisons here in the shell (no messages, so it costs next to
    // nothing); an older page that sends no rectangles is still asked, as before.
    cursorTimer = setInterval(() => {
      if (!win || mode !== 'pet' || !win.isVisible()) { wasInside = false; return; }
      const p = screen.getCursorScreenPoint(), b = win.getBounds();
      const inside = p.x >= b.x && p.x < b.x + b.width && p.y >= b.y && p.y < b.y + b.height;
      if (rects) {
        const z = zoom(), x = (p.x - b.x) / z, y = (p.y - b.y) / z;
        // in a full-screen program or a game the window lets every click and move through, so the game keeps the mouse (its camera, say)
        const gaming = gamingNow();
        const want = !gaming && (holdSolid || (inside && place.hitTest(rects, x, y, HIT_PAD)));
        // (said again about once a second even when nothing changed: Windows can quietly drop the setting, and then he would stay see-through)
        if (want !== solidState || Date.now() - lastAssert > 1000) { lastAssert = Date.now(); solidState = want; solidNow = want; win.setIgnoreMouseEvents(!want, { forward: true }); }
        // an alert is up while the mouse passes through: tell the page where the pointer is, so sweeping over it works whatever Windows forwards
        if (gaming && sweepOn && inside) { const at = Math.round(x) + ',' + Math.round(y); if (at !== sweepAt) { sweepAt = at; win.webContents.send('desk:sweep', x, y); } }
        return;
      }
      if (dragFrom) { wasInside = false; return; }
      if (inside) { wasInside = true; win.webContents.send('desk:cursor', (p.x - b.x) / zoom(), (p.y - b.y) / zoom()); }
      else if (wasInside) { wasInside = false; win.webContents.send('desk:cursor', -1, -1); }
    }, 8);
  }
  function showFumu() { if (win) { win.show(); if (mode === 'list') { win.moveTop(); win.focus(); } } refreshMenus(); }
  function hideFumu() { if (win) win.hide(); refreshMenus(); }

  // one place that changes a setting, for the right-click menu and the settings window alike
  const BOOLS = ['onTop', 'aboveFull', 'hotkeys', 'remind', 'perch', 'hideToy', 'hideCushion', 'ambient', 'startWithWindows', 'bubbles', 'clouds', 'sparkles', 'toyRoam', 'clickThrough', 'celebBirthday', 'celebChristmas', 'celebHalloween', 'celebNewYear', 'celebEaster', 'celebKingsDay', 'celebScreen'];
  function setPref(key, value) {
    if (key === 'awareness') {   // 1 = more privacy, 2 = normal; at 1 he stops sitting on windows (he can no longer see them)
      prefs.awareness = privacy.clean(+value); savePrefs();
      if (!privacy.allows(prefs.awareness, 'perch')) fall();
      if (!privacy.allows(prefs.awareness, 'program')) forgetProgram();   // level 1: he stops looking at once, and the page is told there is nothing
      sendPrefs(); refreshMenus();
      return;
    }
    if (key === 'chatNormal' || key === 'chatFull' || key === 'talkNormal' || key === 'talkFull') {   // how often he remarks on what you are doing: never, rarely, normal, often
      prefs[key] = privacy.cleanChat(value, prefs[key]); savePrefs(); sendPrefs();
      return;
    }
    if (key === 'alertStyle') { if (THEMES.includes(value)) { prefs.alertStyle = value; savePrefs(); sendPrefs(); } return; }
    if (/^swipe(Left|Right|Up|Down)$/.test(key)) { if (SWIPE_ACTIONS.includes(value)) { prefs[key] = value; savePrefs(); sendPrefs(); } return; }
    if (key === 'weather') { const w = weatherPlace.clean(value); if (w) { prefs.weather = w; savePrefs(); sendPrefs(); } return; }   // (the weather in Mini Fumu's settings and the app's Options are the one setting)
    if (key === 'volume') { prefs.volume = Math.max(0, Math.min(100, Math.round(+value) || 0)); savePrefs(); sendPrefs(); return; }   // (0 is silent)
    if (key === 'deskMode') {   // room mode or wander mode: back in his room, he stops sitting on windows and the toy comes home
      if (value !== 'room' && value !== 'wander') return;
      prefs.deskMode = value; savePrefs();
      if (value === 'room') { fall(); hideToy(); }
      sendPrefs(); refreshMenus();
      return;
    }
    if (key === 'moveNormal' || key === 'moveFull') { prefs[key] = privacy.cleanMove(value, prefs[key]); savePrefs(); sendPrefs(); return; }
    if (key === 'size') { if (['small', 'normal', 'large'].includes(value)) setSize(value); return; }
    if (!BOOLS.includes(key)) return;
    value = !!value;
    if (key === 'startWithWindows') { app.setLoginItemSettings({ openAtLogin: value }); }
    else {
      prefs[key] = value; savePrefs();
      if (key === 'onTop' || key === 'aboveFull') applyTop();
      if (key === 'hotkeys') setupKeys();
      if (key === 'clickThrough') solidState = null;
      if (key === 'perch' && !value) fall();
      if (key === 'perch' && value && win && mode === 'pet' && privacy.allows(prefs.awareness, 'perch')) setTimeout(() => { if (win && prefs.perch) win.webContents.send('desk:do', 'perch'); }, 700);   // try right away, so you can see it working
    }
    sendPrefs(); refreshMenus();
  }
  function updateStatus() {
    const u = updateState;
    return u.state === 'checking' ? 'Checking…' : u.state === 'downloading' ? 'Downloading' + (u.percent ? ' (' + u.percent + '%)' : '…') : u.state === 'ready' ? 'An update is ready' : u.state === 'none' ? 'Up to date ✓' : u.state === 'error' ? 'Could not check' : app.isPackaged ? 'Not checked yet' : 'Running from source';
  }
  function updateLabel() {
    const u = updateState;
    return u.state === 'checking' ? 'Checking for updates…' : u.state === 'downloading' ? 'Downloading an update' + (u.percent ? ' (' + u.percent + '%)' : '…') : u.state === 'ready' ? 'An update is ready' : u.state === 'none' ? 'Fumufumu is up to date ✓ (check again)' : u.state === 'error' ? 'Could not check (try again)' : 'Check for app updates';
  }
  // the short menu (right-click and tray): the everyday things; the rest is in the settings window
  function menu() {
    const visible = win && win.isVisible();
    const accel = (id) => (prefs.hotkeys && registered[id] ? registered[id] : undefined);
    const pet = prefs.petName;   // the name the player gave him
    return Menu.buildFromTemplate([
      ...(updateReady ? [{ label: 'Restart to update Fumufumu', click: installNow }, { type: 'separator' }] : []),
      mode === 'list' ? { label: 'Back to ' + pet, accelerator: accel('swapSize'), registerAccelerator: false, click: () => applyMode('pet') } : { label: 'Open my list', accelerator: accel('swapSize'), registerAccelerator: false, click: () => { showFumu(); applyMode('list'); } },
      { label: 'Add an item…', accelerator: accel('quickAdd'), registerAccelerator: false, click: () => quickAdd() },
      { label: 'Send copied text to my other device', accelerator: accel('sendCopied'), registerAccelerator: false, click: () => sendCopied() },
      { label: 'Swap list', accelerator: accel('swapList'), registerAccelerator: false, click: () => swapList() },
      { label: visible ? 'Hide ' + pet : 'Show ' + pet, click: () => (visible ? hideFumu() : showFumu()) },
      { type: 'separator' },
      { label: 'Always on top', type: 'checkbox', checked: prefs.onTop, click: (item) => setPref('onTop', item.checked) },
      { label: 'Remind me of tasks', type: 'checkbox', checked: prefs.remind, click: (item) => setPref('remind', item.checked) },
      { label: 'Start with Windows', type: 'checkbox', checked: app.getLoginItemSettings().openAtLogin, click: (item) => setPref('startWithWindows', item.checked) },
      { type: 'separator' },
      { label: 'More settings…', accelerator: prefs.keys.options || undefined, registerAccelerator: false, click: () => panel.open() },
      // every step of updating is here: look for an update, (it downloads by itself), restart to install it, and reload the page
      { label: updateReady ? 'Updates (ready ✓)' : 'Updates', submenu: [
        { label: updateStatus(), enabled: false },
        { label: 'Check for updates', enabled: app.isPackaged && !['checking', 'downloading', 'ready'].includes(updateState.state), click: () => checkUpdates() },
        { label: 'Restart to update', enabled: updateReady, click: installNow },
        { label: 'Reload (get the latest page)', click: () => win && win.webContents.reloadIgnoringCache() }
      ] },
      { label: 'Fumufumu ' + app.getVersion() + (CHANNEL.name === 'stable' ? ' (stable)' : ''), enabled: false },
      { label: 'Quit Fumufumu', click: () => app.quit() }
    ]);
  }
  function setSize(id) {
    prefs.size = id; savePrefs(); leavePerch();
    if (win && mode === 'pet') {
      stopTween(); peekRest = null;
      applyZoom();
      win.setBounds(place.within(place.resizeKeepingBottom(win.getBounds(), petSize()), here()));
      restHere();
      win.webContents.send('desk:resync');
    }
    sendPrefs(); refreshMenus();
  }
  // shortcuts that work from any program (which keys is chosen in the settings window); the settings one only while the pointer is over Fumu
  const registered = {};
  const hoverKeyOn = {};   // id -> accelerator, for the shortcuts held right now
  let solidNow = false;
  function toggleFull() { if (!win) return; if (!win.isVisible()) showFumu(); applyMode(mode === 'list' ? 'pet' : 'list'); }
  function swapList() { if (!win) return; if (!win.isVisible()) showFumu(); win.webContents.send('desk:swapList'); }
  // a small box by Fumu to add an item without opening the app: the page shows it and asks for the keyboard while it is open
  let typingUntil = 0;   // the page may ask for the keyboard only while its quick-add box is opening (desk:typing)
  function quickAdd() {
    if (!win) return;
    typingUntil = Date.now() + 8000;
    if (!win.isVisible()) showFumu();
    // the box opens over his window: if he is half off the screen (peeking, or near the edge) he is brought fully back first
    if (mode === 'pet') { const b = win.getBounds(), fixed = place.within(b, here()); if (fixed.x !== b.x || fixed.y !== b.y) { peekRest = null; stopTween(); win.setBounds(fixed); restHere(); } }
    win.webContents.send('desk:quickAdd');
    if (mode === 'list') win.focus();
  }
  // the text on the clipboard (a link or a note) goes to the other device at once: the page does the sending
  // (Promise.resolve: in newer Electron versions reading the clipboard can answer with a promise, and String() of that was "[object Promise]")
  function sendCopied() {
    if (!win) return;
    if (!win.isVisible()) showFumu();
    Promise.resolve(clipboard.readText()).then((text) => {
      if (win && typeof text === 'string') win.webContents.send('desk:sendCopied', text.slice(0, 4100));
    }).catch((e) => log('clipboard read failed', e && e.message));
  }
  // the ring's Send button: the same as the shortcut, but the page may only ask right after a real click on him that the shell itself saw
  // (a mouse button in his window, never a click made by the page's own code), with the pointer still over him, once per click and not often
  const clipGate = { clickAt: 0, usedClick: 0, reads: [] };
  ipcMain.on('desk:sendCopiedNow', () => {
    if (place.clipboardOk(clipGate, Date.now(), hoverOver())) sendCopied(); else log('clipboard read refused (no click on him just now)');
  });
  ipcMain.on('desk:typing', (_e, yes) => { if (win && yes && Date.now() < typingUntil) win.focus(); });
  // in a full-screen game he lets the mouse through; this key makes him catch it for a while (to move him or clear an alert), and again lets go
  function grabMouse() { if (!win) return; setPref('clickThrough', !prefs.clickThrough); solidState = null; win.webContents.send('desk:grab', !prefs.clickThrough); }
  const HANDLERS = { swapSize: toggleFull, swapList, quickAdd, grab: grabMouse };
  // the Open settings key: in the whole app it opens the app's own Options, in the small window Mini Fumu's settings
  function optionsKey() { if (mode === 'list' && win) win.webContents.send('desk:options'); else panel.toggle(); }
  const HOVER_HANDLERS = { options: optionsKey, sendCopied };   // held only while the pointer is over him
  function setupKeys() {
    Object.keys(registered).forEach((k) => { if (registered[k]) globalShortcut.unregister(registered[k]); delete registered[k]; });
    Object.keys(hoverKeyOn).forEach((id) => { globalShortcut.unregister(hoverKeyOn[id]); delete hoverKeyOn[id]; });
    if (!prefs.hotkeys) { refreshMenus(); panel.push(); return; }
    Object.keys(HANDLERS).forEach((id) => {
      const accel = prefs.keys[id];
      if (accel && globalShortcut.register(accel, HANDLERS[id])) registered[id] = accel;
    });
    log('shortcuts', registered);
    refreshMenus(); panel.push();
  }
  // the settings shortcut is only held while the pointer is over him, so it never steals the keys from other programs
  function hoverOver() {
    if (!win || !win.isVisible()) return false;
    const p = screen.getCursorScreenPoint(), b = win.getBounds();
    const inside = p.x >= b.x && p.x < b.x + b.width && p.y >= b.y && p.y < b.y + b.height;
    return inside && (mode === 'list' || solidNow);
  }
  function updateHoverKey() {
    const over = !!(prefs.hotkeys && hoverOver());
    Object.keys(HOVER_HANDLERS).forEach((id) => {
      const accel = prefs.keys[id], want = !!(accel && over);
      if (want && !hoverKeyOn[id]) { if (globalShortcut.register(accel, HOVER_HANDLERS[id])) hoverKeyOn[id] = accel; }
      else if (!want && hoverKeyOn[id]) { globalShortcut.unregister(hoverKeyOn[id]); delete hoverKeyOn[id]; }
    });
  }
  // a new shortcut for one of them: checks it is usable and not taken, then keeps it
  function rebind(id, accel) {
    if (!keys.KEY_LIST.some((k) => k.id === id)) return { ok: false, reason: 'Unknown shortcut.' };
    if (!keys.valid(accel)) return { ok: false, reason: 'Use Ctrl or Alt together with a letter, number or F-key.' };
    if (accel && keys.KEY_LIST.some((k) => k.id !== id && prefs.keys[k.id].toLowerCase() === accel.toLowerCase())) return { ok: false, reason: 'Another Fumufumu shortcut already uses that.' };
    if (accel && accel !== prefs.keys[id]) {   // is it free? (try it, then let go)
      let free = false;
      try { free = globalShortcut.register(accel, () => {}); if (free) globalShortcut.unregister(accel); } catch (e) { free = false; }
      if (!free) return { ok: false, reason: 'Another program is using that.' };
    }
    prefs.keys[id] = accel; savePrefs(); setupKeys();
    return { ok: true };
  }
  // which part of his window is on a screen (he may be half out of it, peeking): the page keeps his speech bubble inside that part
  let visibleSent = '', visibleAt = 0;
  setInterval(() => {
    if (!win || !win.isVisible() || mode !== 'pet') return;
    const b = win.getBounds(), cy = b.y + b.height / 2, z = zoom();
    let lo = Infinity, hi = -Infinity;
    screen.getAllDisplays().forEach((d) => {
      const r = d.bounds;
      if (cy < r.y || cy >= r.y + r.height) return;
      const l = Math.max(0, r.x - b.x), h = Math.min(b.width, r.x + r.width - b.x);
      if (h > l) { lo = Math.min(lo, l); hi = Math.max(hi, h); }
    });
    if (lo === Infinity) { lo = 0; hi = b.width; }
    // right at the edge of the screen a card or bubble would touch it and look cut off: keep a margin there
    const EDGE = 16, left = Math.min.apply(null, screen.getAllDisplays().filter((d) => cy >= d.bounds.y && cy < d.bounds.y + d.bounds.height).map((d) => d.bounds.x).concat([Infinity]));
    const right = Math.max.apply(null, screen.getAllDisplays().filter((d) => cy >= d.bounds.y && cy < d.bounds.y + d.bounds.height).map((d) => d.bounds.x + d.bounds.width).concat([-Infinity]));
    if (b.x - left < EDGE) lo = Math.max(lo, EDGE - (b.x - left));
    if (right - (b.x + b.width) < EDGE) hi = Math.min(hi, b.width - (EDGE - (right - (b.x + b.width))));
    const msg = Math.round(lo / z) + ',' + Math.round(hi / z);
    if (msg !== visibleSent || Date.now() - visibleAt > 5000) { visibleSent = msg; visibleAt = Date.now(); win.webContents.send('desk:visible', Math.round(lo / z), Math.round(hi / z)); }
  }, 150);
  // ---------- screens that come and go, and the computer going quiet ----------
  // A screen is unplugged or changes size: he goes to the main screen but remembers his own spot, and goes back when that screen returns.
  let screenTimer = null, screensBefore = [], lastScreens = null;
  function screensChanged() {
    clearTimeout(screenTimer);
    screenTimer = setTimeout(() => {
      if (!win) return;
      if (mode !== 'pet') { const b = win.getBounds(), fixed = place.startBounds(b, b, areas(), screen.getPrimaryDisplay().workArea); if (fixed.x !== b.x || fixed.y !== b.y) win.setBounds(fixed); return; }
      leavePerch(); stopTween(); peekRest = null;
      const cur = win.getBounds(), size = petSize(), now = screen.getAllDisplays();
      const screens = now.map((d) => ({ id: d.id, bounds: d.bounds, area: d.workArea, floor: lowestY(d, cur) }));
      const was = screensBefore.filter((d) => cur.x + cur.width / 2 >= d.bounds.x && cur.x + cur.width / 2 < d.bounds.x + d.bounds.width)[0];
      const same = was && now.some((d) => d.id === was.id && d.bounds.width === was.bounds.width && d.bounds.height === was.bounds.height && d.bounds.x === was.bounds.x && d.bounds.y === was.bounds.y);
      const home = place.homeOnScreens(prefs, size, screens);
      let r;
      if (same && !displaced) {
        // his screen kept its size (another screen or only the taskbar changed): he stays, and keeps to the floor if he was on it
        const d = screens.find((s) => s.id === was.id), onFloor = cur.y >= lowestY(was, cur) - 6;
        r = { bounds: Object.assign({}, cur, { y: onFloor ? d.floor : Math.min(cur.y, d.floor) }), displaced: false };
      } else if (home) r = { bounds: home, displaced: false };
      else {
        r = place.afterScreensChange(cur, prefs.x === null ? null : prefs, size, areas(), screen.getPrimaryDisplay().workArea, displaced);
        // pulled in from the side, but not up off the taskbar: if he stood on the floor he stands on the new one
        const d = screen.getDisplayMatching(r.bounds), s = screens.find((x) => x.id === d.id);
        if (!r.displaced && s && was && cur.y >= lowestY(was, cur) - 6) r.bounds = Object.assign({}, r.bounds, { y: s.floor });
      }
      lastScreens = { at: new Date().toISOString(), from: cur, to: r.bounds, how: same && !displaced ? 'stayed' : home ? 'home' : 'old rules' };
      screensBefore = now;
      displaced = r.displaced;
      win.setBounds(r.bounds);
      win.webContents.send('desk:resync');
      log('screens changed', r);
    }, 800);
  }
  // away from the keyboard: the page lets him nap and greets you when you are back
  const IDLE_AFTER = 240;
  let idle = false;
  function setIdle(next) { if (next === idle) return; idle = next; if (win) win.webContents.send('desk:idle', idle); log('idle', idle); }
  function watchIdle() {
    setInterval(() => setIdle(place.idleStep(idle, powerMonitor.getSystemIdleTime(), IDLE_AFTER)), 2000);
    powerMonitor.on('lock-screen', () => setIdle(true));
    powerMonitor.on('suspend', () => setIdle(true));
    powerMonitor.on('unlock-screen', () => setIdle(false));
    powerMonitor.on('resume', () => setIdle(false));
  }
  function refreshMenus() { if (tray) tray.setContextMenu(menu()); }

  // links the page hands out (the Privacy page, a link from a note) open in the browser: https only, and a few at a time, so a page gone wrong cannot open tab after tab
  const openOk = urls.limiter(4, 10000);
  function openOutside(url) { if (urls.externalOk(url) && openOk()) shell.openExternal(url); }

  // When the page fails to load (no internet at start-up) or the renderer crashes or hangs, the window would stay empty, and the rectangles
  // the old page published would keep catching clicks on an invisible patch. So the hit test is cleared at once (clicks pass through) and the
  // page is loaded again after a wait that grows (2 s, 5 s, 15 s, 30 s, then every minute); the loading card shows meanwhile. No error window.
  let loadTries = 0, loadTimer = null, hangTimer = null;
  function loadApp() { if (win && !win.isDestroyed()) win.loadURL(APP_URL).catch(() => { /* did-fail-load (below) tries again */ }); }
  function letClicksThrough() {
    rects = null; holdSolid = false; solidState = null; solidNow = false; sweepOn = false;
    if (win && !win.isDestroyed() && THROUGH && mode === 'pet') win.setIgnoreMouseEvents(true, { forward: true });
  }
  function loadAgain(why) {
    letClicksThrough();
    if (loadTimer || !win || win.isDestroyed() || quitting) return;
    loadTries++;
    const wait = urls.retryDelay(loadTries);
    log('page lost (' + why + '): loading again in', wait, 'ms');
    if (!win.webContents.isCrashed()) win.loadFile(path.join(__dirname, 'loading.html')).catch(() => {});
    loadTimer = setTimeout(() => { loadTimer = null; if (win && !win.isDestroyed() && !quitting) loadApp(); }, wait);
  }
  function watchLoad(w) {
    w.webContents.on('did-fail-load', (_e, code, _desc, url, isMain) => {
      if (!isMain || code === -3 || !urls.ours(url, APP_URL)) return;   // (-3: the load was replaced by another one, not a failure)
      loadAgain('load failed ' + code);
    });
    w.webContents.on('render-process-gone', (_e, d) => { if (!quitting) loadAgain('renderer ' + (d && d.reason)); });
    // a page that stops answering for half a minute is ended; render-process-gone then loads it again
    w.on('unresponsive', () => {
      if (hangTimer) return;
      hangTimer = setTimeout(() => { hangTimer = null; if (win && !win.isDestroyed() && !quitting) { letClicksThrough(); try { win.webContents.forcefullyCrashRenderer(); } catch (e) { loadAgain('hung'); } } }, 30000);
    });
    w.on('responsive', () => { if (hangTimer) { clearTimeout(hangTimer); hangTimer = null; } });
  }

  function createWindow() {
    const bounds = place.startBounds(prefs.x === null ? null : prefs, petSize(), areas(), screen.getPrimaryDisplay().workArea);
    win = new BrowserWindow(Object.assign({}, bounds, {
      frame: false, transparent: true, backgroundColor: '#00000000', hasShadow: false, resizable: false, maximizable: false, fullscreenable: false,
      skipTaskbar: true, show: false, title: 'Fumufumu',
      webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false }
    }));
    applyTop();
    if (THROUGH) win.setIgnoreMouseEvents(true, { forward: true });
    win.removeMenu && win.removeMenu();
    win.webContents.setWindowOpenHandler(({ url }) => { openOutside(url); return { action: 'deny' }; });
    // only the app's own pages may load in his window (they get the nibbleDesktop bridge and the camera): another site, even another Pages
    // site on the same account, goes to the browser instead
    const keepOut = (e, url) => { if (!urls.ours(url, APP_URL) && !/^file:/i.test(url)) { e.preventDefault(); openOutside(url); } };
    win.webContents.on('will-navigate', keepOut);
    win.webContents.on('will-redirect', keepOut);
    watchLoad(win);
    win.webContents.on('dom-ready', applyZoom);
    // closing the whole app (Alt+F4, the taskbar's Close window) goes back to the small pet, as the app's own way back does; only a real quit
    // (the tray's Quit, an update's restart, Windows shutting down) closes the window
    win.on('close', (e) => { if (!quitting) { e.preventDefault(); if (mode === 'list') applyMode('pet'); } });   // (Alt+F4 on the small pet does nothing: he would be gone with only the tray left)
    win.on('session-end', () => { quitting = true; });
    // a real mouse button pressed or let go in his window (only the shell sees these): the ring's Send button may read the clipboard just after
    win.webContents.on('input-event', (_e, ev) => { if (ev && (ev.type === 'mouseDown' || ev.type === 'mouseUp')) clipGate.clickAt = Date.now(); });
    win.on('closed', () => { win = null; });
    // the loading card shows at once (it is a local file), then the page loads over it: the page wears the same card until the app is built
    win.loadFile(path.join(__dirname, 'loading.html')).catch(() => {}).then(() => { if (win) { if (!shown) { shown = true; win.showInactive(); } loadApp(); } });
    win.webContents.on('did-finish-load', () => {
      if (urls.ours(win.webContents.getURL(), APP_URL)) loadTries = 0;   // (the page is up: the next failure starts the waits from the beginning)
      if (updateReady) win.webContents.send('desk:updateReady');
      visibleSent = '';   // a fresh page knows nothing yet: tell it which part of the window shows
      if (dragFrom) ipcMain.emit('desk:dragEnd');   // the page reloaded while he was carried: nobody is left to let go, so he is put down
    });   // a page that opens after the download finished is told too
    setTimeout(() => { if (win && !shown) { shown = true; win.showInactive(); } }, 6000);   // show it anyway if the page never says it is ready
  }

  ipcMain.handle('desk:getMode', () => mode);
  ipcMain.on('desk:setMode', (_e, next) => applyMode(next === 'list' ? 'list' : 'pet'));
  ipcMain.on('desk:ready', () => { if (win && !shown) { shown = true; win.showInactive(); log('shown'); } });
  ipcMain.on('desk:rects', (_e, list) => {
    if (!Array.isArray(list)) return;
    rects = list.slice(0, 40).filter((r) => Array.isArray(r) && r.length === 4 && r.every((n) => typeof n === 'number' && isFinite(n)));
  });
  ipcMain.on('desk:sweep', (_e, on) => { sweepOn = !!on; sweepAt = ''; });
  ipcMain.on('desk:hold', (_e, yes) => { holdSolid = !!yes; });
  ipcMain.on('desk:solid', (_e, yes) => { solidNow = !!yes; log('solid', yes); if (win && mode === 'pet' && THROUGH) win.setIgnoreMouseEvents(!yes, { forward: true }); });
  // carrying follows the real pointer (the page's own numbers change with the zoom)
  let dragCursor = null;
  // while he is carried the shell itself follows the cursor about 120 times a second, so he stays under it however fast it moves
  let dragTimer = null, dragHome = null, dragTrail = [];
  function dragFollow() {
    if (!win || !dragFrom || !dragCursor) return;
    const p = screen.getCursorScreenPoint();
    const nb = place.dragBounds(dragFrom, p.x - dragCursor.x, p.y - dragCursor.y);
    win.setBounds(nb);
    const now = Date.now();
    dragTrail.push({ t: now, x: nb.x, y: nb.y });
    while (dragTrail.length > 2 && now - dragTrail[0].t > 110) dragTrail.shift();   // only the last moments count: how fast he was let go
  }
  ipcMain.on('desk:dragStart', () => { if (win && mode === 'pet') { dragHome = perchOrigin ? place.within(perchOrigin, here()) : win.getBounds(); dragTrail = []; leavePerch(); stopTween(); peekRest = null; dragFrom = win.getBounds(); dragCursor = screen.getCursorScreenPoint(); clearInterval(dragTimer); dragTimer = setInterval(dragFollow, 8); } });
  ipcMain.on('desk:dragMove', (_e, dx, dy) => {
    if (!win || !dragFrom) return;
    const p = screen.getCursorScreenPoint();
    win.setBounds(place.dragBounds(dragFrom, dragCursor ? p.x - dragCursor.x : dx, dragCursor ? p.y - dragCursor.y : dy));
  });
  ipcMain.on('desk:dragEnd', async (_e, inBed) => {
    clearInterval(dragTimer); dragTimer = null;
    if (!win || !dragFrom) return;
    dragFrom = null;
    const b = win.getBounds();
    // let go while still moving fast: he is thrown (see throwWindow)
    const first = dragTrail[0], last = dragTrail[dragTrail.length - 1];
    if (first && last && last.t - first.t >= 30 && Date.now() - last.t < 120) {
      const sec = (last.t - first.t) / 1000, vx = (last.x - first.x) / sec, vy = (last.y - first.y) / sec;
      if (Math.hypot(vx, vy) > 1400) { throwWindow(Math.max(-3500, Math.min(3500, vx)), Math.max(-3500, Math.min(3500, vy)), dragHome || b, !!inBed); return; }
    }
    // let go close above another window's edge and he sits on it
    if (wanderMode() && prefs.perch && windows.available() && privacy.allows(prefs.awareness, 'perch')) {
      const all = frames(), seg = place.perchUnder(b, place.perches(all, areas(), petSize().height * 0.6), 40);
      if (seg) {
        const rect = all.find((f) => f.id === seg.id);
        if (await glide(place.perchBounds(b, seg), 200)) { sitOn(seg, rect); perchOrigin = dragHome ? place.within(dragHome, here()) : null; return; }   // (when he gets off he goes back to where he was picked up)
      }
    }
    // let go below the floor (the top of the taskbar): he is set back on it
    // (only down: he may still be parked half off the side of the screen, peeking in)
    const area = here(), lowest = lowestY(screen.getDisplayMatching(b), b), fixed = { x: b.x, y: Math.min(b.y, lowest), width: b.width, height: b.height };
    if (fixed.y !== b.y && !(await glide(fixed, 180))) return;
    restHere();
  });
  ipcMain.handle('desk:getPrefs', () => publicPrefs());
  ipcMain.on('desk:setWeather', (_e, w) => { const c = weatherPlace.clean(w); if (c && JSON.stringify(c) !== JSON.stringify(prefs.weather)) setPref('weather', c); });   // the app's Options > Weather
  ipcMain.on('desk:setTheme', (_e, t) => setPref('alertStyle', typeof t === 'string' ? t : ''));   // the app's Appearance: the same theme for both windows and the settings window
  // where the window is now (the page notes his spot before the toy takes him away, to come back to it exactly)
  let drowsy = false;   // up at night and tired (the page tells us): he walks back slowly
  ipcMain.on('desk:drowsy', (_e, on) => { drowsy = !!on; });
  ipcMain.handle('desk:where', () => (win && !win.isDestroyed() ? win.getBounds().x : null));
  // Fumu walks along where he sits: the page plays the walking, the window glides
  ipcMain.handle('desk:walk', async (_e, dx, ms, free) => {
    if (!win || mode !== 'pet' || dragFrom || peekRest || chasing) return 0;
    const from = win.getBounds(), want = Math.max(-900, Math.min(900, +dx || 0));
    let to = place.walkEnd(from, here(), want);
    to = { x: to.x, y: from.y, width: from.width, height: from.height };   // (sideways only)
    if (free && !perch) {   // back to a spot that may be half off the side of the screen (after an alert slid him onto it): not squeezed inside
      const disp = screen.getDisplayMatching(from).bounds;
      to = { x: place.keepPartlyOn(from.x + want, from.width, disp), y: from.y, width: from.width, height: from.height };
    }
    if (perch) {   // along the edge he sits on, not past its ends
      const seg = perchesNow().find((s) => s.id === perch.id && from.x + from.width / 2 >= s.x1 - 30 && from.x + from.width / 2 <= s.x2 + 30);
      if (!seg) { knockOff(); return 0; }
      to = place.perchBounds({ x: from.x + want, y: from.y, width: from.width, height: from.height }, seg);
    }
    if (Math.abs(to.x - from.x) < 4) return 0;
    const done = await glide(to, Math.max(300, Math.min(12000, +ms || 3000)));
    if (!done) return null;   // picked up or changed meanwhile
    if (perch) { const r = frames().find((f) => f.id === perch.id); if (r) perch.dx = win.getBounds().x - r.x; } else restHere();
    return to.x - from.x;
  });
  // peeking round the side of the screen, then back to where he sat
  ipcMain.handle('desk:peek', async (_e, ms) => {
    if (!win || mode !== 'pet' || dragFrom || peekRest || perch || chasing) return null;
    const spot = place.peekSpot(win.getBounds(), screen.getAllDisplays().map((d) => d.bounds));
    if (!spot) return null;
    peekRest = win.getBounds();
    const done = await glide(spot.bounds, Math.min(5000, Math.max(300, +ms || 900)));   // (capped like walk: a page bug must not leave him stuck half out of the screen)
    return done ? spot.edge : null;
  });
  ipcMain.handle('desk:unpeek', async (_e, ms) => {
    if (!win || !peekRest) return false;
    const to = peekRest;
    const done = await glide(to, Math.max(300, +ms || 700));
    if (done) peekRest = null;
    return done;
  });
  // hop onto another window ('up') or back down to the floor ('down'); resolves whether he is on a window now, or null if nothing happened
  ipcMain.handle('desk:perch', async (_e, want) => {
    if (!win || mode !== 'pet' || dragFrom || peekRest || chasing) return null;
    if (want === 'down') { if (!perch) return null; await fall(); return false; }
    if (!privacy.allows(prefs.awareness, 'perch')) return 'private';
    if (!wanderMode() || !prefs.perch || !windows.available()) return 'off';
    const all = frames(), b = win.getBounds();
    const near = place.perchesNear(b, place.perches(all, areas(), petSize().height * 0.6), areas(), 1100, perch && perch.id);
    if (!near.length) return 'none';
    const seg = near[Math.floor(Math.random() * near.length)], rect = all.find((f) => f.id === seg.id);
    const to = place.perchBounds(b, seg), origin = perch ? perchOrigin : b;
    leavePerch();
    const done = await glide(to, Math.max(500, Math.min(1400, Math.abs(to.x - b.x) + Math.abs(to.y - b.y))), 70);
    if (!done) return null;
    sitOn(seg, rect);
    perchOrigin = origin;
    return true;
  });
  // ---------- the toy flying about the whole screen (a switch in the settings window) ----------
  // His own window is small, so while a thrown toy is in the air it is drawn by a second little transparent window that the page moves
  // along with the toy (the page does the bouncing, the shell only places the picture). Clicks always go through it.
  let toyWin = null, toyImg = '', toyPx = 0, toySpinAt = 0, toyTopAt = 0, toyDeg = null, toyReady = Promise.resolve();
  function toyWindow(px) {
    if (!toyWin || toyWin.isDestroyed()) {
      toyWin = new BrowserWindow({ width: px, height: px, frame: false, transparent: true, resizable: false, skipTaskbar: true, focusable: false, hasShadow: false, show: false, alwaysOnTop: true, webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false } });
      toyWin.setIgnoreMouseEvents(true);
      toyWin.setAlwaysOnTop(true, 'screen-saver');
      toyImg = ''; toyPx = 0;
      // shown at once, far off the screen: from then on it is only ever moved, never shown, so Windows never plays its fade-in when a toy or the bell is picked up (it blinked)
      try { toyWin.setBounds({ x: -10000, y: -10000, width: px, height: px }); toyWin.showInactive(); } catch (e) { /* gone */ }
    }
    return toyWin;
  }
  // (it is parked far off the screen rather than hidden: a hidden transparent window needs a moment to appear again, and the toy blinked out when it was picked up)
  function hideToy() { try { if (typeof stopToyFollow === 'function') stopToyFollow(); if (toyWin && !toyWin.isDestroyed() && toyWin.isVisible()) { const b = toyWin.getBounds(); toyWin.setBounds({ x: -10000, y: -10000, width: b.width, height: b.height }); } } catch (e) { /* gone */ } }
  setTimeout(() => { if (toyRoamOn() && win && mode === 'pet') toyWindow(56); }, 3000);   // (made ahead of time: picking the toy up must not wait for a new window)
  // where his window is and how big the screen is (what the page needs to let the toy fly over all of it)
  ipcMain.handle('desk:toyField', () => {
    if (!win || mode !== 'pet' || !toyRoamOn()) return null;
    const b = win.getBounds();
    return { wx: b.x, wy: b.y, zoom: zoom(), area: screen.getDisplayMatching(b).workArea };
  });
  ipcMain.on('desk:toyShow', (_e, dataUrl, px) => {
    if (chasing) return;   // (the window shows the laser dot: a toy picture must not replace it)
    if (!win || mode !== 'pet' || !toyRoamOn() || typeof dataUrl !== 'string' || dataUrl.length > 80000 || !/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(dataUrl)) return;
    px = Math.max(16, Math.min(220, Math.round(+px || 32)));
    const w = toyWindow(px + 24);
    if (dataUrl !== toyImg || px !== toyPx) {
      toyImg = dataUrl; toyPx = px;
      toyReady = new Promise((res) => { w.webContents.once('did-finish-load', () => setTimeout(res, 60)); setTimeout(res, 700); });   // (the picture is up: until then the page keeps drawing the toy itself)
      w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent('<!doctype html><body style="margin:0;background:transparent;overflow:hidden;display:grid;place-items:center;height:100vh"><img id="t" src="' + dataUrl + '" style="width:' + px + 'px;height:' + px + 'px;display:block"></body>'));
    }
  });
  ipcMain.handle('desk:toyReady', () => toyReady);
  // while the toy is held, THIS process moves its window to the mouse (every 8 ms, straight from the cursor position): nothing waits for the page, so it follows without stutter
  let toyFollowT = null;
  function stopToyFollow() { if (toyFollowT) { clearInterval(toyFollowT); toyFollowT = null; } }
  ipcMain.on('desk:toyFollow', (_e, on) => {
    stopToyFollow();
    if (!on || !toyWin || toyWin.isDestroyed() || !toyPx) return;
    const s = toyPx + 24, t0 = Date.now();
    let lx = null, ly = null, top = 0;
    const step = () => {
      if (!toyWin || toyWin.isDestroyed() || Date.now() - t0 > 20000) { stopToyFollow(); return; }
      try {
        const p = screen.getCursorScreenPoint(), nx = Math.round(p.x - s / 2), ny = Math.round(p.y - s / 2);
        if (!isFinite(nx) || !isFinite(ny)) return;
        if (nx !== lx || ny !== ly) { toyWin.setBounds({ x: nx, y: ny, width: s, height: s }); lx = nx; ly = ny; }   // (the whole box each time: moving only the position let Windows grow it on a scaled screen, and the toy crept off the pointer)
        if (!toyWin.isVisible()) toyWin.showInactive();
        const now = Date.now();
        if (now - top > 300) { top = now; toyWin.moveTop(); }
      } catch (e) { stopToyFollow(); }
    };
    step();
    toyFollowT = setInterval(step, 8);
  });
  ipcMain.on('desk:toyAt', (_e, x, y, deg) => {
    if (!toyWin || toyWin.isDestroyed() || !toyPx) return;
    const s = toyPx + 24;
    const nx = Math.round(+x - s / 2), ny = Math.round(+y - s / 2);
    if (!isFinite(nx) || !isFinite(ny) || Math.abs(nx) > 100000 || Math.abs(ny) > 100000) return;   // (a bad number from the page must never be an error in the main process)
    try {
      const cur = toyWin.getBounds();
      if (cur.width === s && cur.height === s) { if (cur.x !== nx || cur.y !== ny) toyWin.setPosition(nx, ny); } else toyWin.setBounds({ x: nx, y: ny, width: s, height: s });
    } catch (e) { return; }   // (moving only: resizing it every time is slower)
    if (!toyWin.isVisible()) toyWin.showInactive();
    const now = Date.now();
    if (now - toyTopAt > 300) { toyTopAt = now; toyWin.moveTop(); }   // (his window comes to the front when clicked; with the room background it would hide the toy)
    const dg = Math.round(+deg || 0);
    if (dg !== toyDeg && now - toySpinAt > 30) { toySpinAt = now; toyDeg = dg; toyWin.webContents.executeJavaScript('document.getElementById("t")&&(document.getElementById("t").style.transform="rotate(' + Math.round(+deg || 0) + 'deg)")').catch(() => {}); }
  });
  ipcMain.on('desk:toyHide', () => hideToy());
  // ---------- the laser dot (app-laser.js): he flies after the mouse pointer anywhere on the screens ----------
  // A red dot sits on the pointer (drawn in the toy window, which clicks go through) and THIS process flies his window after it every 8 ms,
  // up into the air too, not only along the floor. He keeps a little behind and below the dot, so it is in front of his face and clicks
  // mostly still reach what is under the pointer. When the time is up (or he is clicked) he drops to the floor and runs back to where he was.
  // Only the pointer's position is used, nothing about the windows, so it needs no awareness level; in room mode he stays in his room.
  let chasing = false, chaseUntil = 0, chaseClicked = false;
  const LASER_PX = 30;
  // the dot: a soft breathing glow round a bright core that flickers and trembles a little, like a real laser in a hand (the same look as .laser-dot in styles.css)
  // (the dot is drawn at a fixed spot from the window's top left corner, not centred: on a scaled screen Windows can make a window that is moved
  // again and again a pixel bigger each time, and a centred dot then crept away from the pointer)
  const LASER_PAGE = 'data:text/html;charset=utf-8,' + encodeURIComponent('<!doctype html><style>body{margin:0;background:transparent;overflow:hidden}b,i{position:absolute;border-radius:50%}b{left:3px;top:3px;width:24px;height:24px;background:radial-gradient(circle,rgba(255,60,90,.6) 0,rgba(255,43,85,.22) 45%,transparent 70%);animation:g 1.1s ease-in-out infinite}i{left:10px;top:10px;width:10px;height:10px;background:radial-gradient(circle at 40% 40%,#fff 0 16%,#ff6a86 38%,#ff1f4b 75%);box-shadow:0 0 6px 2px rgba(255,43,85,.8);animation:j .14s steps(2) infinite}@keyframes g{50%{scale:1.3;opacity:.7}}@keyframes j{25%{translate:.6px -.4px;opacity:.85}50%{translate:-.5px .5px}75%{translate:.3px .6px;opacity:.9}}</style><b></b><i></i>');
  ipcMain.on('desk:chaseStop', () => { if (chasing) { chaseUntil = 0; chaseClicked = true; } });   // (clicked: he was caught, so he does not look round for the dot)
  ipcMain.handle('desk:chaseStart', async (_e, ms) => {
    if (!win || mode !== 'pet' || dragFrom || chasing || !wanderMode()) return false;
    const home = perch && perchOrigin ? place.within(perchOrigin, here()) : peekRest || win.getBounds();
    leavePerch(); peekRest = null; stopTween(); stopToyFollow();
    chasing = true; chaseClicked = false;
    chaseUntil = Date.now() + Math.max(2000, Math.min(30000, +ms || 15000));
    const dotWin = toyWindow(LASER_PX), ds = LASER_PX;
    toyImg = ''; toyPx = 0;   // (the toy window shows the dot now: the next toyShow loads the toy's picture again)
    try { dotWin.loadURL(LASER_PAGE); } catch (e) { /* no dot: he still chases the pointer */ }
    const all = areas(), b0 = win.getBounds();
    const box = { x: Math.min(...all.map((a) => a.x)), y: Math.min(...all.map((a) => a.y)), r: Math.max(...all.map((a) => a.x + a.width)), b: Math.max(...all.map((a) => a.y + a.height)) };
    const p = { x: b0.x, y: b0.y, vx: 0, vy: 0 }, game = {};
    let face = 1, last = Date.now(), sent = 0, topAt = 0, dotAt = null, prev = null, dotSpeed = 0;
    const ok = await new Promise((resolve) => {
      const timer = setInterval(() => {
        if (!win || mode !== 'pet') { stopTween(); return; }
        const now = Date.now(), dt = Math.min(0.034, (now - last) / 1000);
        last = now;
        try {
          const c = screen.getCursorScreenPoint(), bi = bodyIn(b0), bw = bi.r - bi.l, bh = bi.b - bi.t, mid = (bi.l + bi.r) / 2, midY = (bi.t + bi.b) / 2;
          if (prev) dotSpeed = dotSpeed * 0.7 + (Math.hypot(c.x - prev.x, c.y - prev.y) / Math.max(dt, 0.001)) * 0.3;
          prev = c;
          const chaseTo = { x: c.x - face * bw * 0.5 - mid, y: c.y + bh * 0.18 - midY };
          const ph = place.laserPhase(game, { now, x: c.x, y: c.y, speed: dotSpeed, gap: Math.hypot(chaseTo.x - p.x, chaseTo.y - p.y) });
          if (ph === 'chase') { if (c.x > p.x + mid + bw * 0.3) face = 1; else if (c.x < p.x + mid - bw * 0.3) face = -1; }   // (a little slack, so he does not flip back and forth)
          if ((ph === 'pounce' && game.faced !== game.at) || ph === 'caught') {   // he holds it in front of him: from the side that has room for him at the edge of the screens (also while it is dragged there)
            game.faced = game.at;
            const wx = game.holdX - face * bw * 0.6 - mid;
            if (wx < box.x - bi.l || wx > box.r - bi.r) face = -face;
          }
          // behind and below the dot while chasing (it is in front of his face), backed off and low while stalking, the dot held just in front of him once he pounces
          let to = chaseTo, max = 1500, K = 40;
          if (ph === 'stalk') { to = { x: c.x - face * bw * 0.62 - mid, y: c.y + bh * 0.22 - midY }; max = 80; }
          else if (ph === 'pounce') { to = { x: game.holdX - face * bw * 0.6 - mid, y: game.holdY + bh * 0.1 - midY }; max = 2600; K = 110; }
          else if (ph === 'caught') { to = { x: game.holdX - face * bw * 0.6 - mid, y: game.holdY + bh * 0.1 - midY }; max = 700; }   // (a slow drag takes him along)
          place.chaseStep(p, to, dt, max, K);
          // never out of the screens, and never below the floor (the top of the taskbar)
          if (p.x < box.x - bi.l) { p.x = box.x - bi.l; p.vx = Math.max(0, p.vx); }
          if (p.x > box.r - bi.r) { p.x = box.r - bi.r; p.vx = Math.min(0, p.vx); }
          if (p.y < box.y - bi.t) { p.y = box.y - bi.t; p.vy = Math.max(0, p.vy); }
          const floor = lowestY(screen.getDisplayNearestPoint({ x: Math.round(p.x + mid), y: Math.round(p.y + bi.b) }), b0);
          if (p.y > floor) { p.y = floor; p.vy = Math.min(0, p.vy); }
          win.setBounds({ x: Math.round(p.x), y: Math.round(p.y), width: b0.width, height: b0.height });
          if (!dotWin.isDestroyed()) {
            const nx = Math.round(c.x - ds / 2), ny = Math.round(c.y - ds / 2);
            // (its whole box is set every time: setting only the position let Windows grow it on a scaled screen)
            if (!dotAt || dotAt.x !== nx || dotAt.y !== ny) dotWin.setBounds({ x: nx, y: ny, width: ds, height: ds });
            dotAt = { x: nx, y: ny };
            if (!dotWin.isVisible()) dotWin.showInactive();
            if (now - topAt > 300) { topAt = now; dotWin.moveTop(); }
          }
          if (now - sent > 60) {
            sent = now;
            const z = zoom();   // (where the dot is from his face, in the page's own pixels, so his eyes follow it)
            win.webContents.send('desk:chase', Math.round(p.vx), Math.round(p.vy), face, ph, p.y >= floor - 1 ? 1 : 0, Math.round((c.x - (p.x + mid)) / z), Math.round((c.y - (p.y + bi.t + bh * 0.35)) / z));
          }
        } catch (e) { log('chase step failed', e && e.message); chaseUntil = 0; }
        if (now >= chaseUntil) { clearInterval(timer); tween = null; resolve(true); }
      }, 8);
      tween = { timer, done: resolve };
    });
    hideToy();
    // the dot went out: he hangs where he is for a moment and looks round for it (the page plays that), then drops
    if (ok && win && mode === 'pet' && !chaseClicked) {
      win.webContents.send('desk:chase', 0, 0, face, 'lost', 0, 0, 0);
      const stay = await new Promise((res) => { const tm = setTimeout(() => { tween = null; res(true); }, 1400); tween = { timer: tm, done: res }; });
      if (!stay) { chasing = false; return false; }
    }
    chasing = false;
    if (!ok || !win || mode !== 'pet') return false;
    // the dot is gone: he drops to the floor and runs back to where he was
    await throwWindow(Math.max(-600, Math.min(600, p.vx * 0.5)), Math.max(-600, Math.min(600, p.vy * 0.5)), home, false, { noSpin: true, maxBounces: 1 });
    return true;
  });
  // the wrecking ball: an overlay that draws the open windows breaking (wreck.js); the page throws the toy and says what it hit
  const wreck = require('./wreck').makeWreck({
    BrowserWindow,
    allowed: () => windows.available() && privacy.allows(prefs.awareness, 'wreck') && toyRoamOn(),
    display: () => screen.getDisplayMatching(win.getBounds()),
    frames,
    raise: () => { if (win) win.moveTop(); if (toyWin && !toyWin.isDestroyed() && toyWin.isVisible()) toyWin.moveTop(); }
  });
  ipcMain.handle('desk:wreckStart', async () => { if (!win || mode !== 'pet') return { ok: false, reason: 'mode' }; try { return await wreck.start(); } catch (e) { wreck.stop(); return { ok: false, reason: 'error' }; } });
  ipcMain.on('desk:wreckHit', (_e, i, k, x, y) => { try { wreck.hit(+i, +k, +x, +y); } catch (e) { /* the overlay is gone */ } });
  ipcMain.handle('desk:wreckFix', async () => { try { await wreck.fix(); } catch (e) { wreck.stop(); } });
  ipcMain.on('desk:wreckAbort', () => wreck.stop());
  // a celebration (birthday, Christmas...) the player said yes to: an overlay over the whole screen with the app's effects (celebrate.js; the page draws them)
  const celebrate = require('./celebrate').makeCelebrate({
    BrowserWindow,
    display: () => screen.getDisplayMatching(win.getBounds()),
    pageUrl: () => APP_URL,
    raise: () => { if (win) win.moveTop(); if (toyWin && !toyWin.isDestroyed() && toyWin.isVisible()) toyWin.moveTop(); }
  });
  ipcMain.handle('desk:celebrateFx', (_e, kind, o) => {
    if (!win || mode !== 'pet' || typeof kind !== 'string') return false;
    try {
      o = o && typeof o === 'object' ? o : {};
      // (the page measures in its own pixels, which Mini Fumu's size zooms: times the zoom gives screen pixels)
      const wb = win.getBounds(), db = screen.getDisplayMatching(wb).bounds, r = o.rect && typeof o.rect === 'object' ? o.rect : {}, z = zoom();
      return celebrate.start(kind, { name: o.name, ms: o.ms, total: o.total, lang: o.lang, rect: { x: wb.x - db.x + (+r.x || 0) * z, y: wb.y - db.y + (+r.y || 0) * z, w: (+r.w || 100) * z, h: (+r.h || 100) * z } });
    } catch (e) { celebrate.stop(); return false; }
  });
  ipcMain.on('desk:celebrateStop', () => celebrate.stop());
  app.on('before-quit', () => { quitting = true; wreck.stop(); celebrate.stop(); if (toyWin && !toyWin.isDestroyed()) toyWin.destroy(); });
  ipcMain.on('desk:installUpdate', installNow);
  setInterval(() => { if (updateReady && win && win.isVisible()) win.webContents.send('desk:updateReady'); }, 3 * 3600 * 1000);   // still waiting: a gentle reminder now and then
  // a reminder: bring Fumu back if he was hidden (without taking the keyboard from what you are doing)
  ipcMain.on('desk:reveal', () => { if (win && !win.isVisible()) { win.showInactive(); refreshMenus(); } });
  ipcMain.on('desk:menu', () => { log('menu'); if (win) menu().popup({ window: win }); });
  ipcMain.on('desk:hide', () => hideFumu());
  ipcMain.on('desk:petName', (_e, name) => {   // the name the player gave him: the menu and the settings window use it
    const n = typeof name === 'string' && name.trim() ? name.trim().slice(0, 16) : 'Fumu';
    if (n !== prefs.petName) { prefs.petName = n; savePrefs(); refreshMenus(); panel.push(); }
  });
  ipcMain.on('desk:camSettings', () => shell.openExternal('ms-settings:privacy-webcam'));   // Windows' own camera privacy page (the photoshoot's Open settings)
  ipcMain.on('desk:open', (_e, url) => openOutside(url));
  ipcMain.on('desk:copy', (_e, text) => { if (typeof text === 'string') clipboard.writeText(text.slice(0, 20000)); });

  // The page (the app itself) updates by itself because it is loaded from the web. This is for the shell: the
  // installed program. It checks GitHub's releases, downloads quietly and installs when Fumu is next closed.
  let autoUpdater = null;
  // what the updater is doing, for the menu and the settings window: idle, checking, downloading (with a percent), ready, none (up to date) or error
  let updateState = { state: 'idle', percent: 0, checkedAt: 0 };
  function setUpdate(state, extra) { updateState = Object.assign({ state, percent: 0, checkedAt: updateState.checkedAt }, extra || {}); refreshMenus(); panel.push(); }
  /** Restarts into the downloaded update (the window must really close, not go back to the small pet). */
  function installNow() { if (!updateReady || !autoUpdater) return; quitting = true; autoUpdater.quitAndInstall(); }
  function checkUpdates() {
    if (!autoUpdater || updateReady) return;
    setUpdate('checking');
    autoUpdater.checkForUpdates().catch((e) => { log('update check failed', e && e.message); setUpdate('error'); });
  }
  function setupUpdates() {
    if (!app.isPackaged) return;   // not when started from the source folder
    try { autoUpdater = require('electron-updater').autoUpdater; } catch (e) { return; }
    autoUpdater.autoDownload = true;
    autoUpdater.autoInstallOnAppQuit = true;
    autoUpdater.on('update-not-available', () => setUpdate('none', { checkedAt: Date.now() }));
    autoUpdater.on('update-available', () => { setUpdate('downloading'); if (win) win.webContents.send('desk:updateDownloading'); });
    autoUpdater.on('download-progress', (p) => setUpdate('downloading', { percent: Math.round((p && p.percent) || 0) }));
    autoUpdater.on('update-downloaded', () => { updateReady = true; if (win) win.webContents.send('desk:updateReady'); setUpdate('ready', { checkedAt: Date.now() }); panel.push(); if (tray) tray.setToolTip('Fumufumu (update ready: right-click the tray icon)'); refreshMenus(); log('update ready'); });
    autoUpdater.on('error', (e) => { log('updater', e && e.message); if (updateState.state === 'checking' || updateState.state === 'downloading') setUpdate('error'); });
    setTimeout(checkUpdates, 15000);
    setInterval(checkUpdates, 6 * 3600 * 1000);
  }

  // ---------- which program is in front (awareness level 2) ----------
  // Every few seconds the shell asks Windows for the file name of the program in front (never its title) and matches it against the short
  // list in programs.js. The page is told only the kind and the name of a listed program, "something else" for the rest, and whether it fills
  // the screen. It has to look the same twice in a row (about 5 s) before the page hears of it, so alt-tabbing past things says nothing.
  let programNow = null, programSent = '', programMaybe = '', programCount = 0, lastUnknown = null;
  function forgetProgram() { programNow = null; programSent = ''; programMaybe = ''; programCount = 0; if (win) win.webContents.send('desk:program', null); }
  function watchProgram() {
    setInterval(() => {
      if (!win || !privacy.allows(prefs.awareness, 'program') || !windows.available()) return;
      const f = windows.foreground();
      if (!f) return;   // nothing readable in front, or Fumu himself: keep what he knew
      const r = screen.screenToDipRect(null, f.rect), d = screen.getDisplayMatching(r).bounds;
      const full = Math.abs(r.x - d.x) <= 2 && Math.abs(r.y - d.y) <= 2 && r.width >= d.width - 2 && r.height >= d.height - 2;
      const now = programs.describe(f.exe, full, prefs.myGames);
      const progDisp = screen.getDisplayMatching(r).id;
      now.here = screen.getDisplayMatching(win.getBounds()).id === progDisp;   // (is it on the same screen as he is: only then does it cover him)
      if (now.kind === 'other' || now.kind === 'fullscreen') lastUnknown = f.exe;
      const key = JSON.stringify(now);
      if (key === programMaybe) programCount++; else { programMaybe = key; programCount = 1; }
      if (programCount >= 2 && key !== programSent) { programSent = key; programNow = now; programDisplay = progDisp; win.webContents.send('desk:program', now); log('program', now.kind, now.name); }
    }, 2500);
  }
  // the player teaches him a game he does not know: the last program he could not name gets that name
  function teachGame(name) {
    name = String(name || '').trim().slice(0, 40);
    if (!lastUnknown || !name) return false;
    prefs.myGames[lastUnknown] = name; savePrefs();
    programSent = ''; programMaybe = '';   // read it again, now as a game
    return true;
  }

  // ---------- the settings window (panel-main.js, panel.html): the bigger menu, with the shortcuts and some developer tools ----------
  function resetPosition() {
    if (!win) return;
    if (mode !== 'pet') applyMode('pet');   // (from the whole app too)
    if (!win.isVisible()) win.show();
    leavePerch(); stopTween(); peekRest = null; dragFrom = null; clearInterval(dragTimer);
    win.setBounds(place.defaultBounds(screen.getPrimaryDisplay().workArea, petSize()));
    restHere();
  }
  function diag() {
    const b = win ? win.getBounds() : null;
    return {
      version: app.getVersion(), channel: CHANNEL.name, electron: process.versions.electron, packaged: app.isPackaged, page: APP_URL,
      mode, bounds: b, home: { x: prefs.x, y: prefs.y, screen: prefs.screen || null, floor: prefs.floor }, lastScreens, lastThrow, zoom: zoom(), screens: screen.getAllDisplays().map((d) => d.id + ': ' + d.bounds.width + 'x' + d.bounds.height + ' (work ' + d.workArea.width + 'x' + d.workArea.height + ') @' + d.scaleFactor),
      onPerch: perch ? perch.id : null, awareness: prefs.awareness, program: programNow, lastUnknownProgram: lastUnknown, taughtGames: Object.keys(prefs.myGames).length, windowsSeen: prefs.perch && windows.available() && privacy.allows(prefs.awareness, 'perch') ? windows.list().length : null, perchesNow: prefs.perch && windows.available() && privacy.allows(prefs.awareness, 'perch') ? perchesNow().length : null,
      idleSeconds: powerMonitor.getSystemIdleTime(), idle, displaced, pointerOverFumu: solidNow, clickThrough: gamingNow(),
      shortcutsHeld: Object.assign({}, registered, hoverKeyOn), settingsFolder: app.getPath('userData')
    };
  }
  /** Looks a typed place up for the settings window's Weather section. @returns {Promise<{ok: boolean, places?: object[], error?: string}>} */
  async function weatherFind(name) {
    const q = String(name || '').trim().slice(0, 60);
    if (!q) return { ok: false, error: 'Type a city or postcode first.' };
    const ctl = new AbortController(), kill = setTimeout(() => ctl.abort(), 8000);
    try {
      const r = await fetch(weatherPlace.searchUrl(q, 8), { signal: ctl.signal });
      if (!r.ok) throw new Error('http ' + r.status);
      const places = weatherPlace.parse(await r.json());
      return places.length ? { ok: true, places } : { ok: false, error: 'No place found.' };
    } catch (e) { return { ok: false, error: 'Could not look it up (are you online?).' }; } finally { clearTimeout(kill); }
  }
  function action(name, arg) {
    if (!win) return false;
    switch (name) {
      case 'weatherFind': return weatherFind(arg);   // (the settings window looks a typed place up through the shell: it has no network of its own)
      case 'reload': win.webContents.reloadIgnoringCache(); return true;
      case 'devtools': win.webContents.openDevTools({ mode: 'detach' }); return true;
      case 'do': if (['wander', 'peek', 'nap', 'perch', 'sit', 'remind', 'claude', 'note'].includes(arg)) { if (mode !== 'pet') applyMode('pet'); win.webContents.send('desk:do', arg); } return true;
      case 'resetPosition': resetPosition(); return true;
      case 'teachGame': return teachGame(arg);
      case 'forgetGames': prefs.myGames = {}; savePrefs(); programSent = ''; programMaybe = ''; return true;
      case 'copyDiag': { const d = diag(); delete d.lastUnknownProgram; clipboard.writeText(JSON.stringify(d, null, 2)); return true; }
      case 'openData': shell.openPath(app.getPath('userData')); return true;
      case 'checkUpdates': checkUpdates(); return true;
      case 'installUpdate': installNow(); return true;
      case 'resetSettings': {
        const keep = { x: prefs.x, y: prefs.y, screen: prefs.screen, floor: prefs.floor };
        prefs = Object.assign({}, DEFAULTS, keep, { keys: keys.clean(null), moveSaved: true });   // (moveSaved: the old-switch change at start must not run again over a later movement choice)
        savePrefs(); app.setLoginItemSettings({ openAtLogin: false });
        setupKeys(); applyTop(); setSize('normal'); sendPrefs(); refreshMenus();
        return true;
      }
      default: return false;
    }
  }
  const panel = createPanel({
    state: () => ({
      prefs: Object.assign({ onTop: prefs.onTop, aboveFull: prefs.aboveFull, hotkeys: prefs.hotkeys, startWithWindows: app.getLoginItemSettings().openAtLogin }, publicPrefs(), { perch: prefs.perch, toyRoam: prefs.toyRoam, hideCushion: prefs.hideCushion }),
      keys: prefs.keys, channel: CHANNEL.name, privacy: { levels: privacy.LEVELS, always: privacy.ALWAYS, chatLevels: privacy.CHAT_LEVELS, moveLevels: privacy.MOVE_LEVELS }, keyList: keys.KEY_LIST, held: Object.assign({}, registered), canPerch: windows.available(), packaged: app.isPackaged, mode, petName: prefs.petName, update: updateReady, updateState
    }),
    set: setPref, rebind, action, diag,
    // developer tools: the page's own functions (window.deskDev in app-desktop.js), called by name from a fixed list with a plain value
    dev: async (cmd, arg) => {
      if (!win || win.isDestroyed() || !['state', 'clock', 'scene', 'run', 'animations', 'play', 'stop'].includes(cmd)) return null;
      if (mode !== 'pet' && cmd !== 'state' && cmd !== 'animations') applyMode('pet');
      const value = typeof arg === 'number' || typeof arg === 'string' ? arg : null;
      try { return await win.webContents.executeJavaScript('window.deskDev ? window.deskDev.' + cmd + '(' + JSON.stringify(value) + ') : null'); } catch (e) { return null; }
    }
  });
  setInterval(updateHoverKey, 120);
  watchProgram();

  app.on('second-instance', () => showFumu());
  app.on('window-all-closed', () => app.quit());
  app.on('will-quit', () => globalShortcut.unregisterAll());

  app.whenReady().then(() => {
    app.setAppUserModelId('com.laurmoe.nibble');
    // the page may only write to the clipboard and use the camera (the photoshoot; video only, never the microphone, and only the
    // app's own page); no location, notifications. Both handlers: Electron grants permission *checks* (which is how
    // navigator.clipboard.readText asks) when no check handler is set, so the request handler alone was not enough
    // (the app's own folder, not just its origin: another Pages site on the same account shares the origin)
    const ours = (url) => urls.ours(url, APP_URL);
    const pageOf = (wc, details) => (details && details.requestingUrl) || (wc && !wc.isDestroyed() ? wc.getURL() : '');
    const camOnly = (types) => Array.isArray(types) && types.length > 0 && types.every((t) => t === 'video');
    session.defaultSession.setPermissionRequestHandler((wc, permission, cb, details) => cb(permission === 'clipboard-sanitized-write'
      || (permission === 'media' && camOnly(details && details.mediaTypes) && ours(pageOf(wc, details)))));
    session.defaultSession.setPermissionCheckHandler((wc, permission, _origin, details) => permission === 'clipboard-sanitized-write'
      || (permission === 'media' && (details && details.mediaType) === 'video' && ours(pageOf(wc, details))));
    createWindow();
    watchCursor();
    setupKeys();
    screensBefore = screen.getAllDisplays();
    ['display-added', 'display-removed', 'display-metrics-changed'].forEach((e) => screen.on(e, screensChanged));
    watchIdle();
    const icon = nativeImage.createFromPath(path.join(__dirname, 'build', 'icon.png')).resize({ width: 32, height: 32 });
    tray = new Tray(icon);
    tray.setToolTip('Fumufumu');
    tray.on('click', () => { if (win && win.isVisible()) hideFumu(); else showFumu(); });
    refreshMenus();
    setupUpdates();
  });
}
