// Edit pet: name, species and skin (the panels sit on the Pet tab of the dressing room, app-dress.js).
// These files are plain scripts that share one scope, loaded in the order listed in index.html.
'use strict';

// ---------- your pet: name and species ----------
var SPECIES = [
  { id: 'birdie', label: 'Birdie' },   // Fumu the pigeon is the mascot, so the bird comes first
  { id: 'kitty', label: 'Cat' },
  { id: 'puppy', label: 'Dog' },
  { id: 'mochi', label: 'Mochi' },
  { id: 'pig', label: 'Pig' },
  { id: 'bunny', label: 'Bunny' },
  { id: 'cow', label: 'Cow' },
  { id: 'hamster', label: 'Hamster' },
  { id: 'frog', label: 'Frog' },
  { id: 'hedgehog', label: 'Hedgehog' },
  { id: 'axolotl', label: 'Axolotl' },
  { id: 'mouse', label: 'Mouse' },
  { id: 'monkey', label: 'Monkey' },
  { id: 'dragon', label: 'Dragon' }
];
var petNameInput = $('petNameInput'), speciesGrid = $('speciesGrid');

/** @returns {string} The pet's name, or "Fumu" if it is blank. */
function petName() { return (state.pet.name || '').trim() || 'Fumu'; }
/** Shows the pet's name, species and outfit everywhere on the page. */
function applyPet() {
  var name = petName();
  pet.dataset.species = state.pet.species;
  pet.dataset.skin = state.pet.skin || '';
  pet.classList.toggle('beaked', L.isBird(state.pet.species));
  pet.setAttribute('aria-label', name + ', your pet');
  document.querySelectorAll('.pet-name').forEach(function (el) { el.textContent = name; });
  document.title = 'Fumufumu';   // the app's name, whatever the pet is called
  dressUp(pet, state.pet.outfit);
  speciesGrid.querySelectorAll('button').forEach(function (b) {
    b.setAttribute('aria-pressed', b.dataset.species === state.pet.species ? 'true' : 'false');
  });
  renderSkins();
  if (typeof toyBackHome === 'function') toyBackHome();   // a bigger or smaller pet needs the toy a different distance away
  if (typeof dressSheet !== 'undefined' && dressSheet.open) buildDressView();   // the dressing room shows the new species or skin
}

/**
 * A copy of the pet drawing for a button or the dressing room.
 * @param {string} [species] For a small still copy of one species: the other species' parts are left out (they would be hidden anyway,
 *   and the drawing holds every species, so a full copy is about 900 nodes; the species and skin tiles hold over twenty of them).
 * @param {string} [skin] With `species`: the skin whose parts to keep ('' keeps none).
 * @returns {SVGSVGElement}
 */
function petCopy(species, skin) {
  var copy = petSvg.cloneNode(true);
  copy.querySelectorAll('defs').forEach(function (d) { d.remove(); });
  copy.querySelector('.pet-body').removeAttribute('transform'); // not caught mid-squish
  if (species) {
    copy.querySelectorAll('[data-sp]').forEach(function (el) { if (el.dataset.sp !== species) el.remove(); });
    copy.querySelectorAll('[data-sk]').forEach(function (el) { if (!skin || el.dataset.sk.split(' ').indexOf(skin) === -1) el.remove(); });
  }
  return copy;
}
/** Species buttons show a small still copy of the pet. They are built the first time the dressing room opens: twenty mini pets are a lot of page. */
function buildSpeciesGrid() {
  if (speciesGrid.firstChild) return;
  SPECIES.forEach(function (sp) {
    var b = document.createElement('button');
    b.type = 'button';
    b.dataset.species = sp.id;
    var mini = document.createElement('div');
    mini.className = 'pet mini x-cheeks' + (L.isBird(sp.id) ? ' beaked' : '');
    mini.dataset.species = sp.id;
    mini.dataset.eyes = 'open';
    mini.dataset.mouth = 'smile';
    mini.dataset.arms = 'rest';
    mini.appendChild(petCopy(sp.id, ''));
    var label = document.createElement('span');
    label.textContent = sp.label;
    b.append(mini, label);
    speciesGrid.appendChild(b);
  });
}
var minisStale = true;   // the species and skin tiles do not show what he wears now
/** Dresses the species and skin tiles in what he wears now (only while they are on show: over twenty little pets to redraw). */
function dressMinis() {
  var panel = speciesGrid.closest('.dress-panel');
  if (!speciesGrid.firstChild || (panel && panel.hidden)) { minisStale = true; return; }
  minisStale = false;
  [speciesGrid, skinGrid].forEach(function (grid) {
    grid.querySelectorAll('.pet.mini').forEach(function (mini) { dressUp(mini, state.pet.outfit); });
  });
}

// ---------- skins: a species can wear a skin that changes how it looks ----------
var skinGrid = $('skinGrid'), skinField = $('skinField');
/** Shows the skin choices for the current species (an "original" look plus its skins), or hides them if it has none. */
function renderSkins() {
  if (!speciesGrid.firstChild) return;   // the dressing room has not been opened yet (buildSpeciesGrid draws these then)
  var mine = Skins.filter(function (s) { return s.base === state.pet.species; });
  skinField.hidden = mine.length === 0;
  var options = [{ id: '', label: 'Original' }].concat(mine);
  skinGrid.replaceChildren.apply(skinGrid, options.map(function (sk) {
    var b = document.createElement('button');
    b.type = 'button';
    b.dataset.skin = sk.id;
    b.setAttribute('aria-pressed', sk.id === (state.pet.skin || '') ? 'true' : 'false');
    var mini = document.createElement('div');
    mini.className = 'pet mini x-cheeks' + (L.isBird(state.pet.species) ? ' beaked' : '');
    mini.dataset.species = state.pet.species;
    mini.dataset.skin = sk.id;
    mini.dataset.eyes = 'open';
    mini.dataset.mouth = 'smile';
    mini.dataset.arms = 'rest';
    mini.appendChild(petCopy(state.pet.species, sk.id));
    var label = document.createElement('span');
    label.textContent = sk.label;
    b.append(mini, label);
    return b;
  }));
  refreshLocks();
  dressMinis();
}
skinGrid.addEventListener('click', function (e) {
  var b = e.target.closest('button');
  if (!b) return;
  if (!unlocked('skin', b.dataset.skin)) { lockHint(speciesHint, 'skin', b.dataset.skin); return; }
  speciesHint.hidden = true;
  sound('pick');
  state.pet.skin = b.dataset.skin;
  save();
  applyPet();
  if (!busy) { setFace(FACES.tada); pulse('hop', 500); setTimeout(function () { if (!busy) settle(); }, 900); }
});

speciesGrid.addEventListener('click', function (e) {
  var b = e.target.closest('button');
  if (!b) return;
  if (!unlocked('species', b.dataset.species)) { lockHint(speciesHint, 'species', b.dataset.species); return; }
  speciesHint.hidden = true;
  sound('pick');
  if (state.pet.species !== b.dataset.species) state.pet.skin = '';   // skins belong to one species
  state.pet.species = b.dataset.species;
  save();
  applyPet();
  if (!busy) { setFace(FACES.tada); pulse('hop', 500); setTimeout(function () { if (!busy) settle(); }, 900); }
});
// The name shows as text with an Edit button, so opening the sheet doesn't pop up the phone keyboard.
var petNameShow = $('petNameShow'), lastNameTap = 0;
function showName() {
  $('petNameText').textContent = petName();
  petNameInput.hidden = true;
  petNameShow.hidden = false;
  petNameShow.classList.toggle('unnamed', petName() === 'Fumu');   // still the first name: the pencil wiggles to show it can be changed
}
function startRename() {
  petNameInput.value = state.pet.name || '';
  petNameShow.hidden = true;
  petNameInput.hidden = false;
  petNameInput.focus();
  petNameInput.select();
}
function finishRename(keep) {
  if (petNameInput.hidden) return;
  if (keep) {
    state.pet.name = L.cleanName(petNameInput.value, petName());
    save();
    applyPet();
  }
  showName();
  $('petNameEdit').focus();
}
$('petNameEdit').addEventListener('click', startRename);
petNameInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') { e.preventDefault(); finishRename(true); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finishRename(false); }
});
petNameInput.addEventListener('blur', function () { finishRename(true); });

// ---------- the title always fits: a long name makes it a little smaller, never cut off ----------
var brandFitting = false;
/** Shrinks the title (in steps) until all of it shows, down to a readable minimum. */
function fitBrand() {
  if (brandFitting) return;
  brandFitting = true;
  var el = $('brand'), nm = $('brandName');
  var cut = function () { return el.scrollWidth > el.clientWidth + 1 || nm.scrollWidth > nm.clientWidth + 1; };
  el.style.fontSize = '';
  var size = parseFloat(getComputedStyle(el).fontSize);
  while (cut() && size > 12) { size -= 0.5; el.style.fontSize = size + 'px'; }
  brandFitting = false;
}
// (once a frame at most: measuring makes the browser lay out the whole page, and during startup the title changes several times)
var brandQueued = false;
function fitBrandSoon() {
  if (brandQueued) return;
  brandQueued = true;
  requestAnimationFrame(function () { brandQueued = false; fitBrand(); });
}
new MutationObserver(fitBrandSoon).observe($('brand'), { childList: true, characterData: true, subtree: true });
window.addEventListener('resize', fitBrandSoon);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitBrandSoon);
fitBrandSoon();
