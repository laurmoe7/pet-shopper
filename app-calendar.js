// The calendar (to-do list only): a month at a glance for birthdays and other plans made ahead. A plan is simply a task
// with a due day (birthdays repeat every year), so it also shows up in the to-do list when its day comes near.
// These files are plain scripts that share one scope, loaded in the order listed in index.html.
'use strict';

var calSheet = $('calSheet'), calGrid = $('calGrid'), calList = $('calList'), calInput = $('calInput'), calKind = 'plan';
var calYear = 0, calMonth = 0, calSel = '';
var CAL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
var CAL_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** @returns {string} A day as "Thursday 15 October". */
function calDayName(day) {
  var d = new Date(+day.slice(0, 4), +day.slice(5, 7) - 1, +day.slice(8, 10), 12);
  return CAL_DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + CAL_MONTHS[d.getMonth()];
}
/** Draws the month: a button per day, with a small dot for each plan that day. */
/** @returns {Item[]} The to-do list, which holds the plans: on show in to-do mode, waiting in the stash otherwise. */
function planList() { return isTodo() ? state.items : state.stash; }
/** Replaces the to-do list wherever it is kept. @param {Item[]} list */
function setPlanList(list) { if (isTodo()) state.items = list; else state.stash = list; }
function renderCalendar() {
  var today = todayKey();
  // the month and year are drop-down menus, to jump straight to a month
  var ms = $('calMonthSel'), ys = $('calYearSel');
  if (!ms.options.length) CAL_MONTHS.forEach(function (m, i) { ms.add(new Option(m, i)); });
  var y0 = +today.slice(0, 4) - 1, y1 = Math.max(+today.slice(0, 4) + 8, calYear);
  if (ys.options.length !== y1 - y0 + 1 || +ys.options[0].value !== y0) {
    ys.replaceChildren();
    for (var y = y0; y <= y1; y++) ys.add(new Option(y, y));
  }
  if (calYear < y0) ys.add(new Option(calYear, calYear), 0);
  ms.value = calMonth; ys.value = calYear;
  calGrid.replaceChildren.apply(calGrid, L.monthGrid(calYear, calMonth).map(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.dataset.day = c.day;
    b.className = 'cal-cell' + (c.inMonth ? '' : ' out') + (c.day === today ? ' today' : '') + (c.day === calSel ? ' sel' : '');
    b.setAttribute('aria-label', calDayName(c.day));
    var n = document.createElement('span');
    n.textContent = +c.day.slice(8, 10);
    var dots = document.createElement('span');
    dots.className = 'cal-dots';
    L.tasksOn(planList(), c.day).slice(0, 3).forEach(function (t) {
      var dot = document.createElement('i');
      dot.className = (t.repeat === 'yearly' ? 'yearly' : '') + (t.done ? ' done' : '');
      dots.appendChild(dot);
    });
    b.append(n, dots);
    return b;
  }));
  renderCalDay();
}
/** Shows the chosen day's plans, and the box to add one (not for days that are over). */
function renderCalDay() {
  $('calDayTitle').textContent = calDayName(calSel) + (calSel === todayKey() ? ' ' + T('(today)') : '');
  var tasks = L.tasksOn(planList(), calSel);
  calList.replaceChildren.apply(calList, tasks.length ? tasks.map(function (t) {
    var li = document.createElement('li');
    li.className = t.done ? 'done' : '';
    var text = document.createElement('span');
    text.textContent = t.text + (t.time ? ' · ' + fmtTime(t.time) : '') + (t.repeat ? ' ↻' : '');
    text.className = 'cal-text';
    text.dataset.id = t.id;
    text.setAttribute('data-notr', '');   // (typed: never translated)
    text.title = T('Tap to edit');
    keyTap(text, 'Edit ' + t.text);
    var del = document.createElement('button');
    del.type = 'button'; del.className = 'text-btn cal-del'; del.dataset.id = t.id;
    del.setAttribute('aria-label', 'Remove ' + t.text); del.textContent = '✕';
    var pen = document.createElement('span');
    pen.className = 'cal-pen'; pen.setAttribute('aria-hidden', 'true'); pen.textContent = '✎';
    li.append(emojiImg(t.emoji, ''), text, pen, del);
    return li;
  }) : [Object.assign(document.createElement('li'), { className: 'cal-empty', textContent: calSel < todayKey() ? 'Nothing was planned.' : 'Nothing planned yet.' })]);
  $('calAdd').classList.toggle('off', calSel < todayKey());   // hidden but still taking its room, so the sheet never changes height
}
/**
 * Puts a plan on the calendar: a task due on that day. It also joins the to-do list.
 * @param {string} text
 * @param {string} day
 * @param {string} [repeat]  A repeat id ('yearly' for birthdays).
 */
function addPlan(text, day, repeat, time, birthday) {
  text = text.trim();
  if (!text || day < todayKey()) return;
  if (birthday && !/birthday|bday|verjaardag/i.test(text)) text += "'s birthday";
  var item = L.createItem(text, state.overrides, newId(), Date.now(), 'todo');
  if (birthday) item.emoji = '🎂';
  item.due = day;
  if (time) item.time = time;
  if (repeat) item.repeat = repeat;
  var plans = planList();
  L.addToList(plans, item);
  setPlanList(L.sortByDue(plans, todayKey()));
  freshIds[item.id] = true;
  save();
  render();
  renderCalendar();
  sound('pick');
  if (!busy && baseState() !== 'sleepy') say(pick(['on the calendar!', 'I\'ll remind you!', 'noted ✦', repeat === 'yearly' ? 'every year, got it!' : 'got it!']), 1500);
}
/** Opens the sheet on this month, with today picked. */
function openCalendar() {
  var now = L.dayKey(petNow());
  calYear = +now.slice(0, 4); calMonth = +now.slice(5, 7) - 1; calSel = now;
  resetCalForm();
  renderCalendar();
  openDialog(calSheet);
}
/** After the month changes: the chosen day goes to today (in this month) or the 1st, so what's shown is what you add to. */
function calPick() {
  var today = todayKey(), key = calYear + '-' + (calMonth < 9 ? '0' : '') + (calMonth + 1);
  calSel = today.slice(0, 7) === key ? today : key + '-01';
}
/** Moves the month shown by n. */
function calStep(n) {
  calMonth += n;
  if (calMonth < 0) { calMonth = 11; calYear--; } else if (calMonth > 11) { calMonth = 0; calYear++; }
  calPick();
  renderCalendar();
  sound('tap');
}

$('calBtn').addEventListener('click', openCalendar);
$('calMonthSel').addEventListener('change', function () { calMonth = +this.value; calPick(); sound('tap'); renderCalendar(); });
$('calYearSel').addEventListener('change', function () { calYear = +this.value; calPick(); sound('tap'); renderCalendar(); });
$('farNote').addEventListener('click', openCalendar);
$('calPrev').addEventListener('click', function () { calStep(-1); });
$('calNext').addEventListener('click', function () { calStep(1); });
calGrid.addEventListener('click', function (e) {
  var b = e.target.closest('.cal-cell');
  if (!b) return;
  calSel = b.dataset.day;
  if (!b.classList.contains('out') || +calSel.slice(5, 7) - 1 === calMonth) { /* same month */ } else { calYear = +calSel.slice(0, 4); calMonth = +calSel.slice(5, 7) - 1; }
  sound('tap');
  renderCalendar();
});
/** Fills the repeat menu and puts the add form back to a plain plan. */
function resetCalForm() {
  var rs = $('calRepeat');
  if (!rs.options.length) rs.replaceChildren.apply(rs, L.REPEATS.filter(function (r) { return r.id !== 'days'; }).map(function (r) { return new Option(r.label, r.id); }));
  calInput.value = ''; $('calTime').value = ''; rs.value = ''; setCalKind('plan');
}
/** Picks what is being added: a plan (no repeat) or a birthday (every year, with a cake). @param {'plan'|'birthday'} kind */
function setCalKind(kind) {
  calKind = kind;
  $('calKinds').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.kind === kind)); });
  $('calRepeat').value = kind === 'birthday' ? 'yearly' : $('calRepeat').value === 'yearly' ? '' : $('calRepeat').value;
  calInput.placeholder = kind === 'birthday' ? 'Whose birthday?' : 'Add a plan…';
}
$('calKinds').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { setCalKind(b.dataset.kind); sound('tap'); } });
// a birthday (or an anniversary) is probably yearly: switch it on as it is typed
calInput.addEventListener('input', function () {
  if (/birthday|bday|verjaardag/i.test(calInput.value) && calKind !== 'birthday') setCalKind('birthday');
});
function submitPlan() {
  addPlan(calInput.value, calSel, $('calRepeat').value, $('calTime').value, calKind === 'birthday');
  resetCalForm();
}
$('calAddBtn').addEventListener('click', submitPlan);
calInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submitPlan(); } });
calList.addEventListener('click', function (e) {
  var edit = e.target.closest('.cal-text, .cal-pen, img');
  if (edit && !e.target.closest('.cal-del')) {   // tap a plan to change its day, time, repeat, name or emoji (the task sheet; the calendar comes back after)
    var id = (edit.dataset && edit.dataset.id) || (edit.closest('li').querySelector('.cal-text') || {dataset: {}}).dataset.id;
    if (id) { taskFromCal = true; openTaskSheet(id); }
    return;
  }
  var del = e.target.closest('.cal-del');
  if (!del) return;
  setPlanList(planList().filter(function (i) { return i.id !== del.dataset.id; }));
  save();
  render();
  renderCalendar();
  sound('remove');
});
