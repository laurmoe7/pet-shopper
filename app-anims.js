// Developer tool: the animation player. Pick any of Fumu's animations by name and watch it on the pet:
// body moves, faces, arms, eyes, mouths, extras, the idle moves, the to-do moves, a few specials and the sounds.
// Opened from Options > Developer tools. These files are plain scripts that share one scope, loaded in the order listed in index.html.
'use strict';

var animSheet = $('animSheet'), animList = $('animList'), animFilter = $('animFilter'), animStatus = $('animStatus'), animRepeat = $('animRepeat');
var BODY_MOVES = [['wiggle', 900], ['twirl', 800], ['peek', 1400], ['bob', 1400], ['shuffle', 1500], ['boogie', 1500], ['rock', 1900], ['roly', 2800], ['rocksmall', 1300],
  ['sniff', 1700], ['stroll', 3600], ['waddle', 1800], ['scoot', 1400], ['sit', 2600], ['hop', 500], ['hopsmall', 450], ['hophop', 1500], ['chomp', 360], ['spit', 450],
  ['stretch', 1100], ['pat', 1300], ['nod', 900], ['tilt', 1800], ['flop', 2400], ['spinhop', 900], ['shiver', 700]];
var ANIM_ARMS = ['rest', 'idle', 'listen', 'reach', 'nom', 'hold', 'cover', 'carry', 'cheer', 'fan', 'clench', 'pat', 'eyerub', 'rub', 'scratch', 'grab', 'disco', 'royal'];
var ANIM_EYES = ['open', 'closed', 'happy', 'sparkle', 'squint'];
var ANIM_MOUTHS = ['smile', 'open', 'o', 'wavy', 'chew'];
var ANIM_EXTRAS = ['hearts', 'sparkles', 'zzz', 'steam', 'question', 'sweat', 'shock', 'redface', 'cheeks'];

/** @returns {string} A short name for an idle move, taken from what its code does (they are unnamed in the list). */
function idleName(run, i) {
  var src = String(run), m = src.match(/pulse\('(\w+)'/) || src.match(/FACES\.(\w+)/) || src.match(/(lookAround|bellyJiggle|handDance|chorusDance|partyDance|halloweenDance|discoDance|bunnyDance|kingsDance|eyesDo|drift)\(/);
  return (i + 1) + ' ' + (m ? m[1] : 'move');
}
/** @returns {{group: string, name: string, run: function(): (number|undefined)}[]} Everything the player can run. */
function animCatalogue() {
  var out = [];
  function add(group, name, run) { out.push({ group: group, name: name, run: run }); }
  BODY_MOVES.forEach(function (m) { add('Body moves', m[0], function () { pulse(m[0], m[1]); return m[1]; }); });
  add('Body moves', 'morning exercise', morningExercise);
  add('Body moves', 'hand dance', handDance);
  add('Body moves', 'chorus dance', chorusDance);
  add('Body moves', 'party dance (the birthday one)', partyDance);
  ['rain', 'storm', 'snow', 'cold', 'hot'].forEach(function (k) { add('Weather', 'weather: ' + k + (k === 'rain' ? ' (leaf)' : k === 'storm' ? ' (leaf, thunderbolts)' : k === 'hot' ? ' (fan, heat waves)' : ''), function () { return wxPlay(k); }); });
  add('Weather', 'weather: back to the real one', function () { return wxPlay('real'); });
  add('Plant', 'plant: water it (the next stage)', function () { devPlantGrow(); return 4000; });
  add('Plant', 'plant: start over with a seed', function () { devPlantReset(); return 1500; });
  add('Body moves', 'monster mash (the Halloween dance)', halloweenDance);
  add('Body moves', 'disco dance (the New Year\'s Day one)', discoDance);
  add('Body moves', 'bunny dance (the Easter one)', bunnyDance);
  add('Body moves', 'royal dance (the King\'s Day one)', kingsDance);
  Object.keys(SQUISH).forEach(function (k) {
    if (k !== 'exercise' && !BODY_MOVES.some(function (m) { return m[0] === k; })) add('Body moves', k + ' (squash only)', function () { svgSquish(SQUISH[k]); return SQUISH[k].ms; });
  });
  Object.keys(FACES).forEach(function (k) { add('Faces', k, function () { setFace(FACES[k]); return 2600; }); });
  ANIM_ARMS.forEach(function (a) { add('Arms', a, function () { setFace({ eyes: 'open', mouth: 'smile', arms: a, x: [] }); return 2600; }); });
  ANIM_EYES.forEach(function (e) { add('Eyes', e, function () { setFace({ eyes: e, mouth: 'smile', arms: 'idle', x: [] }); return 2600; }); });
  add('Eyes', 'wide', function () { eyesDo('wide'); return 1200; });
  add('Eyes', 'squint (scaled)', function () { eyesDo('squint'); return 1400; });
  ANIM_MOUTHS.forEach(function (m) { add('Mouths', m, function () { setFace({ eyes: 'open', mouth: m, arms: 'idle', x: [] }); return 2600; }); });
  ANIM_EXTRAS.forEach(function (x) { add('Extras', x, function () { setFace({ eyes: 'open', mouth: 'smile', arms: 'idle', x: [x] }); return 2800; }); });
  IDLE_MOVES.forEach(function (m, i) { add('Idle moves', idleName(m.run, i) + (m.night ? ' (night)' : ''), function () { return m.run() || 1800; }); });
  [['write on the clipboard', function () { writeOnClipboard(function () { say('scribble scribble', 1300); }); return 3600; }],
   ['inspect with the glass', function () { inspectList(); return 4600; }],
   ['look over the list', function () { lookOverList(); return 2800; }]].forEach(function (m) {
    add('To-do moves', m[0], function () {
      if (!isTodo()) { say('switch to the to-do list first', 1800); return 1200; }
      return m[1]();
    });
  });
  ['l', 'r', 't'].forEach(function (w) {
    add('Specials', 'hit the ' + ({ l: 'left wall', r: 'right wall', t: 'ceiling' })[w], function () { if (window.wallHit) window.wallHit(w, .6); else say('only in the small pet window', 1800); return 800; });
  });
  add('Specials', 'toy pops back in (after the birthday party)', function () { bdayToyAway(false); return 1000; });
  add('Specials', 'spinner spin (the fidget spinner in his paw: spins up, runs, slows, rests)', function () {
    var outfit = state.pet.outfit, before = outfit.hand;
    outfit.hand = 'spinner'; dressUp(pet, outfit);
    setTimeout(function () { outfit.hand = before; dressUp(pet, outfit); }, 7200);
    return 7400;
  });
  add('Specials', 'yo-yo bob (the yo-yo in his paw, for a few seconds)', function () {
    var outfit = state.pet.outfit, before = outfit.hand;
    outfit.hand = 'yoyo'; dressUp(pet, outfit);
    setTimeout(function () { outfit.hand = before; dressUp(pet, outfit); }, 4200);
    return 4400;
  });
  [['jellyfish hat (the tentacles sway, a soft glow as at night)', 'hat', 'jellyhat'], ['noodle swing (the noodles on the chopsticks in his paw)', 'hand', 'chopsticks'], ['noodle locks (the noodles under the bowl hat sway beside his face)', 'hat', 'ramenhat'], ['bubble wand (bubbles drift up and fade)', 'hand', 'bubblewand']].forEach(function (m) {
    add('Specials', m[0], function () {
      var outfit = state.pet.outfit, before = outfit[m[1]];
      outfit[m[1]] = m[2]; dressUp(pet, outfit); pet.classList.add('jelly-lit');
      setTimeout(function () { outfit[m[1]] = before; dressUp(pet, outfit); pet.classList.remove('jelly-lit'); }, 5200);
      return 5400;
    });
  });
  add('Specials', 'held thing: put away while eating, then pops back into his paw', function () {
    if (!pet.classList.contains('holding')) { say('put something in his hand first', 1800); return 1200; }
    setFace({ eyes: 'happy', mouth: 'chew', arms: 'nom', x: ['cheeks'] });
    setTimeout(function () { setFace({ eyes: 'open', mouth: 'smile', arms: 'idle', x: [] }); }, 1400);
    return 2200;
  });
  add('Specials', 'trip stamp (thumps onto the receipt)', function () { sound('stamp'); tripStampAt(tripStampSpot()); return 2600; });
  add('Specials', 'trip done (stamp and party)', function () { celebrate({ stamped: true, count: ((state.pet.stamps || {}).trip || 0) + 1 }); return 3200; });
  add('Specials', 'belly jiggle', function () { bellyJiggle(); return 1300; });
  add('Specials', 'look around', function () { lookAround(); return 2200; });
  add('Specials', 'hum', function () { hum(); setFace(FACES.dreamy); pulse('bob', 1400); return 1800; });
  add('Specials', 'goodnight kiss', function () { kissGoodnight(); return 2600; });
  add('Specials', 'snore', function () { snore(); return 2400; });
  add('Specials', 'nap (22 seconds, tap to wake)', function () { return napNow(22000, true) || 600; });
  if (window.deskDo) {
    add('Desktop', 'wander along the screen', function () { return window.deskDo('wander') || (say('only in the small pet window', 1800), 1200); });
    add('Desktop', 'peek round the edge', function () { return window.deskDo('peek') || (say('only in the small pet window', 1800), 1200); });
    add('Desktop', 'hop on a window / down', function () { return window.deskDo('perch') || (say('only in the small pet window', 1800), 1200); });
  }
  add('Specials', 'wake with a start', function () { return wakeForSnack(); });
  add('Specials', 'steal an emoji (shopping list, in the app)', function () { return stealNow(true) ? 4200 : (say('nothing to steal: needs a shopping list item on show', 2000), 600); });
  add('Specials', 'laser dot chase (move the pointer)', function () { busy--; laserPlay(); busy++; return laserOn ? 20500 : 600; });
  add('Specials', 'laser: stalk and wiggle', function () { return laserDemo('stalk'); });
  add('Specials', 'laser: pounce', function () { return laserDemo('pounce'); });
  add('Specials', 'laser: caught it (kneading)', function () { return laserDemo('caught'); });
  add('Specials', 'laser: where did it go?', function () { return laserDemo('lost'); });
  add('Specials', 'spit the emoji back (poke him after it)', function () { if (stolen && stolen.phase === 'eaten') { stealSpit(); return 3200; } say('he has not taken one', 1500); return 600; });
  add('Specials', 'hearts drifting', function () { drift(['♥', '✦', '♥'], petTop(), 4); return 2200; });
  Sounds.kinds.forEach(function (k) { add('Sounds', k, function () { sound(k); return 900; }); });
  return out;
}

var animItems = [], animTimer = null, animCurrent = null;
/** Draws the groups of buttons, leaving out any that don't match the typed filter. */
function renderAnims() {
  var q = animFilter.value.trim().toLowerCase(), groups = {}, order = [];
  animItems.forEach(function (it, i) {
    if (q && it.name.toLowerCase().indexOf(q) === -1 && it.group.toLowerCase().indexOf(q) === -1) return;
    if (!groups[it.group]) { groups[it.group] = []; order.push(it.group); }
    groups[it.group].push(i);
  });
  animList.replaceChildren.apply(animList, order.map(function (g) {
    var sec = document.createElement('section');
    var h = document.createElement('h3');
    h.textContent = g;
    var row = document.createElement('div');
    row.className = 'anim-chips';
    groups[g].forEach(function (i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'anim-chip'; b.dataset.i = i; b.textContent = animItems[i].name;
      b.setAttribute('aria-pressed', String(animCurrent === i));
      row.appendChild(b);
    });
    sec.append(h, row);
    return sec;
  }));
  if (!order.length) animList.textContent = 'Nothing matches.';
}
/** Stops the one that is playing (and any repeat), and puts the pet back in its resting face. */
function animStop() {
  clearTimeout(animTimer);
  animTimer = null;
  if (animCurrent !== null) { animCurrent = null; animStatus.textContent = 'Stopped.'; if (!busy) settle(); renderAnims(); }
}
/** Plays one animation on the pet; with Repeat on it plays again until you stop it or pick another. */
function animPlay(i) {
  clearTimeout(animTimer);
  animCurrent = i;
  var it = animItems[i], ms;
  busy++;
  stopWalk();
  try { ms = it.run(); } catch (e) { ms = 600; animStatus.textContent = 'Could not play ' + it.name + ': ' + e.message; }
  if (typeof ms !== 'number' || !isFinite(ms)) ms = 1800;
  animStatus.textContent = 'Playing: ' + it.group + ' › ' + it.name + (animRepeat.checked ? ' (repeating)' : '');
  renderAnims();
  animTimer = setTimeout(function () {
    busy--;
    if (animRepeat.checked && animSheet.open && animCurrent === i) { animPlay(i); return; }
    animCurrent = null;
    if (!busy) settle();
    animStatus.textContent = 'Done: ' + it.name;
    renderAnims();
  }, Math.max(500, ms) + 500);
}
animList.addEventListener('click', function (e) {
  var b = e.target.closest('.anim-chip');
  if (!b) return;
  if (animCurrent !== null) { clearTimeout(animTimer); busy = Math.max(0, busy - 1); }   // pick another while one is playing
  animPlay(+b.dataset.i);
});
animFilter.addEventListener('input', renderAnims);
$('animStop').addEventListener('click', function () { if (animCurrent !== null) busy = Math.max(0, busy - 1); animStop(); });
$('animBtn').addEventListener('click', function () {
  devSheet.close();
  animItems = animCatalogue();
  animStatus.textContent = animItems.length + ' animations. Tap a name to play it.';
  animFilter.value = '';
  renderAnims();
  openDialog(animSheet);
});
animSheet.addEventListener('close', function () { if (animCurrent !== null) busy = Math.max(0, busy - 1); animStop(); });
animSheet.addEventListener('click', function (e) { if (e.target === animSheet) animSheet.close(); });
