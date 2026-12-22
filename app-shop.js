// The Shop: a made-up test page to see how it looks. Nothing here can be bought; there is no payment code and the prices are
// placeholders. Only money purchases will ever be sold here (cosmetic packs and a premium sub), never a coin.
// These files are plain scripts that share one scope, loaded in the order listed in index.html.
'use strict';

var shopSheet = $('shopSheet'), shopNote = $('shopNote');

/** The premium sub (a yearly and a monthly plan) and the cosmetic packs (real items from the wardrobe, placeholder prices). */
var SHOP_PREMIUM = {
  name: 'Fumufumu Plus', emoji: '🌙', tag: 'Little extras for you and Fumu',
  perks: ['Mini Fumu on your desktop', 'Syncing between your phone and computer', 'Household syncing', 'Extra goals and rewards'],
  plans: [
    { id: 'year', label: 'Yearly', price: '€14.99', per: '/ year', sub: '€1.25 a month', ribbon: 'Save 58%' },
    { id: 'month', label: 'Monthly', price: '€2.99', per: '/ month', sub: 'Pay as you go', ribbon: '' }
  ]
};
var SHOP_PACKS = WardrobePacks;   // wardrobe.js: each pack lists its wardrobe items
var shopPlan = 'year';   // the plan picked on the Plus card (yearly to start with)

/** @returns {HTMLElement} A new element with a class and some text. */
function shopEl(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
/** @returns {HTMLElement} The Fumufumu Plus card: a sparkly header, the perks with ticks, a yearly and a monthly plan to pick from, and the button. */
function plusCard(o) {
  var card = shopEl('div', 'plus-card'), head = shopEl('div', 'plus-head'), titles = shopEl('div', 'plus-titles');
  titles.append(shopEl('b', 'plus-name', o.name), shopEl('span', 'plus-tag', o.tag));
  head.append(emojiImg(o.emoji, ''), titles);
  var perks = shopEl('ul', 'plus-perks');
  o.perks.forEach(function (t) { var li = shopEl('li', '', t); perks.appendChild(li); });
  var plans = shopEl('div', 'plus-plans');
  plans.setAttribute('role', 'radiogroup'); plans.setAttribute('aria-label', 'Plan');
  o.plans.forEach(function (pl) {
    var b = shopEl('button', 'plus-plan' + (pl.id === shopPlan ? ' on' : '')); b.type = 'button';
    b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(pl.id === shopPlan)); b.dataset.plan = pl.id;
    if (pl.ribbon) b.appendChild(shopEl('i', 'plus-ribbon', pl.ribbon));
    var price = shopEl('span', 'plus-price'); price.append(shopEl('b', '', pl.price), shopEl('small', '', pl.per));
    b.append(shopEl('span', 'plus-plan-name', pl.label), price, shopEl('small', 'plus-sub', pl.sub));
    plans.appendChild(b);
  });
  var cta = shopEl('button', 'pill-btn shop-buy plus-cta', 'Get Fumufumu Plus'); cta.type = 'button'; cta.dataset.name = o.name;
  card.append(head, perks, plans, cta);
  return card;
}
/** @returns {HTMLElement} The slim Plus row on top of the packs: it opens the Plus tab. */
function plusTeaser(o) {
  var b = shopEl('button', 'plus-teaser'), words = shopEl('span', 'plus-teaser-text');
  b.type = 'button';
  words.append(shopEl('b', '', o.name), shopEl('span', '', 'From ' + o.plans[0].sub));
  b.append(emojiImg(o.emoji, ''), words, shopEl('i', 'plus-teaser-go', '›'));
  return b;
}
/**
 * @returns {HTMLElement} One look of a pack: the pet wearing it (tap it to try it on), its items as small pictures and a Try on button.
 * @param {Object} o The pack. @param {string[]} ids Its wardrobe ids. @param {number} [theme] For a duo pack: which theme. @param {string} [name] The theme's name.
 */
function shopLook(o, ids, theme, name) {
  var look = shopEl('div', 'shop-look'), stage = shopEl('button', 'shop-stage shop-try'), side = shopEl('div', 'shop-side');
  var items = shopEl('div', 'shop-items'), wear = shopEl('button', 'pill-btn shop-try shop-wear', 'Try on');
  ids.map(wardrobeItem).forEach(function (w) {
    var tile = shopEl('button', 'shop-item'); tile.type = 'button'; tile.title = w.label; tile.setAttribute('aria-label', w.label); tile.dataset.label = w.label;
    tile.appendChild(svgIcon(w.mini || w.icon || '32 2 96 60', w.svg));
    items.appendChild(tile);
  });
  [stage, wear].forEach(function (b) { b.type = 'button'; b.dataset.pack = o.id; if (theme !== undefined) b.dataset.theme = theme; });
  stage.setAttribute('aria-label', 'Try on ' + (name || o.name));
  stage.appendChild(closetMini(setOutfit(ids)));
  if (name) look.appendChild(shopEl('b', 'shop-theme', name));
  side.append(items, wear);
  look.append(stage, side);
  return look;
}
/**
 * @returns {HTMLElement} A card for a cosmetic pack: its name, a line of text and the price, then the pet wearing it with its items and Try on.
 * A duo pack shows its two themes side by side, each on the pet with its own Try on.
 */
function shopCard(o) {
  var card = shopEl('div', 'shop-card'), top = shopEl('div', 'shop-top'), body = shopEl('div', 'shop-body'), buy = shopEl('button', 'pill-btn shop-buy shop-price', o.price), looks = shopEl('div', 'shop-looks');
  buy.type = 'button'; buy.dataset.name = o.name;
  body.append(shopEl('b', '', o.name), shopEl('span', '', o.text));
  top.append(body, buy);
  card.append(top, looks);
  if (!o.themes) { looks.appendChild(shopLook(o, o.items)); return card; }
  body.insertBefore(shopEl('i', 'shop-duo', '2 themes'), body.firstChild);
  o.themes.forEach(function (t, i) { looks.appendChild(shopLook(o, t.items, i, t.name)); });
  return card;
}
/** @returns {HTMLElement} A pack's tile in the grid: the pet wearing it (both looks of a duo pack), its name and its price. Tapping it opens the pack. */
function shopTile(o) {
  var tile = shopEl('button', 'shop-tile'), stage = shopEl('span', 'shop-tile-stage'), foot = shopEl('span', 'shop-tile-foot');
  tile.type = 'button'; tile.dataset.open = o.id;
  (o.themes || [o]).forEach(function (t) { stage.appendChild(closetMini(setOutfit(t.items))); });
  if (o.themes) { tile.classList.add('duo'); foot.appendChild(shopEl('i', 'shop-duo', '2 themes')); }
  foot.appendChild(shopEl('span', 'shop-tile-price', o.price));
  tile.append(stage, shopEl('b', 'shop-tile-name', o.name.replace(/ pack$/, '')), foot);
  return tile;
}
var shopOpenId = '', shopGridTop = 0;   // the pack that is open (its id), and how far the grid was scrolled when it opened
/** @returns {Object|undefined} The pack with this id. */
function shopPack(id) { return SHOP_PACKS.filter(function (p) { return p.id === id; })[0]; }
/** Draws the Packs tab: the grid of tiles, or the one pack that is open with a way back. */
function renderPacks() {
  var list = $('shopList'), o = shopPack(shopOpenId);
  list.classList.toggle('opened', !!o);
  if (!o) { list.replaceChildren(plusTeaser(SHOP_PREMIUM), (function (g) { g.append.apply(g, SHOP_PACKS.map(shopTile)); return g; })(shopEl('div', 'shop-grid'))); return; }
  var back = shopEl('button', 'pill-btn shop-back', '‹ All packs'); back.type = 'button';
  list.replaceChildren(back, shopCard(o));
}
/** Opens a pack from the grid: he says its line. @param {string} id */
function shopOpenPack(id) {
  var o = shopPack(id);
  if (!o) return;
  shopGridTop = $('shopPanels').scrollTop; shopOpenId = id;
  renderPacks(); $('shopPanels').scrollTop = 0;
  shopSay(T(o.name) + ' ♡'); shopReact('sparkle');
}
/** Goes back from an open pack to the grid, where it was. @returns {boolean} Whether a pack was open. */
function shopClosePack() {
  if (!shopOpenId) return false;
  shopOpenId = ''; renderPacks(); $('shopPanels').scrollTop = shopGridTop; shopHello();
  return true;
}
/**
 * Dresses the pet in a pack (one thing per slot, the first the pack lists; whatever it wore comes off) and opens the dressing room on it.
 * Only for a look: what he wore before comes back when the dressing room closes (`tryBefore`).
 * @param {string} id A pack's id.
 * @param {string} [theme] For a duo pack: which of its themes (its place in `themes`).
 */
function tryPack(id, theme) {
  var pack = shopPack(id);
  if (!pack) return;
  var part = pack.themes && pack.themes[Number(theme) || 0], ids = part ? part.items : pack.items;
  var outfit = state.pet.outfit;
  if (!tryBefore) keepTry(JSON.stringify(outfit));
  L.OUTFIT_SLOTS.forEach(function (slot) { L.toggleWorn(outfit, slot, 'none'); });
  ids.map(wardrobeItem).forEach(function (w) { if (!L.wornIds(outfit, w.slot).length) L.toggleWorn(outfit, w.slot, w.id); });
  save();
  dressUp(pet, outfit);
  sound('excited');
  shopSheet.close();
  $('dressBtn').click();
}
var TRY_KEY = 'nibble-tryon', tryBefore = '';   // his own outfit (as JSON) while a pack is being tried on; also kept on the device, so closing the app during a try-on does not lose it
/** Remembers his own outfit for the end of a try-on ('' forgets it). @param {string} json */
function keepTry(json) {
  tryBefore = json;
  try { if (json) localStorage.setItem(TRY_KEY, json); else localStorage.removeItem(TRY_KEY); } catch (e) { /* storage blocked */ }
}
/** Ends a try-on: the pack comes off and his own outfit goes back on. */
function endTry() {
  if (!tryBefore) return;
  var outfit = state.pet.outfit, own = null;
  try { own = L.parseOutfit(JSON.parse(tryBefore)); } catch (e) { /* not readable: he keeps what he wears */ }
  keepTry('');
  if (!own) return;
  Object.keys(outfit).forEach(function (k) { delete outfit[k]; });
  Object.assign(outfit, own);
  save();
  dressUp(pet, outfit);
}
// leaving the dressing room ends a try-on: the pack comes off and his own outfit goes back on
dressSheet.addEventListener('close', endTry);
// the app was closed during a try-on: his own outfit goes back on now
try { tryBefore = localStorage.getItem(TRY_KEY) || ''; } catch (e) { /* storage blocked */ }
endTry();
var SHOP_POKES = ['psst, try something on!', 'tap a thing, I\'ll name it', 'best shop in town ♡', 'the till is only for show'];
var shopFaceTimer = 0, shopBlinkTimer = 0, shopPoke = 0;
/** Says something from behind the counter: the speech box pops. @param {string} text */
function shopSay(text) {
  shopNote.textContent = text;
  shopNote.classList.remove('pop'); void shopNote.offsetWidth; shopNote.classList.add('pop');
}
var shopAsideTimer = 0, shopAsideWas = '';
/** Something he says of his own accord while the Shop is open (`say` in app-pet.js): it takes the speech box for a moment, then the note comes back. @param {string} text @param {number} [ms] */
function shopAside(text, ms) {
  if (!shopAsideTimer) shopAsideWas = shopNote.textContent;
  clearTimeout(shopAsideTimer);
  shopSay(text);
  shopAsideTimer = setTimeout(function () { shopAsideTimer = 0; if (shopNote.textContent === text) shopNote.textContent = shopAsideWas; }, ms || 1500);
}
/** What the pet behind the counter says until something is tapped. */
function shopHello() { shopNote.classList.remove('pop'); shopNote.textContent = 'Welcome! Have a look: nothing is for sale yet.'; }
/** The shopkeeper hops with a face for a moment. @param {string} eyes @param {string} [mouth] */
function shopReact(eyes, mouth) {
  var keeper = $('shopKeeper'), mini = keeper.firstChild;
  if (!mini) return;
  mini.dataset.eyes = eyes; mini.dataset.mouth = mouth || 'smile';
  keeper.classList.remove('hop'); void keeper.offsetWidth; keeper.classList.add('hop');
  clearTimeout(shopFaceTimer);
  shopFaceTimer = setTimeout(function () { mini.dataset.eyes = 'open'; mini.dataset.mouth = 'smile'; }, 1100);
}
/** Blinks now and then while the Shop is open (he is a still copy, so the blink is a face swap). */
function shopBlink() {
  clearTimeout(shopBlinkTimer);
  if (!shopSheet.open) return;
  shopBlinkTimer = setTimeout(function () {
    var mini = $('shopKeeper').firstChild;
    if (mini && mini.dataset.eyes === 'open') { mini.dataset.eyes = 'closed'; setTimeout(function () { if (mini.dataset.eyes === 'closed') mini.dataset.eyes = 'open'; }, 140); }
    shopBlink();
  }, 2600 + Math.random() * 2600);
}
/** Draws the Packs and Plus tabs. */
function renderShop() {
  shopOpenId = ''; shopGridTop = 0; renderPacks();
  $('shopPlusList').replaceChildren(plusCard(SHOP_PREMIUM));
  $('shopKeeper').replaceChildren(closetMini(state.pet.outfit));
  shopHello();
}
$('shopBtn').addEventListener('click', function () {
  renderShop(); openDialog(shopSheet); shopBlink();
});
$('shopPanels').addEventListener('click', function (e) {
  if (e.target.closest('.plus-teaser')) { sound('tap'); showShopTab('plus'); $('shopPanels').scrollTop = 0; return; }
  var pl = e.target.closest('.plus-plan');
  if (pl) {   // picking a plan
    sound('tap'); shopPlan = pl.dataset.plan;
    [].forEach.call($('shopPlusList').querySelectorAll('.plus-plan'), function (x) { var on = x === pl; x.classList.toggle('on', on); x.setAttribute('aria-checked', String(on)); });
    return;
  }
  var tile = e.target.closest('.shop-tile');
  if (tile) { sound('tap'); shopOpenPack(tile.dataset.open); return; }
  if (e.target.closest('.shop-back')) { sound('tap'); shopClosePack(); return; }
  var it = e.target.closest('.shop-item');
  if (it) { sound('tap'); shopSay(it.dataset.label); shopReact('happy'); return; }   // tapping a small picture: he names the thing
  var t = e.target.closest('.shop-try');
  if (t) { tryPack(t.dataset.pack, t.dataset.theme); return; }
  var b = e.target.closest('.shop-buy');
  if (!b) return;
  sound('tap');
  shopSay(b.dataset.name + (b.classList.contains('plus-cta') ? ' (' + (shopPlan === 'year' ? 'yearly' : 'monthly') + ')' : '') + ': not for sale yet.');
  shopReact('closed', 'wavy');
});
// poking the shopkeeper: a hop and a line
$('shopKeeper').addEventListener('click', function () { sound('tap'); shopSay(SHOP_POKES[shopPoke++ % SHOP_POKES.length]); shopReact('happy', 'open'); });
// the Packs tab always shows the grid when it is picked
$('shopTabs').addEventListener('click', function (e) { if (e.target.closest('[data-tab="store"]')) shopClosePack(); });
