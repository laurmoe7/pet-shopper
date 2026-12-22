const test = require('node:test');
const assert = require('node:assert/strict');
const { PetLogic, Wardrobe, Decor } = require('./load');

function ids() { let n = 0; return () => 'id' + (n++); }

test('a first launch opens with the sample list and the default pet', () => {
  const s = PetLogic.parseState(null, ids());
  assert.equal(s.items.length, 8);
  assert.equal(s.items[0].text, 'Bananas');
  assert.equal(s.items[0].emoji, '🍌');
  assert.ok(s.items.every((i) => !i.done));
  assert.deepEqual(s.pet, { name: 'Fumu', species: 'birdie', skin: 'pigeon', outfit: { hat: 'none', body: 'none', face: 'none', mouth: 'none', neck: 'none', hand: 'none', feet: 'none' }, achievements: {}, room: {}, closet: [], personality: 'foodie', tastes: {}, stamps: {}, gifts: {}, prizes: {}, plant: { water: 0, last: 0 }, favourites: {}, dozing: '', treats: { day: '', used: [] }, guard: { day: '', words: [], lastSeen: 0, trip: '' } });
});

test('broken saved data falls back to a fresh start', () => {
  const s = PetLogic.parseState('{not json', ids());
  assert.equal(s.items.length, 8);
  assert.equal(s.pet.name, 'Fumu');
});

test('name, species and hat survive a save and load', () => {
  const s = PetLogic.parseState(null, ids());
  s.pet.name = 'Mugi';
  s.pet.species = 'birdie';
  s.pet.skin = 'parrot';
  s.pet.outfit.hat = 'sunhat';
  s.pet.outfit.face = 'shades';
  const back = PetLogic.parseState(JSON.stringify(s), ids());
  assert.deepEqual(back.pet, { name: 'Mugi', species: 'birdie', skin: 'parrot', outfit: { hat: 'sunhat', body: 'none', face: 'shades', mouth: 'none', neck: 'none', hand: 'none', feet: 'none' }, achievements: {}, room: {}, closet: [], personality: 'foodie', tastes: {}, stamps: {}, gifts: {}, prizes: {}, plant: { water: 0, last: 0 }, favourites: {}, dozing: '', treats: { day: '', used: [] }, guard: { day: '', words: [], lastSeen: 0, trip: '' } });
  assert.deepEqual(back.items, s.items);
});

test('older saves without pet details get the defaults', () => {
  const old = JSON.stringify({ items: [], overrides: {}, quiet: true });
  const s = PetLogic.parseState(old, ids());
  assert.deepEqual(s.pet, { name: 'Fumu', species: 'birdie', skin: 'pigeon', outfit: { hat: 'none', body: 'none', face: 'none', mouth: 'none', neck: 'none', hand: 'none', feet: 'none' }, achievements: {}, room: {}, closet: [], personality: 'foodie', tastes: {}, stamps: {}, gifts: {}, prizes: {}, plant: { water: 0, last: 0 }, favourites: {}, dozing: '', treats: { day: '', used: [] }, guard: { day: '', words: [], lastSeen: 0, trip: '' } });
  assert.equal(s.quiet, true);
  const noHat = PetLogic.parseState(JSON.stringify({ items: [], pet: { name: 'Bo', species: 'cow' } }), ids());
  assert.deepEqual(noHat.pet, { name: 'Bo', species: 'cow', skin: '', outfit: { hat: 'none', body: 'none', face: 'none', mouth: 'none', neck: 'none', hand: 'none', feet: 'none' }, achievements: {}, room: {}, closet: [], personality: 'foodie', tastes: {}, stamps: {}, gifts: {}, prizes: {}, plant: { water: 0, last: 0 }, favourites: {}, dozing: '', treats: { day: '', used: [] }, guard: { day: '', words: [], lastSeen: 0, trip: '' } });
});

test('wardrobe hats have unique ids and a drawing', () => {
  const hatIds = Wardrobe.map((w) => w.id);
  assert.deepEqual(hatIds, ['tophat', 'butterflyclip', 'redribbon', 'goggles', 'catfriend', 'maid', 'sunhat', 'cap', 'hoodie', 'pighoodie', 'berrydress', 'lilacdress', 'overalls', 'picnicdress', 'sailordress', 'raincoat', 'sweater', 'tuxedo', 'pyjamas', 'aloha', 'beesuit', 'kimono', 'jersey', 'denimjacket', 'duckfloat', 'hardhat', 'bandana', 'headphones', 'chefhat', 'knight', 'beret', 'bananapeel', 'trashlid', 'clownwig', 'jestercap', 'cowboyhat', 'sidecap', 'beanie', 'mushroom', 'eggshell', 'sprout', 'propeller', 'piratehat', 'nightcap', 'halo', 'daisycrown', 'rainhat', 'partyhat', 'santahat', 'witchhat', 'newyearhat', 'bunnyears', 'kingscrown', 'scarf', 'boa', 'toast', 'leaf', 'hay', 'necktie', 'uglytie', 'bowtie', 'bell', 'pearls', 'lei', 'medal', 'ruff', 'neckerchief', 'locket', 'mustache', 'lollipop', 'rose', 'boots', 'featherslides', 'bunnyslippers', 'cowboyboots', 'clogs', 'clownshoes', 'sneakers', 'wellies', 'maryjanes', 'rollerskates', 'socks', 'flippers', 'pacifier', 'bubblegum', 'fish', 'bone', 'letter', 'shades', 'redspecs', 'eyepatch', 'nerdspecs', 'roundshades', 'bandage', 'clownnose', 'monocle', 'starshades', 'heartshades', 'sleepmask', 'glasses3d', 'cheekstickers', 'snorkel', 'bathrobe', 'teddyfriend', 'fairylights', 'toothbrush', 'bearslippers', 'apron', 'teacup', 'biscuit', 'lacecollar', 'balletflats', 'ballgown', 'tiara', 'pillbox', 'gemnecklace', 'masquerade', 'glassslippers', 'tabard', 'scabbard', 'toysword', 'sabatons', 'wizardhat', 'wizardspecs', 'starrobe', 'beard', 'curlshoes', 'bonbon', 'chocsmudge', 'cocoadress', 'chocbar', 'chocshoes', 'conehat', 'sprinklefreckles', 'vanilladress', 'icepop', 'waffleshoes', 'hibiscus', 'galmakeup', 'leoparddress', 'decophone', 'photostrip', 'loosesocks', 'fuzzybucket', 'tinytints', 'velour', 'tattoochoker', 'candyring', 'pocketpet', 'platforms', 'sweatband', 'windbreaker', 'neonshades', 'mixtape', 'legwarmers', 'flannel', 'slouchbeanie', 'yoyo', 'discman', 'combatboots', 'flowercrown', 'galaxyhoodie', 'bubbletea', 'spinner', 'checkershoes', 'floppyhat', 'groovyshirt', 'peacecharm', 'cane', 'discoplatforms', 'paddedband', 'plaiddress', 'minibackpack', 'featherpen', 'kneesocks', 'snapclips', 'kogalvest', 'schooltie', 'schoolbag', 'galsandals', 'pinkjumpsuit', 'maidencloak', 'emeraldcharm', 'homefeather', 'emberflask', 'travelboots', 'losthelm', 'lostplate', 'furmantle', 'greatsword', 'lostgreaves', 'volendamcap', 'coralbeads', 'volendamdress', 'tulips', 'delftclogs', 'lionhat', 'flagcheeks', 'orangesuit', 'tompouce', 'orangetrainers', 'salmonhat', 'riceoutfit', 'gingerbow', 'soyfish', 'geta', 'ramenhat', 'happicoat', 'narutocheeks', 'chopsticks', 'gyozaslippers', 'jellyhat', 'jellydress', 'bubblenecklace', 'bubblewand', 'pearlslippers', 'shellclip', 'scaledress', 'scalefreckles', 'shellbag', 'finshoes', 'bobwig', 'twintails', 'bunswig', 'himewig', 'spikywig', 'braidswig', 'ringletswig', 'cloudwig']);
  assert.equal(new Set(hatIds).size, hatIds.length);
  for (const w of Wardrobe) {
    assert.ok(PetLogic.OUTFIT_SLOTS.includes(w.slot), w.id);
    assert.match(w.svg, /^<g[\s\S]*<\/g>$/);
    assert.ok(Array.isArray(w.lines) && w.lines.length > 0, w.id + ' needs dressing-room lines');
    assert.ok(!w.layer || w.layer === 'body', w.id);
  }
});

test('a wig has back hair for behind his body and ears, a front for over his forehead, and room for hanging ears', () => {
  const wigs = Wardrobe.filter((w) => w.wig && w.id !== 'clownwig');
  assert.deepEqual(wigs.map((w) => w.id), ['bobwig', 'twintails', 'bunswig', 'himewig', 'spikywig', 'braidswig', 'ringletswig', 'cloudwig']);
  const html = require('fs').readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(html.indexOf('outfit-hat-back') > 0 && html.indexOf('outfit-hat-back') < html.indexOf('data-sp="bunny"'), 'the back hair is drawn before the ears');
  for (const w of wigs) {
    assert.equal(w.slot, 'hat', w.id);
    for (const part of ['wig-back', 'wig-front', 'wig-ears-top']) assert.equal(w.svg.split('class="' + part + '"').length, 2, w.id + ' ' + part);
    assert.doesNotMatch(w.svg, /undefined|NaN/, w.id);
  }
});

test('the cow hoodie covers the whole pet and tucks its ears away', () => {
  const hoodie = Wardrobe.find((w) => w.id === 'hoodie');
  assert.equal(hoodie.layer, 'body');
  assert.equal(hoodie.hood, true);
  // horns, ears and spots, with a hole for the face
  assert.match(hoodie.svg, /hood-horn/);
  assert.match(hoodie.svg, /hood-ear/);
  assert.match(hoodie.svg, /hood-spot/);
  assert.match(hoodie.svg, /fill-rule="evenodd"/);
});

test('the room has a rug, window, beanbag, clock, gaming desk, plant, bookshelf, floor lamp, fish bowl, toy chest and fairy lights', () => {
  assert.deepEqual(Decor.map((d) => d.id), ['rug', 'window', 'beanbag', 'clock', 'desk', 'plant', 'bookshelf', 'lamp', 'fishbowl', 'toychest', 'lights']);
  assert.equal(Decor[0].id, 'rug', 'the rug is drawn first, under everything else');
  for (const d of Decor) {
    assert.ok(d.label && d.svg && d.view, d.id);
    assert.ok(d.x >= 0 && d.x <= 1 && d.y >= 0 && d.y <= 1, d.id + ' default spot is in the room');
    assert.ok(d.w > 0 && d.h > 0, d.id);
  }
});

test('decor can be placed, moved within the room and taken away', () => {
  const room = {};
  const win = Decor.find((d) => d.id === 'window');
  assert.equal(PetLogic.toggleDecor(room, win), true);
  assert.deepEqual(room.window, { x: win.x, y: win.y });
  assert.equal(PetLogic.moveDecor(room, 'window', 0.25, 0.5), true);
  assert.deepEqual(room.window, { x: 0.25, y: 0.5 });
  PetLogic.moveDecor(room, 'window', 1.7, -3);
  assert.deepEqual(room.window, { x: 1, y: 0 });
  assert.equal(PetLogic.moveDecor(room, 'clock', 0.5, 0.5), false);
  assert.equal(PetLogic.toggleDecor(room, win), false);
  assert.deepEqual(room, {});
});

test('the room is saved with the pet', () => {
  const s = PetLogic.parseState(null, ids());
  PetLogic.toggleDecor(s.pet.room, Decor[1]);
  const back = PetLogic.parseState(JSON.stringify(s), ids());
  assert.deepEqual(back.pet.room, { [Decor[1].id]: { x: Decor[1].x, y: Decor[1].y } });
});

test('options start on (shopping suggestions and the morning alert off) and keep what was saved', () => {
  const fresh = PetLogic.parseState(null, ids()).settings;
  const switches = Object.entries(fresh).filter(([k]) => k !== 'morningTime');
  assert.ok(switches.every(([k, v]) => v === !['suggestions', 'morningAlert'].includes(k)), 'all on but the shopping suggestions and the morning alert');
  assert.equal(fresh.morningTime, '08:00');
  assert.ok('fairPlayTips' in fresh && 'suggestions' in fresh && 'daydreams' in fresh);
  assert.ok(!('bubbles' in fresh), 'speech bubbles are always on');
  const saved = PetLogic.parseState(JSON.stringify({ items: [], settings: { fairPlayTips: false, sounds: 'yes' } }), ids()).settings;
  assert.equal(saved.fairPlayTips, false);
  assert.equal(saved.sounds, true, 'a broken value falls back to the default');
  assert.equal(saved.goalToasts, true, 'options added later start on');
});

test('older saves get the dev switch off', () => {
  const s = PetLogic.parseState(JSON.stringify({ items: [] }), () => 1);
  assert.deepEqual(s.dev, { noWait: false });
  const on = PetLogic.parseState(JSON.stringify({ items: [], dev: { noWait: true } }), () => 1);
  assert.equal(on.dev.noWait, true);
});

test('renaming needs a double-tap: two taps close together, not one', () => {
  assert.equal(PetLogic.isDoubleTap(0, 1000), false, 'the first tap only remembers the time');
  assert.equal(PetLogic.isDoubleTap(1000, 1250), true);
  assert.equal(PetLogic.isDoubleTap(1000, 1000 + PetLogic.DOUBLE_TAP_MS + 1), false, 'too slow');
  assert.equal(PetLogic.isDoubleTap(2000, 1000), false, 'clock went backwards');
});

test('a typed name is tidied, and an empty one keeps the old name', () => {
  assert.equal(PetLogic.cleanName('  Mochi  ', 'Fumu'), 'Mochi');
  assert.equal(PetLogic.cleanName('   ', 'Mochi'), 'Mochi');
  assert.equal(PetLogic.cleanName('a really long pet name', 'x').length, 16);
  assert.equal(PetLogic.cleanName('', ''), 'Fumu');
});

test('sunglasses are their own slot, worn alongside a hat', () => {
  const faces = Wardrobe.filter((w) => w.slot === 'face').map((w) => w.id);
  assert.deepEqual(faces, ['shades', 'redspecs', 'eyepatch', 'nerdspecs', 'roundshades', 'bandage', 'clownnose', 'monocle', 'starshades', 'heartshades', 'sleepmask', 'glasses3d', 'cheekstickers', 'snorkel', 'masquerade', 'wizardspecs', 'chocsmudge', 'sprinklefreckles', 'galmakeup', 'tinytints', 'neonshades', 'flagcheeks', 'narutocheeks', 'scalefreckles']);
  const s = PetLogic.parseState(null, ids());
  s.pet.outfit.hat = 'hardhat';
  s.pet.outfit.face = 'shades';
  const back = PetLogic.parseState(JSON.stringify(s), ids());
  assert.deepEqual(back.pet.outfit, { hat: 'hardhat', body: 'none', face: 'shades', mouth: 'none', neck: 'none', hand: 'none', feet: 'none' });
});

test('the new hat, bandana, headphones and sunglasses are free', () => {
  const { FreeUnlocks } = require('./load');
  for (const id of ['hardhat', 'bandana', 'headphones', 'chefhat', 'shades', 'redspecs', 'eyepatch', 'nerdspecs']) assert.ok(FreeUnlocks.hat.includes(id), id);
  assert.ok(!FreeUnlocks.hat.includes('knight'), 'the knight helmet belongs to a pack now');
});

test('clothes, mouth, neck and feet are their own slots, worn alongside a hat and glasses', () => {
  assert.deepEqual(PetLogic.OUTFIT_SLOTS, ['hat', 'body', 'face', 'mouth', 'neck', 'hand', 'feet']);
  assert.deepEqual(Wardrobe.filter((w) => w.slot === 'body').map((w) => w.id), ['hoodie', 'pighoodie', 'berrydress', 'lilacdress', 'overalls', 'picnicdress', 'sailordress', 'raincoat', 'sweater', 'tuxedo', 'pyjamas', 'aloha', 'beesuit', 'kimono', 'jersey', 'denimjacket', 'duckfloat', 'bathrobe', 'apron', 'ballgown', 'tabard', 'starrobe', 'cocoadress', 'vanilladress', 'leoparddress', 'velour', 'windbreaker', 'flannel', 'galaxyhoodie', 'groovyshirt', 'plaiddress', 'kogalvest', 'pinkjumpsuit', 'maidencloak', 'lostplate', 'volendamdress', 'orangesuit', 'riceoutfit', 'happicoat', 'jellydress', 'scaledress']);
  const bySlot = (slot) => Wardrobe.filter((w) => w.slot === slot).map((w) => w.id);
  assert.deepEqual(bySlot('mouth'), ['toast', 'leaf', 'hay', 'mustache', 'rose', 'pacifier', 'bubblegum', 'fish', 'bone', 'toothbrush', 'biscuit', 'beard', 'candyring']);
  assert.deepEqual(bySlot('hand'), ['lollipop', 'letter', 'toysword', 'chocbar', 'icepop', 'decophone', 'photostrip', 'yoyo', 'bubbletea', 'spinner', 'cane', 'featherpen', 'schoolbag', 'homefeather', 'emberflask', 'greatsword', 'tulips', 'tompouce', 'soyfish', 'chopsticks', 'bubblewand', 'shellbag']);
  assert.deepEqual(bySlot('neck'), ['scarf', 'boa', 'necktie', 'uglytie', 'bowtie', 'bell', 'pearls', 'lei', 'medal', 'ruff', 'neckerchief', 'locket', 'fairylights', 'lacecollar', 'gemnecklace', 'scabbard', 'tattoochoker', 'pocketpet', 'mixtape', 'discman', 'peacecharm', 'minibackpack', 'schooltie', 'emeraldcharm', 'furmantle', 'coralbeads', 'gingerbow', 'bubblenecklace']);
  assert.deepEqual(bySlot('feet'), ['boots', 'featherslides', 'bunnyslippers', 'cowboyboots', 'clogs', 'clownshoes', 'sneakers', 'wellies', 'maryjanes', 'rollerskates', 'socks', 'flippers', 'bearslippers', 'balletflats', 'glassslippers', 'sabatons', 'curlshoes', 'chocshoes', 'waffleshoes', 'loosesocks', 'platforms', 'legwarmers', 'combatboots', 'checkershoes', 'discoplatforms', 'kneesocks', 'galsandals', 'travelboots', 'lostgreaves', 'delftclogs', 'orangetrainers', 'geta', 'gyozaslippers', 'pearlslippers', 'finshoes']);
  const s = PetLogic.parseState(null, ids());
  Object.assign(s.pet.outfit, { hat: 'chefhat', body: 'none', face: 'nerdspecs', mouth: 'mustache', neck: 'boa', hand: 'none', feet: 'featherslides' });
  const back = PetLogic.parseState(JSON.stringify(s), ids());
  assert.deepEqual(back.pet.outfit, { hat: 'chefhat', body: 'none', face: 'nerdspecs', mouth: 'mustache', neck: 'boa', hand: 'none', feet: 'featherslides' });
  const { FreeUnlocks } = require('./load');
  for (const id of ['scarf', 'boa', 'boots', 'featherslides', 'bunnyslippers', 'bananapeel', 'trashlid', 'beret', 'roundshades', 'toast', 'necktie', 'uglytie', 'mustache', 'clownwig', 'jestercap', 'cowboyhat', 'sidecap', 'cowboyboots', 'clogs', 'clownshoes', 'sneakers', 'wellies', 'maryjanes', 'rollerskates', 'socks', 'flippers', 'clownnose', 'leaf', 'hay', 'butterflyclip', 'redribbon', 'goggles', 'catfriend', 'overalls', 'bandage', 'beanie', 'mushroom', 'eggshell', 'sprout', 'propeller', 'piratehat', 'nightcap', 'halo', 'daisycrown', 'bowtie', 'bell', 'pearls', 'lollipop', 'rose', 'monocle', 'starshades', 'picnicdress', 'sailordress', 'raincoat', 'sweater', 'tuxedo', 'pyjamas', 'aloha', 'beesuit', 'kimono', 'jersey', 'denimjacket', 'duckfloat', 'rainhat', 'bathrobe', 'teddyfriend', 'fairylights', 'toothbrush', 'bearslippers', 'apron', 'teacup', 'biscuit', 'lacecollar', 'balletflats', 'ballgown', 'tiara', 'pillbox', 'gemnecklace', 'masquerade', 'glassslippers']) assert.ok(FreeUnlocks.hat.includes(id), id);
});

test('saves from before skins: the chick becomes a birdie, the penguin a birdie in a penguin skin', () => {
  const load = (species) => PetLogic.parseState(JSON.stringify({ items: [], pet: { species } }), ids()).pet;
  assert.equal(load('chick').species, 'birdie');
  assert.equal(load('chick').skin, '');
  assert.equal(load('penguin').species, 'birdie');
  assert.equal(load('penguin').skin, 'penguin');
  assert.equal(load('pig').species, 'pig');
  assert.equal(load('pig').skin, '');
});

test('a saved Syrian hamster skin is now the long-haired skin', () => {
  const s = PetLogic.parseState(JSON.stringify({ items: [], pet: { species: 'hamster', skin: 'syrian' } }), ids());
  assert.equal(s.pet.skin, 'longhair');
});

test('old saves wearing high heels get the feather slides', () => {
  const back = PetLogic.parseState(JSON.stringify({ items: [], pet: { outfit: { feet: 'heels' } } }), () => 'x');
  assert.equal(back.pet.outfit.feet, 'featherslides');
});

test('old saves: toast and mustache move from neck to mouth, the silk scarf is gone', () => {
  const load = (outfit) => PetLogic.parseState(JSON.stringify({ items: [], pet: { outfit } }), () => 'x').pet.outfit;
  assert.deepEqual(load({ neck: 'toast' }), { hat: 'none', body: 'none', face: 'none', mouth: 'toast', neck: 'none', hand: 'none', feet: 'none' });
  assert.equal(load({ neck: 'silkscarf' }).neck, 'none');
  assert.equal(load({ neck: 'choker' }).neck, 'none');
});

test('held things saved in the mouth or at the neck move to the hand, one at a time, in outfits and the closet', () => {
  const load = (outfit) => PetLogic.parseState(JSON.stringify({ items: [], pet: { outfit } }), () => 'x').pet.outfit;
  assert.deepEqual(load({ mouth: 'toysword' }), { hat: 'none', body: 'none', face: 'none', mouth: 'none', neck: 'none', hand: 'toysword', feet: 'none' });
  const both = load({ mouth: 'mustache,icepop', neck: 'decophone,scarf' });
  assert.equal(both.mouth, 'mustache', 'the rest of the mouth stays');
  assert.equal(both.neck, 'scarf');
  assert.equal(both.hand, 'icepop', 'one thing in the hand: the first one found');
  assert.equal(load({ neck: 'decophone', hand: 'icepop' }).hand, 'icepop', 'a thing already in the hand stays');
  assert.equal(load({ mouth: 'candyring' }).mouth, 'candyring', 'the candy ring is a mouth thing again');
  assert.equal(load({ neck: 'spinner' }).hand, 'spinner', 'the fidget spinner is held now');
  const closet = PetLogic.petProfile({ closet: [{ name: 'Gal', outfit: { neck: 'decophone' } }] }).closet;
  assert.equal(closet[0].outfit.hand, 'decophone');
  assert.equal(closet[0].outfit.neck, 'none');
  for (const id of PetLogic.MOVED_TO_HAND) assert.equal(Wardrobe.find((w) => w.id === id).slot, 'hand', id + ' is a hand thing now');
});

test('the hand holds one thing at a time', () => {
  const o = { hand: 'none' };
  PetLogic.toggleWorn(o, 'hand', 'toysword');
  PetLogic.toggleWorn(o, 'hand', 'icepop');
  assert.equal(o.hand, 'icepop');
  assert.equal(o.order, 'icepop');
  PetLogic.toggleWorn(o, 'hand', 'icepop');
  assert.equal(o.hand, 'none');
});

test('he holds it in his left hand (the right on the to-do list), put away while that hand is busy', () => {
  const busy = PetLogic.handBusy;
  for (const arms of ['nom', 'hold', 'reach', 'carry', 'cover', 'rub']) {
    assert.ok(busy({ arms }), arms + ' uses both hands');
    assert.ok(busy({ arms, todo: true }), arms + ' on the to-do list');
  }
  for (const arms of ['idle', 'rest', 'cheer', 'fan', 'pat', 'disco', 'scratch', 'listen', 'grab']) assert.ok(!busy({ arms }), arms + ' leaves the left hand free');
  for (const arms of ['scratch', 'listen', 'grab']) assert.ok(busy({ arms, todo: true }), arms + ' uses the right hand');
  assert.ok(!busy({ arms: 'idle', prop: 'pencil' }) && !busy({ arms: 'idle', prop: 'glass' }), 'the Recipe glass is in the right hand');
  assert.ok(busy({ arms: 'idle', prop: 'pencil', todo: true }) && busy({ arms: 'idle', prop: 'glass', todo: true }));
  assert.ok(busy({ arms: 'idle', prop: 'wand' }), 'the wand is in his left hand on the shopping list');
  assert.ok(busy({ arms: 'idle', prop: 'wand', todo: true }), '...and in his right on the to-do list');
  assert.ok(busy({ arms: 'idle', classes: ['wishing'] }) && !busy({ arms: 'idle', classes: ['wishing'], todo: true }));
  assert.ok(busy({ arms: 'steal', classes: ['steal-l'] }) && !busy({ arms: 'steal', classes: ['steal-r'] }));
  assert.ok(busy({ arms: 'idle', classes: ['tucked'] }) && busy({ arms: 'idle', classes: ['tucked'], todo: true }), 'tucked in bed');
  assert.ok(!busy({}));
  const css = PetLogic.handBusyCss();
  assert.match(css, /^\.pet:is\(\[data-arms="cheer"\][^)]*\) \.hand-tall, html\[data-list="todo"\] \.outfit-hand-l, html:not\(\[data-list="todo"\]\) \.outfit-hand-r, /);
  assert.match(css, /\{ display: none; \}$/);
  for (const a of PetLogic.handRules('left').arms) assert.ok(css.includes('[data-arms="' + a + '"]'), a);
  for (const c of PetLogic.handRules('right').classes) assert.ok(css.includes('.' + c), c);
});

test('held things are drawn without ellipses (the arm colours every ellipse in it) and round his paw', () => {
  for (const w of Wardrobe.filter((x) => x.slot === 'hand')) {
    assert.ok(!/<ellipse/.test(w.svg), w.id);
    assert.ok(/^<g class="hand-[a-z]+( hand-tall)?" transform="translate\(13\d(\.\d)? 12\d(\.\d)?\)( rotate\(-?[\d.]+\))?">/.test(w.svg), w.id + ' is placed at his paw');
  }
});

test('the cow hoodie moved from hats to clothes in old saves', () => {
  const out = PetLogic.parseState(JSON.stringify({ items: [], pet: { outfit: { hat: 'hoodie' } } }), () => 'x').pet.outfit;
  assert.equal(out.body, 'hoodie');
  assert.equal(out.hat, 'none');
});

test('a save that still has the first name, Nibble, becomes Fumu; a name you chose is kept', () => {
  const old = JSON.parse(JSON.stringify(PetLogic.parseState(null, () => '1')));
  old.pet.name = 'Nibble';
  assert.equal(PetLogic.parseState(JSON.stringify(old), () => '1').pet.name, 'Fumu');
  old.pet.name = 'Bean';
  assert.equal(PetLogic.parseState(JSON.stringify(old), () => '1').pet.name, 'Bean');
});

test('a new pet is Fumu the pigeon, an older save keeps the species it has', () => {
  const fresh = PetLogic.petProfile();
  assert.equal(fresh.species, 'birdie');
  assert.equal(fresh.skin, 'pigeon');
  const mochi = PetLogic.petProfile({ name: 'Bo', species: 'mochi' });
  assert.equal(mochi.species, 'mochi');
  assert.equal(mochi.skin, '');
});

test('an item called "constructor", "toString" or "__proto__" gets a real emoji and survives a reload', () => {
  const s = PetLogic.parseState(null, ids());
  ['constructor', 'toString', '__proto__', 'hasOwnProperty'].forEach((t, n) => {
    const item = PetLogic.createItem(t, s.overrides, 'odd' + n);
    assert.equal(typeof item.emoji, 'string');
    assert.ok(item.emoji.length > 0);
    s.items.push(item);
  });
  const back = PetLogic.parseState(JSON.stringify(s), ids());
  back.items.forEach((i) => { assert.equal(typeof i.emoji, 'string'); assert.ok(i.emoji); });
  assert.ok(back.items.some((i) => i.text === 'constructor'));
});

test('a saved item without a usable emoji is matched again from its words, in every list', () => {
  const s = JSON.parse(JSON.stringify(PetLogic.parseState(null, ids())));
  s.items.push({ id: 'b1', text: 'constructor', done: false });   // what an older build saved (a function is dropped by JSON)
  s.items.push({ id: 'b2', text: 'Bananas', emoji: '', cat: 'fruit', done: false });
  s.stash = [{ id: 'b3', text: 'Call mum', emoji: 7, done: false }];
  s.otherShop = [{ id: 'b4', text: 'Milk', done: false }, null, 'junk'];
  const back = PetLogic.parseState(JSON.stringify(s), ids());
  back.items.concat(back.stash, back.otherShop).forEach((i) => { assert.equal(typeof i.emoji, 'string'); assert.ok(i.emoji); assert.equal(typeof i.cat, 'string'); });
  assert.equal(back.items.find((i) => i.id === 'b2').emoji, '🍌');
  assert.equal(back.otherShop.length, 1);
});

test('a picked emoji or favourite never comes from an inherited property', () => {
  const s = PetLogic.parseState(null, ids());
  assert.equal(PetLogic.emojiFor('constructor', {}).emoji.constructor, String);
  const over = PetLogic.cleanOverrides(JSON.parse('{"__proto__": "🍌", "milk": "🥛", "x": ""}'));
  assert.deepEqual(Object.keys(over), ['milk']);
  assert.equal(PetLogic.memoryLine(s.pet, 'constructor'), null);
  assert.equal(PetLogic.memoryLine(s.pet, 'toString'), null);
});

test('every pack has a name, a picture and wardrobe items that carry its id, each in one pack only', () => {
  const { WardrobePacks } = require('./load');
  const seen = new Set();
  assert.ok(WardrobePacks.length >= 3);
  for (const p of WardrobePacks) {
    assert.ok(p.id && p.name && p.emoji && p.price && p.text, p.id);
    assert.ok(p.items.length >= 4, p.id + ' has a few items');
    for (const id of p.items) {
      const w = Wardrobe.find((x) => x.id === id);
      assert.ok(w, id + ' is in the wardrobe');
      assert.equal(w.pack, p.id);
      assert.ok(!seen.has(id), id + ' is in one pack');
      seen.add(id);
    }
    assert.ok(new Set(p.items.map((id) => Wardrobe.find((x) => x.id === id).slot)).size >= 4, p.id + ' dresses most of him');
    if (!p.themes) continue;
    // a duo pack: two named themes with a picture each, whose items together are the pack's
    assert.equal(p.themes.length, 2, p.id);
    assert.deepEqual(p.themes.flatMap((t) => t.items), p.items);
    for (const t of p.themes) assert.ok(t.name && t.emoji && t.items.length >= 4, p.id + ' ' + t.name);
  }
  assert.ok(WardrobePacks.some((p) => p.themes), 'there is a duo pack');
  assert.equal(Wardrobe.filter((w) => w.pack).length, seen.size);
});
