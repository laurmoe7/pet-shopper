// Sound and haptics, the eating queue, list actions and the emoji picker.
// These files are plain scripts that share one scope, loaded in the order listed in index.html.
'use strict';

// ---------- sound + haptics ----------
/**
 * Plays an eating sound unless quiet mode is on.
 * @param {string} kind A Sounds.play kind, e.g. "glug".
 */
var deskMuted = function () { return false; };   // the desktop app's volume slider (at zero) replaces this (app-desktop.js)
var deskVolume = function () { return 1; };   // ...and this: how loud, 0 to 1 (small Fumu only)
var swipeQuietUntil = 0;   // while an alert is being swiped away only its swoosh plays (set by swipeSound in app-send.js)
function sound(kind) { clickSounded = true; if (Date.now() < swipeQuietUntil && !/^swoosh/.test(kind)) return; if (!state.quiet && state.settings.sounds && !deskMuted()) Sounds.play(kind, deskVolume()); }
// every button and menu item makes a sound: handlers that play their own mark the click,
// and any click left silent gets a soft tap (switches play on/off from their change event)
var clickSounded = false;
document.addEventListener('click', function () { clickSounded = false; }, true);
document.addEventListener('click', function (e) {
  if (clickSounded) return;
  var b = e.target.closest('button, .menu-item');
  // a sheet's Done button closes it, and closing plays its own sound
  if (!b || b.disabled || e.target.closest('label') || (b.form && b.form.method === 'dialog')) return;
  sound('tap');
});
// phones only allow audio that starts from a tap, so wake the audio engine on the first one
document.addEventListener('pointerdown', function unlockAudio() {
  Sounds.unlock();
  document.removeEventListener('pointerdown', unlockAudio, true);
}, true);
/**
 * A short vibration on phones that support it.
 * @param {number|number[]} ms
 */
function buzz(ms) { try { if (state.settings.vibration && navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* ignore */ } }

// ---------- the eating queue ----------
// Taps update the list at once; Fumu works through what you checked in order.
var queue = Promise.resolve();
var pending = 0;
/**
 * Adds an animation job to the eating queue. Taps update the list at once; the pet works through the jobs in order.
 * @param {function(): Promise<*>} job
 */
function enqueue(job) {
  pending++;
  busy++;
  var g = eatGen;
  queue = queue.then(function () {
    if (g !== eatGen) return;   // (stopped before it began)
    return Promise.race([Promise.resolve(job()).catch(function (e) { if (e !== EAT_STOP) throw e; }), eatStopped]);
  }).catch(function (e) { if (e !== EAT_STOP) console.error(e); }).then(function () {
    pending--;
    busy--;
    if (!busy) { settle(); walkHome(); }
  });
}
// Switching away from the list stops the eating (or to-do) animations: stopEating bumps eatGen, the running job is dropped
// (eatStopped resolves), the waiting ones are skipped, and its later steps, wrapped in live() or started with later(), do nothing.
var eatGen = 0, EAT_STOP = { stopped: true }, eatStop = null;
var eatStopped = new Promise(function (r) { eatStop = r; });
/** Wraps a step of a queued animation: it only runs if the queue was not stopped meanwhile. @param {function(*): *} fn */
function live(fn) {
  var g = eatGen;
  return function (v) { if (g !== eatGen) throw EAT_STOP; return fn(v); };
}
/** setTimeout for a queued animation's little extras: skipped if the queue was stopped meanwhile. */
function later(fn, ms) { var g = eatGen; return setTimeout(function () { if (g === eatGen) fn(); }, ms); }
/**
 * Stops the eating animations smoothly: what is in the air fades where it is, the bubble fades, and he settles.
 * The list itself was already updated when the items were tapped, so nothing is lost.
 * @returns {boolean} Whether there was anything to stop.
 */
function stopEating() {
  if (!pending) return false;
  eatGen++;
  var done = eatStop;
  eatStopped = new Promise(function (r) { eatStop = r; });
  done();
  document.querySelectorAll('.flyer, .task-stamp, .trip-stamp, .confetti, .petal, .crumb, .note').forEach(fadeAway);
  document.querySelectorAll('.emoji-btn.gone').forEach(function (b) { b.classList.remove('gone'); });
  hushBubble();
  return true;
}
/** @returns {number} An animation speed factor; faster when several items are waiting. */
function speed() { return pending > 4 ? 0.4 : pending > 2 ? 0.6 : 1; }

/**
 * Queues the eating animation for a checked item: hop, chomp, reaction and sound.
 * @param {Item} item
 * @param {?DOMRect} fromRect Where the item's emoji was before the list re-rendered.
 * @param {?Object} [goals] What recordEaten counted, for the progress toast and unlock cheer.
 */
function eat(item, fromRect, goals) {
  if (state.mode === 'todo' && !item.treat) { doTask(item, fromRect); return; }   // to-dos aren't eaten (app-todo.js)
  enqueue(function () {
    stopWalk();
    var sp = speed();
    var nonfood = isBagged(item);
    var key = reactionOf(item);
    setFace(FACES.catching);
    var to = nonfood ? bagPoint() : mouthPoint();
    return fly(item.emoji, center(fromRect), to, { duration: 600 * sp, scaleTo: nonfood ? 0.15 : 0.5 }).then(live(function () {
      var r = REACTIONS[key] || REACTIONS[item.cat] || REACTIONS.pantry;
      var tired = isTired();   // up at night: happy but tired
      setFace(tiredFace(r.face));
      if (!nonfood) {
        pulse('chomp', 300);
        crumbs(mouthPoint(), CRUMB_COLORS[item.cat] || '#e8b04a', r.crumbs || 7);
        drift(['✦', '♥', '✧'], mouthPoint(), 3);
      }
      if (r.move) later(function () { var m = tiredMove(r.move); pulse(m[0], m[1]); }, nonfood ? 0 : 320);
      if (r.look && !tired) eyesDo(r.look);
      sound(L.soundFor(item));
      // shop items that aren't food get a comment in the personality's voice
      if (nonfood && key === item.cat) talk(Foods.kindOf(item.emoji), r.lines, 1400);
      else if (tired && !nonfood) say(pick(TIRED_YUM), 1400);
      else say(pick(r.lines), 1400);
      if (goals) goalToast(goals);
      var hold = 750 * sp;
      if (r.then) return wait(hold / 2).then(live(function () { setFace(tiredFace(r.then)); return wait(hold / 2); }));
      return wait(hold);
    })).then(live(function () {
      if (!nonfood && isFavourite(item)) {
        // its favourite kind of food: hearts and a happy wiggle
        setFace(tiredFace(FACES.love));
        pulse(isTired() ? 'hopsmall' : 'hop', 460);
        say(L.styleLine(personality(), pick(personality().lines), null, true), 1300);
        return wait(800 * sp);
      }
    })).then(live(function () {
      if (goals && goals.blocked === 'too-fast' && state.settings.fairPlayTips) {
        // a playful nudge rather than a telling-off
        setFace(FACES.suspicious);
        talk('quick', ['did you really buy that?', 'hmm, that was quick…', 'straight from the list?'], 1600);
        return wait(1100 * sp);
      }
    })).then(live(function () {
      if (goals && goals.unlocked.length) return cheerUnlocks(goals.unlocked);
    })).then(live(function () {
      if (!item.treat && pending === 1 && L.mood(state.items) === 'stuffed') return celebrate(goals && goals.trip);
    }));
  });
}

/**
 * Queues the spit-back animation for an item that was put back on the list.
 * @param {Item} item
 */
function spitBack(item) {
  if (state.mode === 'todo') { undoTask(item); return; }
  enqueue(function () {
    setFace(FACES.catching);
    pulse('spit', 360);
    sound('spit');
    var rect = rowEmojiRect(item.id);
    var btn = rect && document.querySelector('.item[data-id="' + item.id + '"] .emoji-btn');
    if (btn) btn.classList.add('gone');
    var to = rect ? center(rect) : { x: innerWidth / 2, y: innerHeight - 40 };
    var p = fly(item.emoji, mouthPoint(), to, { duration: 520, scaleFrom: 0.5, scaleTo: 1, spin: -160, lift: 40 });
    later(function () { setFace(FACES.sheepish); talk('spit', ['oops, sorry', 'spit! my bad', 'not yet? ok', 'ptoo!'], 1400); }, 200);
    return p.then(live(function () {
      if (btn) btn.classList.remove('gone');
      return wait(700);
    }));
  });
}

// the trip stamp: a rubber-stamp print (ink only, so it looks pressed onto the receipt's paper)
var TRIP_STAMP_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29.5"/><circle class="trip-ring" cx="32" cy="32" r="24"/><text x="32" y="29.5">TRIP</text><text class="trip-small" x="32" y="40.5">DONE ✓</text></svg>';
/** @returns {{x: number, y: number}} Where the trip stamp lands: on the receipt, or over his head where there is none. */
function tripStampSpot() {
  var r = receiptEl.hidden || document.documentElement.classList.contains('desktop-pet') ? null : receiptEl.getBoundingClientRect();
  if (r && r.width) return { x: r.left + r.width / 2, y: r.top + Math.min(r.height / 2, 34) };
  return holdPoint();
}
/**
 * The trip stamp thumps down at a point, stays a moment and fades.
 * @param {{x: number, y: number}} at
 * @returns {Promise<void>} Resolves when it has gone.
 */
function tripStampAt(at) {
  var el = document.createElement('div');
  el.className = 'trip-stamp';
  el.innerHTML = TRIP_STAMP_SVG;
  document.body.appendChild(el);
  var x = at.x - 32, y = at.y - 32;
  if (reduceMotion) { el.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(-8deg)'; return wait(1800).then(el.remove.bind(el)); }
  return el.animate([
    { transform: 'translate(' + x + 'px,' + (y - 24) + 'px) scale(2.2) rotate(-22deg)', opacity: 0 },
    { transform: 'translate(' + x + 'px,' + y + 'px) scale(.86) rotate(-6deg)', opacity: 1, offset: 0.14 },
    { transform: 'translate(' + x + 'px,' + y + 'px) scale(1.06) rotate(-9deg)', opacity: 1, offset: 0.24 },
    { transform: 'translate(' + x + 'px,' + y + 'px) scale(1) rotate(-8deg)', opacity: 1, offset: 0.32 },
    { transform: 'translate(' + x + 'px,' + y + 'px) scale(1) rotate(-8deg)', opacity: 1, offset: 0.82 },
    { transform: 'translate(' + x + 'px,' + (y - 10) + 'px) scale(.96) rotate(-8deg)', opacity: 0 }
  ], { duration: 2600, easing: 'ease-out', fill: 'forwards' }).finished.then(el.remove.bind(el), el.remove.bind(el));
}

/**
 * The all-done moment: belly pat, jingle, emoji confetti and petals. After a real shopping trip the trip
 * stamp thumps onto the receipt first (the stamp book's Trips) and he says which trip it was.
 * @param {{stamped: boolean, count: number}} [trip] What recordTripStamp gave for this list (shopping only).
 * @returns {Promise<void>}
 */
function celebrate(trip) {
  var stamped = !!(trip && trip.stamped);
  if (!stamped) return party();
  // the stamp first: he nods along with the thump, then the party
  sound('stamp');
  tripStampAt(tripStampSpot());
  setFace(tiredFace(FACES.nod));
  pulse(isTired() ? 'rocksmall' : 'nod', 700);
  buzz(18);
  showToast('🛒', 'Trip #' + trip.count + ' stamped!', true, 3400);
  return wait(650).then(live(function () { return party(trip.count); }));
}
/**
 * The party part of the all-done moment.
 * @param {number} [stampNo] The trip stamp just given, when there was one: he says so.
 * @returns {Promise<void>}
 */
function party(stampNo) {
  var eaten = state.items.filter(function (i) { return i.done; }).map(function (i) { return i.emoji; });
  var todo = state.mode === 'todo';   // all the tasks done: proud rather than full
  setFace(tiredFace(todo ? FACES.tada : FACES.party));
  pulse(todo ? (isTired() ? 'hopsmall' : 'hophop') : 'pat', todo ? 1500 : 1700);
  sound('party');
  if (todo) talk(isTired() ? 'todoAllTired' : 'todoAll', isTired() ? ['all done… *yawn*… so proud!', 'list empty… sleepy now ♡'] : ['all done! so proud!', 'to-do list: empty!', 'you did it all! ✧', 'what a day! ♡'], 2200);
  else if (stampNo) talk(isTired() ? 'tripStampTired' : 'tripStamp', isTired() ? ['trip {n}… *yawn*… stamped ♡', 'stamped… so full… zzz'] : ['trip {n}, stamped! ♡', 'that\'s {n} trips together!', 'stamped! best trip ever!', 'full belly, full book ✧'], 2200, { n: stampNo });
  else if (isTired()) talk('fullTired', ['so full… *yawn*… thank you!', 'best late trip ever…', 'full and sleepy ♡'], 2200);
  else talk('full', ['so full! thank you!', 'best trip ever!', '*happy belly pat*'], 2200);
  buzz([20, 60, 20]);
  if (!reduceMotion) {
    var from = mouthPoint();
    eaten.slice(0, 14).forEach(function (e, i) {
      var a = (Math.PI * 2 * i) / Math.min(eaten.length, 14) + Math.random() * 0.4;
      var d = 80 + Math.random() * 60;
      var el = emojiImg(e, ''); el.className = 'confetti';
      document.body.appendChild(el);
      el.animate([
        { transform: 'translate(' + (from.x - 11) + 'px,' + (from.y - 11) + 'px) scale(.3)', opacity: 1 },
        { transform: 'translate(' + (from.x - 11 + Math.cos(a) * d) + 'px,' + (from.y - 11 + Math.sin(a) * d * 0.6 + 20) + 'px) scale(1) rotate(' + (Math.random() * 360) + 'deg)', opacity: 1, offset: 0.6 },
        { transform: 'translate(' + (from.x - 11 + Math.cos(a) * d * 1.1) + 'px,' + (from.y + Math.sin(a) * d * 0.6 + 120) + 'px) scale(.8)', opacity: 0 }
      ], { duration: 1400, easing: 'ease-out' }).finished.then(el.remove.bind(el));
    });
    petals(from, 16);
  }
  return wait(2400);
}

// ---------- list actions ----------
/**
 * Adds a typed item to the to-buy list and lets the pet react.
 * @param {string} text
 * @returns {?Object} The new item (null when the text was empty).
 */
function addItem(text) {
  text = text.trim();
  if (!text) return null;
  var item = L.createItem(text, state.overrides, newId(), Date.now(), state.mode);
  L.addToList(state.items, item);
  if (state.mode === 'todo') state.items = L.sortByDue(state.items, todayKey());   // an undated task goes above the ones for later days
  freshIds[item.id] = true;
  save();
  render();
  // asleep, it doesn't wake up for this: it only mumbles in its sleep
  if (baseState() === 'sleepy') { pulse('rocksmall', 1300); say(pick(state.mode === 'todo' ? ['tomorrow…', 'mm… later…', 'to-do… zzz'] : ['for me…', 'mm… yum…', 'snack…']), 1300); return item; }
  if (state.mode === 'todo') { addedTask(item); return item; }
  if (!busy) {
    pulse('nod', 900);   // the "fumu fumu" nod, with happy closed eyes
    setFace(FACES.nod);
    setTimeout(function () { if (!busy) settle(); }, 950);
  }
  // something you buy a lot gets a remark from its history; the rest get a quick cheer
  var memory = L.memoryLine(state.pet, text);
  if (memory) talk(memory.key, MEMORY_LINES[memory.key], 1900, memory.vars);
  else say(item.cat === 'mystery' ? 'ooh, mystery!' : pick(['fumu fumu~', 'mhm, mhm!', 'fumu fumu~', 'ooh!', 'for me?', 'yes please', 'noted!']), 1300);
  return item;
}
// what Fumu says about things you buy often ({item}, {n} times, #{rank} in the Top 10)
var MEMORY_LINES = {
  memoryTop: ['{item} again? your #1!', 'ah, {item}, my favourite to see', '{item}! {n} times now'],
  memoryFav: ['{item} is #{rank} in the Top 10!', 'we do love {item}', '{item} again, {n} times now'],
  memoryRegular: ['{item}, a regular!', 'oh, {item} again']
};

/**
 * The item as the goal rules should see it. With the dev menu's "skip the
 * 15-minute wait" on, it looks like it has been on the list for ages.
 * @param {Item} item
 * @returns {Item}
 */
function rulesItem(item) {
  if (!state.dev.noWait) return item;
  var copy = {};
  Object.keys(item).forEach(function (k) { if (k !== 'added') copy[k] = item[k]; });
  return copy;
}

/**
 * Counts an eaten item towards goals and tastes (the Top 10 is counted separately).
 * Shared by ticking an item off and by feeding a treat.
 * @param {Item} item  Gets `counted`, `countedDay` and `tasted` so putting it back can undo them.
 * @param {Date} now
 * @returns {Object} What recordEaten counted, plus any personalities this bite earned.
 */
function creditEaten(item, now) {
  var openBefore = Personalities.filter(personalityOpen);
  var goals = L.recordEaten(state.pet, rulesItem(item), now, Achievements);
  item.counted = goals.counted;
  item.countedDay = L.dayKey(now);
  item.tasted = L.recordTaste(state.pet, rulesItem(item), now);
  // personalities this bite just earned are cheered like other unlocks
  Personalities.filter(personalityOpen).forEach(function (p) {
    if (openBefore.indexOf(p) === -1) goals.unlocked.push({ icon: p.icon, unlocks: { kind: 'personality', id: p.id, label: p.label } });
  });
  return goals;
}

/**
 * Checks an item off (the pet eats it) or puts it back (the pet spits it out).
 * @param {string} id
 */
function toggle(id) {
  var fromRect = rowEmojiRect(id);
  var result = L.toggleDone(state.items, id);
  var item = result.item;
  if (!item) return;
  state.items = result.items;
  freshIds[item.id] = true;
  var now = new Date(), goals = null;
  var wasAsleep = item.done && baseState() === 'sleepy' && L.isNight(petNow());
  var todoMode = state.mode === 'todo';   // to-dos don't count for goals, tastes or the Top 10
  var shared = !todoMode && state.shopList === 'shared', me = shared && typeof houseMe === 'function' ? houseMe() : '';
  // a trip on the shared list counts only what this person ticked (the others' ticks are for their own pets)
  var tripItems = shared ? state.items.filter(function (i) { return i.done && i.doneWho === me || i === item; }) : state.items;
  if (item.done) {
    if (typeof plantWater === 'function') plantWater();   // the little plant gets its drink for the day (app-plant.js)
    if (L.isNight(petNow())) {   // checking anything off (either list) gets him out of bed for a while, and the light comes on
      setBellAwake(true);
      var bed = bedtime();
      if (bed.dark) { bed.dark = false; saveBedtime(bed); }
    }
    if (!todoMode) state.pet.dozing = ''; // a snack wakes it up (a task only wakes it for a moment, then it goes back to sleep)
    if (!todoMode) {
      goals = creditEaten(item, now);
      item.fav = L.recordFavourite(state.pet, rulesItem(item), now) || undefined;
    }
    if (!todoMode && L.mood(state.items) === 'stuffed') {
      var trip = L.recordTrip(state.pet, tripItems.map(rulesItem), now, Achievements);
      goals.counted = goals.counted.concat(trip.counted);
      goals.capped = goals.capped.concat(trip.capped);
      goals.unlocked = goals.unlocked.concat(trip.unlocked);
      goals.trip = L.recordTripStamp(state.pet, tripItems.map(rulesItem), now);   // the stamp book's Trips (celebrate shows it)
    }
  } else if (!todoMode) {
    // putting it back takes today's count back, so ticking on and off can't farm goals
    L.refundEaten(state.pet, item, now, Achievements);
    if (item.tasted) L.refundTaste(state.pet, item);
    delete item.tasted;
    if (item.fav) L.refundFavourite(state.pet, item.fav, now);
    delete item.fav;
    delete item.counted;
    delete item.countedDay;
  }
  if (!todoMode) { if (item.done) item.doneAt = Date.now(); else delete item.doneAt; }   // when it was ticked: shopping right now keeps Fumu up at night
  if (shared && item.done) { item.doneWho = me; if (houseName()) item.doneBy = houseName(); else delete item.doneBy; }   // "ticked by" on the others' lists
  else { delete item.doneWho; delete item.doneBy; }
  if (todoMode) { repeatTask(item); L.addStamp(state.pet, item.cat, item.done ? 1 : -1); }   // the stamp book
  buzz(12);
  save();
  render();
  if (item.done && wasAsleep && !reduceMotion) {
    // asleep: it wakes with a start first, then eats
    busy++;
    var ms = wakeForSnack();
    setTimeout(function () { busy--; eat(item, fromRect, goals); }, ms);
  } else if (item.done) eat(item, fromRect, goals);
  else spitBack(item);
}

/**
 * Deletes an item from the list.
 * @param {string} id
 */
function removeItem(id) {
  state.items = state.items.filter(function (i) { return i.id !== id; });
  save();
  render();
}

/**
 * Applies an emoji picked in the picker and remembers it for that word.
 * @param {string} id
 * @param {string} emoji
 */
function setEmoji(id, emoji) {
  if (!L.pickEmoji(state, id, emoji)) return;
  save();
  render();
  if (!busy) { pulse('hop', 460); say('ooh, new look!', 1100); }
}

// ---------- picker ----------
var pickerFor = null;
/** Fills the picker with the emoji for the list on show: foods for shopping, tasks for the to-do list. */
function fillPicker() {
  if (pickerGrid.dataset.mode === state.mode) return;
  pickerGrid.dataset.mode = state.mode;
  pickerGrid.replaceChildren.apply(pickerGrid, (state.mode === 'todo' ? Tasks.all : Foods.all).map(function (e) {
    var b = document.createElement('button');
    b.type = 'button';
    b.dataset.emoji = e;
    b.setAttribute('aria-label', e);
    b.appendChild(emojiImg(e, ''));
    return b;
  }));
}
/**
 * Opens the emoji picker for one item.
 * @param {string} id
 */
function openPicker(id) {
  var item = find(id);
  if (!item) return;
  pickerFor = id;
  fillPicker();
  pickerName.textContent = '“' + item.text + '”';
  pickerGrid.querySelectorAll('button').forEach(function (b) {
    b.setAttribute('aria-pressed', b.dataset.emoji === item.emoji ? 'true' : 'false');
  });
  openDialog(picker);
}
/** Closes the emoji picker. */
function closePicker() { if (picker.close) picker.close(); else picker.removeAttribute('open'); pickerFor = null; }
pickerGrid.addEventListener('click', function (e) {
  var b = e.target.closest('button');
  if (!b || !pickerFor) return;
  var id = pickerFor;
  closePicker();
  sound('pick');
  setEmoji(id, b.dataset.emoji);
});
deleteBtn.addEventListener('click', function () {
  var id = pickerFor;
  closePicker();
  if (id) { sound('remove'); removeItem(id); }
});
picker.addEventListener('click', function (e) { if (e.target === picker) closePicker(); });
