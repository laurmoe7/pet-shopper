// Add from a recipe (and change an item's name or amount, at the end): paste a link (read through the recipe helper, worker/recipe-proxy.js) or the ingredients, tick what you
// need, and they join the shopping list. Reading the recipe is in recipe.js. Shopping list only.
// These files are plain scripts that share one scope, loaded in the order listed in index.html.
'use strict';

var recipeSheet = $('recipeSheet'), recipeInput = $('recipeInput'), recipeStatus = $('recipeStatus'), recipeList = $('recipeList');
var RECIPE_HELPER_KEY = 'nibble-recipe-helper';
/** The address of the recipe helper Worker. Put yours here once it is online, or paste it into the sheet (kept on the device). */
var RECIPE_HELPER = 'https://pet-shopper-recipes.laurmoe.workers.dev';
var recipeFound = [], recipeUnits = '';
try { recipeUnits = localStorage.getItem('nibble-units') || ''; } catch (e) { /* storage not available */ }
if (recipeUnits !== 'metric' && recipeUnits !== 'us') recipeUnits = '';

/** @returns {string} The helper's address, or "". */
function recipeHelper() {
  if (RECIPE_HELPER) return RECIPE_HELPER;   // (a saved address only counts in a build without a built-in helper)
  try { return localStorage.getItem(RECIPE_HELPER_KEY) || ''; } catch (e) { return ''; }
}
/** Writes a line under the button. @param {string} text @param {boolean} [bad] */
function recipeSay(text, bad) { recipeStatus.textContent = text; recipeStatus.classList.toggle('bad', !!bad); }

/** Fetches a recipe page through the helper. @param {string} url @returns {Promise<string>} the page's recipe data */
function recipeFetch(url) {
  var helper = recipeHelper();
  if (!helper) return Promise.reject(new Error('helper'));
  var ctl = typeof AbortController === 'function' ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  return fetch(helper.replace(/\/+$/, '') + '/?url=' + encodeURIComponent(url), ctl ? { signal: ctl.signal } : {}).then(function (r) {
    clearTimeout(timer);
    if (!r.ok) throw new Error('page');
    return r.text();
  }, function (e) { clearTimeout(timer); throw e; });
}

/** Why an ingredient starts unticked: "usual" (salt, water...), "optional", or "" (needed). @param {{name: string, optional?: boolean}} f @returns {string} */
function recipeSkipReason(f) { return f.optional ? 'optional' : Recipe.isStaple(f.name) ? 'usual' : ''; }

/** Shows the ingredients found, each ticked, to untick the ones you have. Salt, water and optional things come last and start unticked. @param {string} title @param {{name: string, qty: string, optional?: boolean}[]} found */
function showRecipe(title, found) {
  var onList = {};
  state.items.forEach(function (i) { if (!i.done) onList[i.text.toLowerCase()] = true; });
  var needed = found.filter(function (f) { return !recipeSkipReason(f); }), skipped = found.filter(recipeSkipReason);
  recipeFound = needed.concat(skipped);
  recipeFound.forEach(function (f) { f.pick = 0; });
  var rows = [];
  recipeFound.forEach(function (f, i) {
    var n = f.name, why = recipeSkipReason(f), note = onList[n.toLowerCase()] ? ' (already on your list)' : why === 'optional' ? ' (optional)' : why === 'usual' ? ' (have it?)' : '';
    var label = document.createElement('label'), box = document.createElement('input');
    box.type = 'checkbox'; box.checked = !onList[n.toLowerCase()] && !why; box.dataset.i = i;
    var text = document.createElement('span');
    recipeLabel(text, n, note);
    label.append(box, emojiImg(L.createItem(n, state.overrides, 'x', 0, 'shop').emoji, ''), text);
    if (f.qty) { var q = document.createElement('b'); q.className = 'qty-tag'; q.textContent = Recipe.convertQty(f.qty, recipeUnits, f.name, f.alt); label.append(q); }
    rows.push(label);
    if (f.or && f.or.length) rows.push(recipeChoices(f, label, note));
  });
  recipeList.replaceChildren.apply(recipeList, rows);
  $('recipeName').textContent = (title || 'Ingredients') + ' \u00b7 ' + found.length;
  showUnits();
  recipeStage(!!found.length);
  recipeList.scrollTop = 0;
  if (found.length) {
    if (!busy && baseState() !== 'sleepy') { pulse('hop', 460); setFace(FACES.happy); }
    say(L.recipeRemark(title, found), 3200);
  }
  updateRecipeAdd();
}
/** @param {{name: string, or?: string[], pick?: number}} f @returns {string[]} The names to add for a row: the picked one, or all of them when pick is -1. */
function recipeNames(f) {
  var all = [f.name].concat(f.or || []);
  return f.pick === -1 ? all : [all[f.pick || 0]];
}
/** @param {string[]} names @returns {string} "Honey or maple syrup": the names with "or" between, lower case after the first. */
function recipeJoin(names) { return names.map(function (x, k) { return k ? x.charAt(0).toLowerCase() + x.slice(1) : x; }).join(' or '); }
/** Writes a row's words: the ingredient as the recipe has it (never translated) and the note after it. @param {HTMLElement} span @param {string} name @param {string} note */
function recipeLabel(span, name, note) {
  var own = document.createElement('span');
  own.textContent = name; own.setAttribute('data-notr', '');
  span.replaceChildren(own, note);
}
/** The "or" chips under a row: one per option and Both, to pick what goes on the list. @param {Object} f @param {HTMLElement} label @param {string} note @returns {HTMLElement} */
function recipeChoices(f, label, note) {
  var all = [f.name].concat(f.or), wrap = document.createElement('div');
  wrap.className = 'recipe-or'; wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-label', 'Which one');
  all.concat(['Both']).forEach(function (name, k) {
    var b = document.createElement('button'), pick = k === all.length ? -1 : k;
    b.type = 'button'; b.textContent = k === all.length ? (all.length > 2 ? 'All' : 'Both') : name; b.setAttribute('aria-pressed', String(pick === 0));
    if (k < all.length) b.setAttribute('data-notr', '');
    b.addEventListener('click', function () {
      f.pick = pick;
      wrap.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var names = recipeNames(f);
      recipeLabel(label.querySelector('span'), recipeJoin(names), note);
      var img = label.querySelector('img');
      if (img) img.replaceWith(emojiImg(L.createItem(names[0], state.overrides, 'x', 0, 'shop').emoji, ''));
      showUnits();
      updateRecipeAdd();
      sound('tap');
    });
    wrap.append(b);
  });
  return wrap;
}
/** @returns {{name: string, qty: string}[]} The ingredients that are ticked. */
function recipeChosen() {
  return Array.prototype.filter.call(recipeList.querySelectorAll('input'), function (b) { return b.checked; }).map(function (b) { return recipeFound[+b.dataset.i]; });
}
function updateRecipeAdd() {
  var n = recipeChosen().length;
  $('recipeAdd').textContent = n ? 'Add ' + n + (n === 1 ? ' thing' : ' things') + ' to the list' : 'Nothing ticked';
  $('recipeAdd').disabled = !n;
}

/** While the recipe helper is open Fumu searches with his magnifying glass; when ingredients turn up he finds them. @param {boolean} [found] */
function recipeSearch(found) {
  var on = recipeSheet.open && baseState() !== 'sleepy' && !pet.classList.contains('tucked');   // asleep or under the blanket: the glass is put away
  pet.classList.toggle('searching', on);
  pet.classList.toggle('inspecting', on);
  pet.classList.toggle('mg-aha', on && !!found);
  if (on) pet.dataset.prop = 'glass'; else if (pet.dataset.prop === 'glass') delete pet.dataset.prop;
  if (on && !found && !busy) setFace({ eyes: 'open', mouth: 'o', arms: 'idle', x: [] });
}
// if he gets tucked in or falls asleep while the sheet is open, the glass goes away and the arm relaxes
var searchWatch = 0;
function watchSearch() {
  clearInterval(searchWatch); searchWatch = 0;
  if (recipeSheet.open) searchWatch = setInterval(function () { if (pet.classList.contains('searching') && (pet.classList.contains('tucked') || baseState() === 'sleepy')) recipeSearch(); }, 400);
}
recipeSheet.addEventListener('close', function () { watchSearch(); recipeSearch(); if (!busy) settle(); });

/** Shows the input (a new recipe) or the ingredients found. @param {boolean} results */
function recipeStage(results) {
  recipeSheet.classList.toggle('results', results);
  $('recipeInputBox').hidden = results;
  $('recipeResult').hidden = !results;
  if (results) recipeStatus.textContent = '';
  recipeSearch(results);
}

function recipeGo() {
  var text = recipeInput.value.trim();
  recipeStage(false);
  if (!text) { recipeSay('Paste a recipe link or the ingredients first.', true); return; }
  if (Recipe.looksLikeUrl(text)) {
    recipeSay('Reading the recipe…');
    $('recipeGo').disabled = true;
    recipeFetch(text).then(function (html) {
      var rec = Recipe.parseRecipeHtml(html);
      if (!rec) { recipeSay('I couldn\'t find a recipe on that page. Try pasting the ingredients instead.', true); return; }
      showRecipe(rec.title, rec.ingredients);
    }).catch(function (e) {
      if (e && e.message === 'helper') { $('recipeHelper').open = true; recipeSay('Links need the recipe helper: add its address below. Or paste the ingredients.', true); }
      else { recipeSay('I couldn\'t read that page. Try pasting the ingredients instead.', true); }
    }).then(function () { $('recipeGo').disabled = false; });
    return;
  }
  var names = Recipe.recipeFromText(text);
  if (!names.length) { recipeSay('I couldn\'t find ingredients in that.', true); return; }
  showRecipe('', names);
}

/** Puts the ticked ingredients on the shopping list in one go, then Fumu reacts once. */
function recipeAddAll() {
  var names = recipeChosen();
  if (!names.length || isTodo()) return;
  var count = 0;
  names.forEach(function (n) {
    var picked = recipeNames(n);   // all of them make one line: "honey or maple syrup" (the picture follows the first)
    var item = L.createItem(picked[0], state.overrides, newId(), Date.now(), 'shop');
    if (picked.length > 1) item.text = recipeJoin(picked).slice(0, 80);
    var qty = Recipe.convertQty(n.qty, recipeUnits, picked[0], n.alt);
    if (qty) item.qty = qty;
    L.addToList(state.items, item);
    freshIds[item.id] = true;
    count++;
  });
  save();
  render();
  recipeSheet.close();
  recipeInput.value = '';
  recipeStage(false);
  recipeSay('');
  sound('pick');
  if (baseState() === 'sleepy') { say('mm… yum…', 1300); return; }
  if (!busy) { pulse('hop', 460); setFace(FACES.tada || FACES.happy); setTimeout(function () { if (!busy) settle(); }, 900); }
  say(count > 1 ? 'so many yummy things!' : 'ooh!', 1800);
}

$('recipeBtn').addEventListener('click', function () {
  recipeSay('');
  recipeStage(false);
  $('recipeProxy').value = recipeHelper();
  $('recipeHelper').hidden = !!RECIPE_HELPER;   // everyone uses the built-in helper; the box is only for a build without one
  sheetUnderMouth(recipeSheet);
  openDialog(recipeSheet);
  recipeSearch();
  watchSearch();
});
$('recipeGo').addEventListener('click', recipeGo);
$('recipeAdd').addEventListener('click', recipeAddAll);
$('recipeBack').addEventListener('click', function () { sound('tap'); recipeStage(false); recipeInput.focus(); });
recipeList.addEventListener('change', updateRecipeAdd);
$('recipeProxy').addEventListener('change', function () {
  var v = this.value.trim();
  try { if (v) localStorage.setItem(RECIPE_HELPER_KEY, v); else localStorage.removeItem(RECIPE_HELPER_KEY); } catch (e) { /* storage not available */ }
  recipeSay(v ? 'Saved the helper address.' : '');
});

// ---------- change an item's name or amount ----------
var itemSheet = $('itemSheet'), editingItem = '';
/** Opens the small sheet for a shopping item. @param {string} id */
function openItemSheet(id) {
  var item = state.items.filter(function (i) { return i.id === id; })[0];
  if (!item) return;
  editingItem = id;
  $('itemName').value = item.text;
  $('itemQty').value = item.qty || '';
  var by = state.shopList === 'shared' && item.addedWho && (typeof houseMe !== 'function' || item.addedWho !== houseMe()) ? item.addedBy || 'Someone' : '';
  $('itemWho').hidden = !by;
  $('itemWhoName').textContent = by;
  if (item.addedBy && by === item.addedBy) $('itemWhoName').setAttribute('data-notr', ''); else $('itemWhoName').removeAttribute('data-notr');   // (a name is never translated; "Someone" is)
  sheetUnderMouth(itemSheet);
  openDialog(itemSheet);
}
/** Saves the name and amount (the emoji and aisle follow a new name, unless you picked an emoji for it yourself). */
function saveItemSheet() {
  var item = state.items.filter(function (i) { return i.id === editingItem; })[0];
  var name = $('itemName').value.trim(), qty = $('itemQty').value.trim().slice(0, 40);
  if (item && name) {
    if (name !== item.text) {
      var found = L.emojiFor(name, state.overrides);
      item.text = name; item.emoji = found.emoji; item.cat = found.cat;
    }
    if (qty) item.qty = qty; else delete item.qty;
    save();
    render();
    sound('pick');
  }
  itemSheet.close();
}
$('itemSave').addEventListener('click', saveItemSheet);
$('itemCancel').addEventListener('click', function () { itemSheet.close(); });
[$('itemName'), $('itemQty')].forEach(function (el) { el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); saveItemSheet(); } }); });

/** Marks the chosen units button and rewrites the amounts shown (nothing else changes, so ticks stay). */
function showUnits() {
  $('recipeUnits').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.units === recipeUnits)); });
  recipeList.querySelectorAll('input').forEach(function (box) {
    var q = box.parentNode.querySelector('.qty-tag'), f = recipeFound[+box.dataset.i];
    if (q && f) q.textContent = Recipe.convertQty(f.qty, recipeUnits, recipeNames(f)[0], f.alt);
  });
}
$('recipeUnits').addEventListener('click', function (e) {
  var b = e.target.closest('button');
  if (!b) return;
  recipeUnits = b.dataset.units;
  try { localStorage.setItem('nibble-units', recipeUnits); } catch (err) { /* storage not available */ }
  sound('tap');
  showUnits();
});
