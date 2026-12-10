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
    { id: 'year', label: 'Yearly', price: '€14.99', per: '/ year', sub: '€1.25 a month', ribbon: 'Best value · save 58%' },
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
/** @returns {HTMLElement} A row of a pack's items as small pictures, ending in a Try on button (for one theme of a duo pack when `theme` is given). */
function shopItems(o, ids, theme) {
  var items = shopEl('div', 'shop-items'), wear = shopEl('button', 'pill-btn shop-try', 'Try on');
  ids.map(wardrobeItem).forEach(function (w) {
    var tile = shopEl('span', 'shop-item'); tile.title = w.label; tile.setAttribute('aria-label', w.label); tile.setAttribute('role', 'img');
    tile.appendChild(svgIcon(w.mini || w.icon || '32 2 96 60', w.svg));
    items.appendChild(tile);
  });
  wear.type = 'button'; wear.dataset.pack = o.id;
  if (theme !== undefined) wear.dataset.theme = theme;
  items.appendChild(wear);
  return items;
}
/**
 * @returns {HTMLElement} A tile for a cosmetic pack: a sticker on a soft round, a name, a line of text and a price button, then its items and Try on.
 * A duo pack shows both themes' stickers and a named row of items, with its own Try on, per theme.
 */
function shopCard(o) {
  var card = shopEl('div', 'shop-card'), body = shopEl('div', 'shop-body'), buy = shopEl('button', 'pill-btn shop-buy', o.price), pic = shopEl('span', 'shop-pic');
  buy.type = 'button'; buy.dataset.name = o.name;
  body.append(shopEl('b', '', o.name), shopEl('span', '', o.text));
  card.append(pic, body, buy);
  if (!o.themes) { pic.appendChild(emojiImg(o.emoji, '')); card.appendChild(shopItems(o, o.items)); return card; }
  card.classList.add('duo'); pic.classList.add('duo');
  body.insertBefore(shopEl('i', 'shop-duo', '2 themes'), body.firstChild);
  o.themes.forEach(function (t, i) {
    pic.appendChild(emojiImg(t.emoji, ''));
    card.append(shopEl('span', 'shop-theme', t.name), shopItems(o, t.items, i));
  });
  return card;
}
/**
 * Dresses the pet in a pack (one thing per slot, the first the pack lists; whatever it wore comes off) and opens the dressing room on it.
 * Only for a look: what he wore before comes back when the dressing room closes (`tryBefore`).
 * @param {string} id A pack's id.
 * @param {string} [theme] For a duo pack: which of its themes (its place in `themes`).
 */
function tryPack(id, theme) {
  var pack = SHOP_PACKS.filter(function (p) { return p.id === id; })[0];
  if (!pack) return;
  var part = pack.themes && pack.themes[Number(theme) || 0], ids = part ? part.items : pack.items;
  var outfit = state.pet.outfit;
  if (!tryBefore) tryBefore = JSON.stringify(outfit);
  L.OUTFIT_SLOTS.forEach(function (slot) { L.toggleWorn(outfit, slot, 'none'); });
  ids.map(wardrobeItem).forEach(function (w) { if (!L.wornIds(outfit, w.slot).length) L.toggleWorn(outfit, w.slot, w.id); });
  save();
  dressUp(pet, outfit);
  sound('excited');
  shopSheet.close();
  $('dressBtn').click();
}
var tryBefore = '';   // his own outfit (as JSON) while a pack is being tried on
// leaving the dressing room ends a try-on: the pack comes off and his own outfit goes back on
dressSheet.addEventListener('close', function () {
  if (!tryBefore) return;
  var outfit = state.pet.outfit, own = JSON.parse(tryBefore);
  tryBefore = '';
  Object.keys(outfit).forEach(function (k) { delete outfit[k]; });
  Object.keys(own).forEach(function (k) { outfit[k] = own[k]; });
  save();
  dressUp(pet, outfit);
});
/** Draws the page. */
function renderShop() {
  var head = function (text) { return shopEl('h3', 'shop-head', text); };
  $('shopList').replaceChildren.apply($('shopList'), [plusCard(SHOP_PREMIUM), head('Cosmetic packs')].concat(SHOP_PACKS.map(shopCard)));
  shopNote.textContent = '';
}
$('shopBtn').addEventListener('click', function () {
  renderShop(); sheetUnderMouth(shopSheet); openDialog(shopSheet);
});
$('shopList').addEventListener('click', function (e) {
  var pl = e.target.closest('.plus-plan');
  if (pl) {   // picking a plan
    sound('tap'); shopPlan = pl.dataset.plan;
    [].forEach.call($('shopList').querySelectorAll('.plus-plan'), function (x) { var on = x === pl; x.classList.toggle('on', on); x.setAttribute('aria-checked', String(on)); });
    return;
  }
  var t = e.target.closest('.shop-try');
  if (t) { tryPack(t.dataset.pack, t.dataset.theme); return; }
  var b = e.target.closest('.shop-buy');
  if (!b) return;
  sound('tap');
  shopNote.textContent = b.dataset.name + (b.classList.contains('plus-cta') ? ' (' + (shopPlan === 'year' ? 'yearly' : 'monthly') + ')' : '') + ': not for sale yet. This page is only a preview.';
});
