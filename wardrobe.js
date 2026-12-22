/* Wardrobe: the items you can dress your pet in.
 * Each item has a slot: "hat" (one thing on the head at a time) or "face"
 * (glasses, worn alongside a hat), a label, `lines` the pet says when you point at it in the dressing room, and SVG
 * drawn in the pet's 160x150 coordinate space.
 * Hats sit on the top of the head (around x 80, y 38) and are drawn a little
 * bigger. Items with `layer: 'body'` (like the hoodie) are drawn at full size
 * over the whole pet instead; `hood: true` tucks the pet's own ears away.
 * `snug: true` sits close on the head, so the mochi twist and chick tuft tuck under it; `tuck: true` hides ears and horns that stand up.
 * `wig: true` marks hair (one at a time, under any hat); `reach` is how far it sticks out past his box at each side, in his own units.
 * Face items are drawn at normal size over the eyes (around y 92); neck items across
 * the bottom of the body under the face (around y 118); feet items over the feet (y 137).
 * `icon` is the viewBox for the dressing-room button; `mini` a closer one for the Shop's small pictures.
 * Add a new item here and it shows up in the dressing room.
 */
(function (root) {
  'use strict';
  /**
   * Over-ear headphones: padded band hugging the head, hinge brackets, round cups
   * with silver rims and cushions, and a cable from the left cup. `tone` adds a colour class.
   * @param {string} tone
   */
  function phones(tone) {
    return '<g class="hat-phones' + (tone ? ' ' + tone : '') + '">' +
      '<path class="phones-cable" d="M23 80 C20 88 27 92 24 100 C22.5 104 21 106 21.5 108.5"/>' +
      '<rect class="phones-plug" x="19.6" y="107.5" width="4" height="6" rx="1.4"/>' +
      '<path class="phones-band" d="M26.9 65.1 C34.1 46.1 52.1 30.9 80 30.9 C107.9 30.9 125.9 46.1 133.1 65.1"/>' +
      '<path class="phones-band-in" d="M26.9 65.1 C34.1 46.1 52.1 30.9 80 30.9 C107.9 30.9 125.9 46.1 133.1 65.1"/>' +
      '<path class="phones-band-shine" d="M47 39.5 C55 34.5 63 32.6 70 32"/>' +
      '<rect class="phones-hinge" x="26" y="48.5" width="8" height="10" rx="2.6" transform="rotate(-22 30 53.5)"/>' +
      '<rect class="phones-hinge" x="126" y="48.5" width="8" height="10" rx="2.6" transform="rotate(22 130 53.5)"/>' +
      '<ellipse class="phones-cushion" cx="32.5" cy="69" rx="6" ry="12.5"/>' +
      '<ellipse class="phones-cushion" cx="127.5" cy="69" rx="6" ry="12.5"/>' +
      '<ellipse class="phones-cup" cx="27" cy="69" rx="9.6" ry="12.8"/>' +
      '<ellipse class="phones-cup" cx="133" cy="69" rx="9.6" ry="12.8"/>' +
      '<ellipse class="phones-rim" cx="27" cy="69" rx="6.4" ry="9"/>' +
      '<ellipse class="phones-rim" cx="133" cy="69" rx="6.4" ry="9"/>' +
      '<path class="phones-shine" d="M22.5 63 Q23.5 60 26.5 59.2 M128.5 63 Q129.5 60 132.5 59.2"/>' +
      '</g>';
  }

  /**
   * A fluffy feather boa: lots of overlapping puffs draped along the bottom of the body,
   * with one end hanging down. The puffs are drawn twice, outlined underneath and filled
   * on top, so they merge into one soft, bumpy shape.
   * @returns {string} SVG markup.
   */
  /**
 * A cowboy boot spur: a short arm out of the side of the boot at the ankle and a star-shaped wheel.
 * @param {number} x Outer side of the boot shaft.
 * @param {number} dir -1 for the left boot (spur points left), 1 for the right boot.
 */
function spur(x, dir) {
  var cx = x + dir * 5.6, cy = 135, star = '';
  for (var i = 0; i < 10; i++) {
    var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 1.5 : 3.6;
    star += (i ? ' L' : 'M') + (cx + Math.cos(a) * r).toFixed(2) + ' ' + (cy + Math.sin(a) * r).toFixed(2);
  }
  return '<path class="spur-arm" d="M' + (x - dir * .4) + ' 136 L' + (cx - dir * 1.4) + ' ' + cy + '"/>' +
    '<path class="spur-star" d="' + star + ' Z"/><circle class="spur-pin" cx="' + cx + '" cy="' + cy + '" r=".7"/>';
}
function boa() {
    var puffs = [];
    // a fixed wobble (not random) so the boa looks the same every time
    function wob(i, k) { return Math.sin(i * 12.9898 + k * 78.233) * 0.5; }
    // across the body, sagging in the middle
    for (var i = 0; i <= 26; i++) {
      var t = i / 26, x = 17 + 126 * t, y = 115 + 22 * t * (1 - t);
      puffs.push([x + wob(i, 1) * 2, y + wob(i, 2) * 4, 6.4 + wob(i, 3) * 2]);
      // a second, offset row of puffs for volume
      if (i % 2) puffs.push([x + 2, y + 3.5 + wob(i, 6) * 2, 5 + wob(i, 7) * 1.4]);
    }
    // the end that drapes down the right side, getting thinner
    for (var j = 1; j <= 8; j++) {
      puffs.push([137 + Math.sin(j * 0.9) * 2.6 + wob(j, 4), 117 + j * 3.6, 6.2 - j * 0.4 + wob(j, 5) * 0.8]);
    }
    function circles(cls) {
      return puffs.map(function (p) {
        return '<circle class="' + cls + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + p[2].toFixed(1) + '"/>';
      }).join('');
    }
    // feathery wisps fanning out of every puff, up, down and outwards
    var wisps = '';
    puffs.forEach(function (q, k) {
      [-1, 1].forEach(function (side) {
        var ang = (side < 0 ? -Math.PI / 2 : Math.PI / 2) + wob(k, side + 8) * 1.6;
        var x0 = q[0] + Math.cos(ang) * (q[2] - 1), y0 = q[1] + Math.sin(ang) * (q[2] - 1);
        var x1 = q[0] + Math.cos(ang) * (q[2] + 3.4), y1 = q[1] + Math.sin(ang) * (q[2] + 3.4);
        wisps += 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' Q' + (x0 + 2).toFixed(1) + ' ' + ((y0 + y1) / 2).toFixed(1) + ' ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' ';
      });
    });
    var shine = puffs.filter(function (_, n) { return n % 4 === 1; }).map(function (p) {
      return 'M' + (p[0] - 2).toFixed(1) + ' ' + (p[1] - 1).toFixed(1) + ' q1.4 -1.8 3.2 -1.6';
    }).join(' ');
    return '<path class="boa-wisp" d="' + wisps + '"/>' + circles('boa-edge') + circles('boa-puff') +
      '<path class="boa-wisp-in" d="' + wisps + '"/>' +
      '<path class="boa-shine" d="' + shine + '"/>';
  }

  /**
   * A five-pointed star with soft corners (the outline's round joins do the softening).
   * @param {number} cx @param {number} cy @param {number} R Outer radius. @param {number} r Inner radius.
   * @returns {string} A path's d.
   */
  function starPath(cx, cy, R, r) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R;
      d += (i ? ' L' : 'M') + (cx + Math.cos(a) * q).toFixed(1) + ' ' + (cy + Math.sin(a) * q).toFixed(1);
    }
    return d + ' Z';
  }
  /** @returns {string} A heart's d, centred on cx, cy and about 2 * s wide. */
  function heartPath(cx, cy, s) {
    function f(n) { return n.toFixed(1); }
    return 'M' + f(cx) + ' ' + f(cy + s * .95) + ' C' + f(cx - s * 1.55) + ' ' + f(cy - s * .05) + ' ' + f(cx - s * .9) + ' ' + f(cy - s * 1.25) + ' ' + f(cx) + ' ' + f(cy - s * .55) +
      ' C' + f(cx + s * .9) + ' ' + f(cy - s * 1.25) + ' ' + f(cx + s * 1.55) + ' ' + f(cy - s * .05) + ' ' + f(cx) + ' ' + f(cy + s * .95) + ' Z';
  }
  /** @returns {number[]} The point at t (0 to 1) on the curve neckwear follows across the bottom of the body. */
  function neckAt(t) {
    return [14 * (1 - t) * (1 - t) + 160 * t * (1 - t) + 146 * t * t, 107 * (1 - t) * (1 - t) + 270 * t * (1 - t) + 107 * t * t];
  }
  /** @returns {string} A little daisy at 0,0: petals drawn twice (outline under, fill on top) so they read as one flower. */
  function daisy(tone) {
    var petals = '';
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3 + .5;
      petals += '<circle cx="' + (Math.cos(a) * 3.3).toFixed(1) + '" cy="' + (Math.sin(a) * 3.3).toFixed(1) + '" r="2.5"/>';
    }
    return '<g class="daisy-edge">' + petals + '</g><g class="daisy-petal ' + tone + '">' + petals + '<circle r="3"/></g><circle class="daisy-eye" r="2.1"/>';
  }

  // ---- shared pieces for the build 759 outfits (same cut as the dresses: a band of cloth round the lower body) ----
  var FR_SIDE = ' L148.6 113.8 L143.0 120.6 L134.7 126.1 L124.0 130.3 L111.1 133.3 L96.4 135 L80.0 135.6 L63.6 135 L48.9 133.3 L36.0 130.3 L25.3 126.1 L17.0 120.6 L11.4 113.8 Z';
  var FR_V = 'M15 106 Q46 107.6 66 111.4 L80 121 L94 111.4 Q114 107.6 145 106' + FR_SIDE;   // V neckline
  var FR_ROUND = 'M15 106 Q80 118 145 106' + FR_SIDE;                                          // round neckline
  var FR_RUFFLE = 'M17.6 113.8 L22.7 120.6 L30.3 126.1 L40.0 130.3 L51.7 133.3 L65.1 135.0 L80.0 135.6 L94.9 135.0 L108.3 133.3 L120.0 130.3 L129.7 126.1 L137.3 120.6 L142.4 113.8 L142.4 119.8 Q139.8 126.0 137.3 126.6 Q133.5 132.2 129.7 132.1 Q124.9 137.0 120.0 136.3 Q114.2 140.6 108.3 139.3 Q101.6 143.0 94.9 141.0 Q87.5 144.1 80.0 141.6 Q72.5 144.1 65.1 141.0 Q58.4 143.0 51.7 139.3 Q45.8 140.6 40.0 136.3 Q35.1 137.0 30.3 132.1 Q26.5 132.2 22.7 126.6 Q20.2 126.0 17.6 119.8 Z';
  var FR_FOLDS = 'M22.7 120.9 q.3 2.2 0 4.4 M40.0 130.6 q.3 2.2 0 4.4 M65.1 135.3 q.3 2.2 0 4.4 M94.9 135.3 q.3 2.2 0 4.4 M120.0 130.6 q.3 2.2 0 4.4 M137.3 120.9 q.3 2.2 0 4.4';
  /** A ruffled hem, a little wider than the body. */
  function frRuffle(fill, fold) {
    return '<g transform="translate(80 0) scale(1.1 1) translate(-80 0)"><path class="fr-part" fill="' + fill + '" d="' + FR_RUFFLE + '"/>' +
      '<path class="fr-mark" stroke="' + fold + '" stroke-width="1.1" d="' + FR_FOLDS + '"/></g>';
  }
  /** A plain hem band `dy` deep, `wide` times the body's width. */
  function frHem(fill, dy, wide) {
    var p = [[17.6, 113.8], [22.7, 120.6], [30.3, 126.1], [40, 130.3], [51.7, 133.3], [65.1, 135], [80, 135.6], [94.9, 135], [108.3, 133.3], [120, 130.3], [129.7, 126.1], [137.3, 120.6], [142.4, 113.8]];
    var d = 'M' + p.map(function (q) { return q[0] + ' ' + q[1]; }).join(' L');
    d += ' L' + p.slice().reverse().map(function (q) { return q[0] + ' ' + (q[1] + dy).toFixed(1); }).join(' L') + ' Z';
    return '<g transform="translate(80 0) scale(' + wide + ' 1) translate(-80 0)"><path class="fr-part" fill="' + fill + '" d="' + d + '"/></g>';
  }
  /** The cloth itself: `under` is drawn below it (a hem), `print` is clipped to it, `over` goes on top. */
  function frock(id, neck, fill, under, print, over) {
    return '<g class="cl fr-' + id + '"><clipPath id="' + id + 'Clip"><path d="' + neck + '"/></clipPath>' + under +
      '<path fill="' + fill + '" d="' + neck + '"/><g clip-path="url(#' + id + 'Clip)">' + print + '</g>' +
      '<path class="fr-edge" d="' + neck + '"/>' + over + '</g>';
  }
  /** Something drawn on the left and mirrored to the right. */
  function frBoth(svg) { return svg + '<g transform="translate(160 0) scale(-1 1)">' + svg + '</g>'; }
  /**
   * A wig, in two layers so his own ears poke out: `.wig-back` (the hair round the head, tails, buns), which dressUp moves behind his body and
   * his ears, and `.wig-front` (the fringe and sidelocks) over his forehead. The outline runs one way round: `over` starts at the right side of
   * the head and goes down to the right sidelock's tip, `fringe` goes on up and across the forehead to the left tip, `under` goes back up the
   * left side, and `top` over the head to where it began.
   * @param {string} id
   * @param {{fill: string, shade: string, light: string, over: string, fringe: string, under: string, top: string, back: string, strands: string, behind: string, ties: string, ends: string, shine: string, inside: string, tips: string, bare: boolean}} o
   *   Three colours, the outline, then more back hair, the strand lines, and things on the hair (`behind` goes with the back hair; `ties` at the roots of tails and buns, drawn over his ears and once more with the back hair, where they stay under a hood; `ends` on the fringe), the shine when it is not the usual one, and the dark inside of the wig (seen in its picture only: he fills it), and coloured `tips` under the outline. With `bare` the round top has no outline: `back` draws a bigger shape there.
   */
  function wig(id, o) {
    var edge = o.over + ' ' + o.fringe + ' ' + o.under, tip = o.over.match(/(\S+ \S+)$/)[1];
    var left = o.under.match(/(\S+ \S+)$/)[1], right = o.over.match(/^M(\S+ \S+)/)[1];
    return '<g class="hat-' + id + '"><g class="wig-back">' +
      '<path class="fr-part" fill="' + (o.inside || o.shade) + '" d="M36 66 C40 51 58 41 80 41 C102 41 120 51 124 66 C125.6 76 124.6 84 121 89.6 Q80 98.6 39 89.6 C35.4 84 34.4 76 36 66 Z"/>' + (o.back || '') +
      '<path class="wig-cap' + (o.bare ? '' : ' fr-part') + '" fill="' + o.fill + '" d="' + edge + ' ' + o.top + ' Z"/>' + (o.behind || '') + (o.ties || '') + '</g>' +
      '<g class="wig-front">' +
      // the fringe's soft shadow on his forehead, then the hair (up to the edge of his head, where the ears come out), its shine and its lines
      '<path class="wig-shadow" transform="translate(0 2.6)" d="M' + tip + ' ' + o.fringe + ' C44 60 60 44 80 44 C100 44 116 60 ' + tip + ' Z"/>' +
      '<path fill="' + o.fill + '" d="' + edge + ' L27.4 ' + left.split(' ')[1] + ' C27.8 57 46 32.6 80 32.6 C114 32.6 132.2 57 132.6 ' + right.split(' ')[1] + ' L' + right + ' Z"/>' + (o.tips || '') +
      '<path fill="' + o.light + '" stroke="' + o.light + '" stroke-width="1.5" stroke-linejoin="round" d="' + (o.shine || WIG_SHINE) + '"/>' +
      '<path class="fr-mark" stroke="' + o.shade + '" stroke-width="1.3" d="' + o.strands + '"/>' +
      // (a bare wig's sides melt into the bigger shape behind them)
      (o.bare ? '<path class="fr-mark" stroke="' + o.shade + '" stroke-width="1.3" d="' + o.over + ' M' + o.fringe.match(/(\S+ \S+)$/)[1] + ' ' + o.under + '"/>' : '') +
      '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.5" d="' + (o.bare ? 'M' + tip + ' ' + o.fringe : edge) + '"/>' + (o.ties || '') + (o.ends || '') + '</g>' +
      '<g class="wig-ears-top"></g></g>';
  }
  /** The shine on a wig: a band round the head with a jagged lower edge, like hair in anime, and a small piece further on. */
  var WIG_SHINE = 'M44.6 53.4 C50 45.4 58 41 68.6 39.2 L67 43.2 L64.6 42.4 L61.4 47 L58.8 45.6 L54.4 50.6 L52 49.2 Z M75.6 38.6 Q79 38.2 82.6 38.4 L80.6 42 L76.4 42.4 Z';
  /** A ribbon tied round a tail at (x, y): plump loops across it, the knot, and two ends hanging down. @param {number} turn Degrees. @param {number} s Size. */
  function wigBow(x, y, turn, s, fill, fold) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + turn + ') scale(' + s + ')">' +
      '<path class="fr-thin" fill="' + fold + '" d="M-1.6 1 C-3 5 -6 8 -9 10 L-4.6 10.4 L-3.4 13.6 C-1 10 .4 6 .8 2 Z M1.6 1 C2.6 5 5 8 8 10.6 L3.8 10.8 L2.4 14 C.4 10.4 -.6 6 -.8 2 Z"/>' +
      '<path class="fr-thin" fill="' + fill + '" d="M0 0 C-3 -5.6 -9.6 -8.4 -12.2 -5.4 C-14.2 -2.6 -13.4 3.4 -10.6 4.8 C-7.4 6 -3 3.4 0 0 Z M0 0 C3 -5.6 9.6 -8.4 12.2 -5.4 C14.2 -2.6 13.4 3.4 10.6 4.8 C7.4 6 3 3.4 0 0 Z"/>' +
      '<path class="fr-mark" stroke="' + fold + '" stroke-width="1.1" d="M-3.4 -.6 Q-6.6 -2.6 -9 -2.4 M-3.6 .8 Q-6 1.6 -7.6 1.4 M3.4 -.6 Q6.6 -2.6 9 -2.4 M3.6 .8 Q6 1.6 7.6 1.4"/>' +
      '<rect class="fr-thin" fill="' + fill + '" x="-2.8" y="-3" width="5.6" height="6" rx="2.2"/></g>';
  }
  /** A braid: plump locks laid over each other from side to side, down the points. @param {number[][]} at The middle of each pair of locks, top to bottom, and its turn in degrees. */
  function wigPlait(at, fill, shade, light) {
    return at.map(function (p, i) {
      var s = 1 - i * .05;
      function lock(side, y) {
        return '<g transform="translate(0 ' + y + ') scale(' + (side * s).toFixed(2) + ' ' + s.toFixed(2) + ')"><path class="fr-part" fill="' + fill + '" d="M-3.6 7.4 C-9.6 6 -12.4 -.6 -9.4 -5 C-6.4 -8.6 1.4 -5.6 4.2 .4 C5.6 4.4 1.6 8.4 -3.6 7.4 Z"/>' +
          '<path class="fr-mark" stroke="' + shade + '" stroke-width="1.1" d="M-6.6 -2 C-3.4 -1.6 -.6 1 .4 4"/>' + (side > 0 ? '<path class="fr-mark" stroke="' + light + '" stroke-width="1.6" d="M-8.6 .6 Q-8.4 3 -7 4.4"/>' : '') + '</g>';
      }
      return '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + (p[2] || 0) + ')">' + lock(1, 0) + lock(-1, 3.6) + '</g>';
    }).join('');
  }
  /** A ringlet hanging from (x, y): fat slanting turns, each over the one below it, narrowing to a point. @param {number} w Half its width. @param {number} h Its length. @param {number} n Turns. */
  function wigRinglet(x, y, w, h, n, fill, shade, light) {
    var step = h / n, out = '';
    function at(cx, cy, px, py) { return (cx + px).toFixed(1) + ' ' + (cy + py).toFixed(1); }
    for (var i = n - 1; i >= 0; i--) {
      var a = w * (i ? 1 - .66 * Math.pow(i / (n - 1), 2.2) : .8), s = a * .3, t = step * .74, cx = x - i * .5 + (i ? 0 : 2.4), cy = y + step * (i + .5);
      var p = at.bind(null, cx, cy);
      out += '<path class="fr-part" fill="' + fill + '" d="M' + p(-a, s - t * .8) + ' C' + p(-a - 2.4, s - t * .2) + ' ' + p(-a - 1.6, s + t * .9) + ' ' + p(-a * .5, s + t * .8) + ' C' + p(a * .1, s + t * .7) + ' ' + p(a * .8, -s + t) + ' ' + p(a, -s + t * .5) +
        ' C' + p(a + 2.2, -s) + ' ' + p(a + 1.4, -s - t) + ' ' + p(a * .5, -s - t * .9) + ' C' + p(0, -s - t * .8) + ' ' + p(-a * .7, s - t * 1.2) + ' ' + p(-a, s - t * .8) + ' Z"/>' +
        '<path class="fr-mark" stroke="' + shade + '" stroke-width="1.2" d="M' + p(-a * .1, s * .4 + t * .42) + ' Q' + p(a * .5, -s * .4 + t * .5) + ' ' + p(a * .8, -s + t * .1) + '"/>' +
        '<path class="fr-mark" stroke="' + light + '" stroke-width="2" d="M' + p(-a * .82, s - t * .1) + ' Q' + p(-a * .8, s + t * .36) + ' ' + p(-a * .46, s + t * .38) + '"/>';
    }
    return out;
  }
  /** Round puffs of hair that melt into each other, and the same on the other side. @param {number[][]} at Each puff's middle and size, bottom to top. */
  function wigPuffs(at, fill, shade, light) {
    var both = at.concat(at.map(function (p) { return [160 - p[0], p[1], p[2]]; }));
    function dots(extra, color) { return both.map(function (p) { return '<circle fill="' + color + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] + extra).toFixed(2) + '"/>'; }).join(''); }
    return '<g class="wig-cap">' + dots(.75, 'var(--pet-ink)') + dots(-.75, fill) +
      frBoth(at.slice(1).map(function (p) { var r = p[2] * .56; return '<path class="fr-mark" stroke="' + light + '" stroke-width="2.2" d="M' + (p[0] - r).toFixed(1) + ' ' + (p[1] - r * .1).toFixed(1) + ' Q' + (p[0] - r).toFixed(1) + ' ' + (p[1] - r * .9).toFixed(1) + ' ' + (p[0] - r * .1).toFixed(1) + ' ' + (p[1] - r).toFixed(1) + '"/>'; }).join('')) + '</g>';
  }
  /** A small ribbon bow at (x, y). */
  function frBow(x, y, fill) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path class="fr-thin" fill="' + fill + '" d="M0 0 c-3 -3.6 -8 -3.6 -7.4 -.6 c.4 2.2 4.4 2.2 7.4 .6 Z M0 0 c3 -3.6 8 -3.6 7.4 -.6 c-.4 2.2 -4.4 2.2 -7.4 .6 Z"/><circle class="fr-thin" fill="' + fill + '" r="1.6"/></g>';
  }
  /**
   * Noodles lying side by side: each path in `ds` is one smooth strand, `w` thick; one dark outline round them all and a soft golden line between them.
   * `from`: starts for strands that lie in a heap of noodles, drawn without the dark outline so they flow out of it.
   */
  function noodles(ds, w, from) {
    return '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="' + (w + 3).toFixed(1) + '" d="' + ds.join(' ') + '"/>' + ds.map(function (d, i) {
      if (from) d = from[i] + d.slice(1).replace(/^\S+ \S+/, '');
      return '<path class="fr-mark" stroke="#dfa94c" stroke-width="' + (w + .6).toFixed(1) + '" d="' + d + '"/><path class="fr-mark" stroke="#ffecb3" stroke-width="' + (w - .5).toFixed(1) + '" d="' + d + '"/>';
    }).join('');
  }
  /** A ribbon bow on a shoe, `s` times frBow's size, in the pet's own coordinates (splitShoes sorts parts into left and right by their first x). */
  function shoeBow(x, y, s, fill) {
    function n(v) { return (v * s).toFixed(2); }
    var wing = function (k) { return 'M' + x + ' ' + y + ' c' + n(-3 * k) + ' ' + n(-3.6) + ' ' + n(-8 * k) + ' ' + n(-3.6) + ' ' + n(-7.4 * k) + ' ' + n(-.6) + ' c' + n(.4 * k) + ' ' + n(2.2) + ' ' + n(4.4 * k) + ' ' + n(2.2) + ' ' + n(7.4 * k) + ' ' + n(.6) + ' Z'; };
    return '<path class="fr-thin" fill="' + fill + '" d="' + wing(1) + ' ' + wing(-1) + '"/><circle class="fr-thin" fill="' + fill + '" cx="' + x + '" cy="' + y + '" r="' + n(1.6) + '"/>';
  }
  /** A little five-petal flower at (x, y); `eye` is its middle. */
  function frFlower(x, y, fill, eye) {
    var out = '';
    for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * Math.PI * 2 / 5; out += '<circle cx="' + (x + Math.cos(a) * 2).toFixed(1) + '" cy="' + (y + Math.sin(a) * 2).toFixed(1) + '" r="1.7" fill="' + fill + '"/>'; }
    return out + '<circle cx="' + x + '" cy="' + y + '" r="1.1" fill="' + (eye || '#ffd34d') + '"/>';
  }
  function frStripes(x0, x1, step, w, fill, op) {
    var out = '';
    for (var x = x0; x <= x1; x += step) out += '<rect x="' + x + '" y="100" width="' + w + '" height="44" fill="' + fill + '" opacity="' + op + '"/>';
    return out;
  }
  function frBands(ys, h, fill, op) {
    return ys.map(function (y) { return '<rect x="0" y="' + y + '" width="160" height="' + h + '" fill="' + fill + '" opacity="' + op + '"/>'; }).join('');
  }
  /** Hat things drawn in the body's own coordinates (the hat layer is 1.3 times bigger, about the top of the head), so they can be cut to his outline. */
  function onHead(svg) { return '<g transform="translate(80 40) scale(.76923) translate(-80 -45)">' + svg + '</g>'; }
  /** His own outline between two heights on both sides of the head, to draw again over a band that is cut to his shape (the cut would hide half the line). */
  function headEdge(y0, y1) {
    var l = '', r = '';
    for (var i = 0; i <= 100; i++) {
      var t = i / 100, u = 1 - t, x = 80 * u * u * u + 108 * u * u * t + 39 * u * t * t + 13 * t * t * t, y = 38 * u * u * u + 114 * u * u * t + 210 * u * t * t + 102 * t * t * t;
      if (y < y0 || y > y1) continue;
      l += (l ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      r += (r ? ' L' : 'M') + (160 - x).toFixed(1) + ' ' + y.toFixed(1);
    }
    return '<path class="skin-outline" d="' + l + ' ' + r + '"/>';
  }
  /** A round five-petal flower with an outline, `r` wide from its middle. */
  function bloom(x, y, r, fill, eye) {
    var edge = '', petals = '';
    for (var i = 0; i < 5; i++) {
      var a = -Math.PI / 2 + i * Math.PI * 2 / 5, at = 'cx="' + (x + Math.cos(a) * r * .55).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * .55).toFixed(1) + '" r="' + (r * .5).toFixed(1) + '"';
      edge += '<circle class="fr-part" fill="' + fill + '" ' + at + '/>';
      petals += '<circle fill="' + fill + '" ' + at + '/>';
    }
    return edge + petals + '<circle class="fr-thin" fill="' + eye + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r * .34).toFixed(1) + '"/>';
  }

  root.Wardrobe = [
    {
      id: 'tophat', slot: 'hat', label: 'Top hat',
      lines: ['ooh, so fancy!', 'very distinguished', 'a hat for tea time?'],
      svg: '<g transform="translate(-2 0) rotate(-3 84 34)" class="hat-tophat">' +
        '<ellipse class="hat-dark" cx="84" cy="38" rx="25" ry="6"/>' +
        '<path class="hat-dark" d="M71 37 V13 Q71 8 76 8 H92 Q97 8 97 13 V37 Z"/>' +
        '<path class="hat-band" d="M71 29 H97 V35 H71 Z"/>' +
        '<path class="hat-shine" d="M76 13 V24"/>' +
        '<path class="hat-edge" d="M59 38 Q84 47 109 38"/>' +
        '<path class="hat-heart" d="M90 31.2 c-1 -1.6 -3.4 -.6 -2.4 1 l2.4 2.4 l2.4 -2.4 c1 -1.6 -1.4 -2.6 -2.4 -1z"/>' +
        '</g>'
    },
    {
      id: 'butterflyclip', slot: 'hat', label: 'Butterfly clip', icon: '88 22 50 46',
      lines: ['so sparkly!', 'flutter flutter', 'y2k cutie'],
      // a little blue butterfly clipped to the side of the head: two-tone wings with veins, white spots and a twinkle
      svg: '<g class="hat-butterfly" transform="translate(109 47) rotate(18) scale(1.4)">' +
        '<path class="bfly-wing" d="M0 0 C-4 -10 -14 -12 -14 -5 C-14 0 -7 2 0 0 Z M0 0 C4 -10 14 -12 14 -5 C14 0 7 2 0 0 Z"/>' +
        '<path class="bfly-wing bfly-low" d="M0 0 C-3 6 -10 9 -11 4 C-11 1 -6 0 0 0 Z M0 0 C3 6 10 9 11 4 C11 1 6 0 0 0 Z"/>' +
        '<path class="bfly-vein" d="M-1 -1 C-5 -3 -9 -5 -11 -6 M1 -1 C5 -3 9 -5 11 -6 M-1 1 C-4 2.5 -7 4 -9 5 M1 1 C4 2.5 7 4 9 5"/>' +
        '<path class="bfly-spot" d="M-9.4 -5.6 h.1 M9.4 -5.6 h.1 M-5.4 -2.6 h.1 M5.4 -2.6 h.1"/>' +
        '<path class="bfly-body" d="M0 -6 V5"/>' +
        '<path class="bfly-antenna" d="M0 -6 Q-2 -10 -4 -11 M0 -6 Q2 -10 4 -11"/>' +
        '<circle class="bfly-tip" cx="-4" cy="-11" r=".9"/><circle class="bfly-tip" cx="4" cy="-11" r=".9"/>' +
        '<path class="bfly-twinkle" d="M15 -12 l1 2.6 l2.6 1 l-2.6 1 l-1 2.6 l-1 -2.6 l-2.6 -1 l2.6 -1 Z"/>' +
        '</g>'
    },
    {
      id: 'redribbon', slot: 'hat', label: 'Red ribbon', icon: '44 16 72 46',
      lines: ['tied up nicely!', 'a present for me?', 'so dainty!'],
      // a symmetrical red bow, from Lauren's sketch. Each part is fill, then shading, then its outline last, so shading never covers a line
      svg: '<g class="hat-ribbon">' +
        '<path class="ribbon-shade" d="M84.6 38.4 L92 40.5 L91 45 L87.5 44 L86 40.4 Z"/><g transform="translate(160 0) scale(-1 1)"><path class="ribbon-shade" d="M84.6 38.4 L92 40.5 L91 45 L87.5 44 L86 40.4 Z"/></g>' +
        '<path class="ribbon-fill" d="M86 40.4Q87.6 45.2 87.8 49.6Q88.1 54 88.2 54.3Q88.4 54.6 89.7 54Q91 53.4 91.5 54.4Q92.1 55.5 92.4 55.5Q92.6 55.5 92.9 55.2Q93.1 54.8 93.6 52.4Q94.1 49.9 93.9 47.2L93.7 44.5"/><path class="ribbon-shade" d="M85.4 40.6 Q86.6 45 87 49.6 Q87.2 54 87.4 54.6 L90.5 53 L89.4 47 Z"/><path class="ribbon-edge" d="M84.6 38.4L86 40.4Q87.6 45.2 87.8 49.6Q88.1 54 88.2 54.3Q88.4 54.6 89.7 54Q91 53.4 91.5 54.4Q92.1 55.5 92.4 55.5Q92.6 55.5 92.9 55.2Q93.1 54.8 93.6 52.4Q94.1 49.9 93.9 47.2L93.7 44.5"/><g transform="translate(160 0) scale(-1 1)"><path class="ribbon-fill" d="M86 40.4Q87.6 45.2 87.8 49.6Q88.1 54 88.2 54.3Q88.4 54.6 89.7 54Q91 53.4 91.5 54.4Q92.1 55.5 92.4 55.5Q92.6 55.5 92.9 55.2Q93.1 54.8 93.6 52.4Q94.1 49.9 93.9 47.2L93.7 44.5"/><path class="ribbon-shade" d="M85.4 40.6 Q86.6 45 87 49.6 Q87.2 54 87.4 54.6 L90.5 53 L89.4 47 Z"/><path class="ribbon-edge" d="M84.6 38.4L86 40.4Q87.6 45.2 87.8 49.6Q88.1 54 88.2 54.3Q88.4 54.6 89.7 54Q91 53.4 91.5 54.4Q92.1 55.5 92.4 55.5Q92.6 55.5 92.9 55.2Q93.1 54.8 93.6 52.4Q94.1 49.9 93.9 47.2L93.7 44.5"/></g>' +
        '<path class="ribbon-fill" d="M85.6 33.3Q85.6 29.8 86 29Q86.4 28.2 89.1 26.5Q91.8 24.8 93 24.3Q94.2 23.8 96.1 23.4Q98 23.1 99.9 23.1Q101.9 23.1 103.1 23.5Q104.3 23.9 105.6 25.2Q107 26.4 107.7 28.2Q108.4 30 108.2 33.1Q107.9 36.3 108.2 39.5Q108.4 42.7 107.7 44.5Q107.1 46.3 106.2 47Q105.3 47.8 104.1 48Q102.9 48.1 101.7 47.9Q100.4 47.6 98.1 46.4Q95.9 45.3 91.6 42.4Q87.4 39.5 86.9 38.8Q86.4 38 86 35.7L85.6 33.3Z"/><path class="ribbon-shade" d="M85.6 38Q97.2 36.9 99.1 37.2Q101 37.5 102.1 38Q103.2 38.5 103.6 38.9Q104 39.4 104.3 40.5Q104.6 41.6 104.1 42.7Q103.7 43.7 102.6 44.2Q101.5 44.8 99.9 45L98.2 46.2L98.1 46.4 Q95.9 45.3 91.6 42.4 Q87.4 39.5 86.9 38.8 L85.6 38Z"/><path class="ribbon-shade" d="M85.4 32.9 L90.2 33.6 L90 39.4 L85.4 40 Z"/><path class="ribbon-shade" d="M85.8 33.3 Q90 30 96 30.5 Q92 33 88 37.5 Z"/><path class="ribbon-shine" d="M92 28.6 C96 26.9 101 27.3 104 29.8"/><path class="ribbon-edge" d="M85.6 33.3Q85.6 29.8 86 29Q86.4 28.2 89.1 26.5Q91.8 24.8 93 24.3Q94.2 23.8 96.1 23.4Q98 23.1 99.9 23.1Q101.9 23.1 103.1 23.5Q104.3 23.9 105.6 25.2Q107 26.4 107.7 28.2Q108.4 30 108.2 33.1Q107.9 36.3 108.2 39.5Q108.4 42.7 107.7 44.5Q107.1 46.3 106.2 47Q105.3 47.8 104.1 48Q102.9 48.1 101.7 47.9Q100.4 47.6 98.1 46.4Q95.9 45.3 91.6 42.4Q87.4 39.5 86.9 38.8Q86.4 38 86 35.7L85.6 33.3Z"/><path class="ribbon-edge" d="M85.6 38Q97.2 36.9 99.1 37.2Q101 37.5 102.1 38Q103.2 38.5 103.6 38.9Q104 39.4 104.3 40.5Q104.6 41.6 104.1 42.7Q103.7 43.7 102.6 44.2Q101.5 44.8 99.9 45L98.2 46.2"/><g transform="translate(160 0) scale(-1 1)"><path class="ribbon-fill" d="M85.6 33.3Q85.6 29.8 86 29Q86.4 28.2 89.1 26.5Q91.8 24.8 93 24.3Q94.2 23.8 96.1 23.4Q98 23.1 99.9 23.1Q101.9 23.1 103.1 23.5Q104.3 23.9 105.6 25.2Q107 26.4 107.7 28.2Q108.4 30 108.2 33.1Q107.9 36.3 108.2 39.5Q108.4 42.7 107.7 44.5Q107.1 46.3 106.2 47Q105.3 47.8 104.1 48Q102.9 48.1 101.7 47.9Q100.4 47.6 98.1 46.4Q95.9 45.3 91.6 42.4Q87.4 39.5 86.9 38.8Q86.4 38 86 35.7L85.6 33.3Z"/><path class="ribbon-shade" d="M85.6 38Q97.2 36.9 99.1 37.2Q101 37.5 102.1 38Q103.2 38.5 103.6 38.9Q104 39.4 104.3 40.5Q104.6 41.6 104.1 42.7Q103.7 43.7 102.6 44.2Q101.5 44.8 99.9 45L98.2 46.2L98.1 46.4 Q95.9 45.3 91.6 42.4 Q87.4 39.5 86.9 38.8 L85.6 38Z"/><path class="ribbon-shade" d="M85.4 32.9 L90.2 33.6 L90 39.4 L85.4 40 Z"/><path class="ribbon-shade" d="M85.8 33.3 Q90 30 96 30.5 Q92 33 88 37.5 Z"/><path class="ribbon-shine" d="M92 28.6 C96 26.9 101 27.3 104 29.8"/><path class="ribbon-edge" d="M85.6 33.3Q85.6 29.8 86 29Q86.4 28.2 89.1 26.5Q91.8 24.8 93 24.3Q94.2 23.8 96.1 23.4Q98 23.1 99.9 23.1Q101.9 23.1 103.1 23.5Q104.3 23.9 105.6 25.2Q107 26.4 107.7 28.2Q108.4 30 108.2 33.1Q107.9 36.3 108.2 39.5Q108.4 42.7 107.7 44.5Q107.1 46.3 106.2 47Q105.3 47.8 104.1 48Q102.9 48.1 101.7 47.9Q100.4 47.6 98.1 46.4Q95.9 45.3 91.6 42.4Q87.4 39.5 86.9 38.8Q86.4 38 86 35.7L85.6 33.3Z"/><path class="ribbon-edge" d="M85.6 38Q97.2 36.9 99.1 37.2Q101 37.5 102.1 38Q103.2 38.5 103.6 38.9Q104 39.4 104.3 40.5Q104.6 41.6 104.1 42.7Q103.7 43.7 102.6 44.2Q101.5 44.8 99.9 45L98.2 46.2"/></g>' +
        '<path class="ribbon-fill" d="M80.9 42.5Q80 42.5 79.6 42.4Q79.1 42.3 78.7 42.1Q78.3 42 77.9 41.7Q77.5 41.4 77.1 41.1Q76.8 40.7 76.5 40.3Q76.1 39.9 75.9 39.4Q75.6 39 75.4 38.4Q75.1 37.9 75 37.4Q74.8 36.8 74.7 36.2Q74.6 35.6 74.6 35.1Q74.6 34.5 74.6 33.9Q74.7 33.3 74.8 32.8Q74.9 32.2 75.1 31.7Q75.3 31.2 75.5 30.7Q75.7 30.2 76 29.8Q76.3 29.4 76.6 29.1Q77 28.7 77.4 28.5Q77.7 28.2 78.1 28Q78.5 27.9 79 27.8Q79.4 27.7 79.8 27.7Q80.3 27.7 80.7 27.8Q81.1 27.9 81.5 28.1Q82 28.2 82.4 28.5Q82.7 28.8 83.1 29.1Q83.5 29.5 83.8 29.9Q84.1 30.3 84.4 30.8Q84.7 31.2 84.9 31.8Q85.1 32.3 85.3 32.8Q85.4 33.4 85.5 34Q85.6 34.6 85.6 35.1Q85.7 35.7 85.6 36.3Q85.6 36.9 85.5 37.4Q85.3 38 85.2 38.5Q85 39 84.8 39.5Q84.5 40 84.2 40.4Q83.9 40.8 83.6 41.1Q83.3 41.5 82.9 41.7Q82.5 42 82.1 42.2Q81.7 42.3 81.3 42.4L80.9 42.5Z"/><path class="ribbon-shade" d="M75.2 37 Q80 44 85.4 37 Q84 41.5 80 42 Q76.4 41.5 75.2 37 Z"/><path class="ribbon-shine" d="M77.2 33 C78 31.6 79.6 31.4 80.8 32"/><path class="ribbon-edge" d="M80.9 42.5Q80 42.5 79.6 42.4Q79.1 42.3 78.7 42.1Q78.3 42 77.9 41.7Q77.5 41.4 77.1 41.1Q76.8 40.7 76.5 40.3Q76.1 39.9 75.9 39.4Q75.6 39 75.4 38.4Q75.1 37.9 75 37.4Q74.8 36.8 74.7 36.2Q74.6 35.6 74.6 35.1Q74.6 34.5 74.6 33.9Q74.7 33.3 74.8 32.8Q74.9 32.2 75.1 31.7Q75.3 31.2 75.5 30.7Q75.7 30.2 76 29.8Q76.3 29.4 76.6 29.1Q77 28.7 77.4 28.5Q77.7 28.2 78.1 28Q78.5 27.9 79 27.8Q79.4 27.7 79.8 27.7Q80.3 27.7 80.7 27.8Q81.1 27.9 81.5 28.1Q82 28.2 82.4 28.5Q82.7 28.8 83.1 29.1Q83.5 29.5 83.8 29.9Q84.1 30.3 84.4 30.8Q84.7 31.2 84.9 31.8Q85.1 32.3 85.3 32.8Q85.4 33.4 85.5 34Q85.6 34.6 85.6 35.1Q85.7 35.7 85.6 36.3Q85.6 36.9 85.5 37.4Q85.3 38 85.2 38.5Q85 39 84.8 39.5Q84.5 40 84.2 40.4Q83.9 40.8 83.6 41.1Q83.3 41.5 82.9 41.7Q82.5 42 82.1 42.2Q81.7 42.3 81.3 42.4L80.9 42.5Z"/>' +
        '</g>'
    },
    {
      id: 'goggles', slot: 'hat', label: 'Goggles', icon: '24 40 112 40',
      lines: ['ready for takeoff!', 'wheee, goggles!', 'safety first!'],
      // traced from Lauren's sketch: fill, then shading, then outline last, so shading never covers a line
      svg: "<g class=\"hat-goggles\"><path class=\"gog-strap\" d=\"M116.1 56.5Q121.4 56.3 125 55.4L128.6 54.5L128.6 54.5Q130.4 56 131.5 57.7L132.5 59.4L132.7 59.6Q129.3 61.4 127.4 61.9Q125.6 62.5 120.7 63.2L115.8 64Z\"/><path class=\"gog-strap-shade\" d=\"M115.8 64 L120.7 63.2 Q125.6 62.5 127.4 61.9 Q129.3 61.4 132.7 59.6 L132.3 58 Q129 59.4 127.2 59.9 Q125.4 60.4 120.6 61 L115.8 61.8Z\"/><path class=\"gog-edge\" d=\"M116.1 56.5Q121.4 56.3 125 55.4L128.6 54.5\"/><path class=\"gog-edge\" d=\"M128.6 54.5Q130.4 56 131.5 57.7L132.5 59.4\"/><path class=\"gog-edge\" d=\"M132.7 59.6Q129.3 61.4 127.4 61.9Q125.6 62.5 120.7 63.2L115.8 64\"/><path class=\"gog-strap\" d=\"M43.9 56.5Q38.6 56.3 35 55.4L31.4 54.5L31.4 54.5Q29.6 56 28.5 57.7L27.5 59.4L27.3 59.6Q30.7 61.4 32.6 61.9Q34.4 62.5 39.3 63.2L44.2 64Z\"/><path class=\"gog-strap-shade\" d=\"M44.2 64 L39.3 63.2 Q34.4 62.5 32.6 61.9 Q30.7 61.4 27.3 59.6 L27.7 58 Q31 59.4 32.8 59.9 Q34.6 60.4 39.4 61 L44.2 61.8Z\"/><path class=\"gog-edge\" d=\"M43.9 56.5Q38.6 56.3 35 55.4L31.4 54.5\"/><path class=\"gog-edge\" d=\"M31.4 54.5Q29.6 56 28.5 57.7L27.5 59.4\"/><path class=\"gog-edge\" d=\"M27.3 59.6Q30.7 61.4 32.6 61.9Q34.4 62.5 39.3 63.2L44.2 64\"/><path class=\"gog-frame\" d=\"M73.4 62.9 L75.2 55.8 Q80 54 84.8 55.8 L86.6 62.9 Q80 60.4 73.4 62.9Z\"/><path class=\"gog-frame-dark\" d=\"M73.4 62.9 Q80 60.4 86.6 62.9 L86.2 61.3 Q80 59 73.8 61.3Z\"/><path class=\"gog-edge\" d=\"M73.4 62.9Q75.8 62 77.8 61.8L79.8 61.7\"/><path class=\"gog-edge\" d=\"M86.6 62.9Q84.2 62 82.2 61.8L80.2 61.7\"/><path class=\"gog-edge\" d=\"M75.2 55.8Q77.6 55 79.5 54.9L81.3 54.8\"/><path class=\"gog-edge\" d=\"M84.8 55.8Q82.4 55 80.5 54.9L78.7 54.8\"/><clipPath id=\"gogRimL\"><path d=\"M44.2 62.9Q44.9 64.6 45.4 65.4Q45.9 66.2 46.6 66.9Q47.2 67.6 48.1 68.2Q48.9 68.8 49.8 69.3Q50.8 69.8 51.9 70.1Q52.9 70.5 54.1 70.7Q55.2 70.9 56.4 70.9Q57.6 70.9 58.8 70.8Q60 70.7 61.2 70.5Q62.4 70.2 63.6 69.9Q64.7 69.5 65.8 68.9Q66.9 68.4 67.9 67.8Q68.9 67.1 69.8 66.4Q70.7 65.7 71.4 64.8Q72.2 64 72.8 63.1Q73.4 62.2 73.8 61.3Q74.2 60.4 74.4 59.4Q74.6 58.4 74.7 57.5Q74.7 56.6 74.6 55.6Q74.4 54.7 74.1 53.8Q73.8 53 73.2 52.2Q72.7 51.4 72.1 50.7Q71.4 50 70.5 49.4Q69.7 48.8 68.8 48.3Q67.8 47.8 66.8 47.5Q65.7 47.1 64.6 46.9Q63.4 46.7 62.2 46.7Q61 46.6 59.8 46.7Q58.6 46.8 57.4 47.1Q56.2 47.3 55 47.7Q53.9 48.1 52.8 48.6Q51.7 49.2 50.7 49.8Q49.7 50.4 48.8 51.2Q47.9 51.9 47.2 52.8Q46.4 53.6 45.8 54.5Q45.3 55.4 44.8 56.3Q44.4 57.2 44.2 58.2Q44 59.1 43.9 60.1Q43.9 61 44 62L44.2 62.9Z\"/></clipPath><clipPath id=\"gogLensL\"><path d=\"M69.1 54.1Q69.4 55.3 69.4 55.9Q69.4 56.5 69.3 57.1Q69.2 57.7 69 58.4Q68.7 59 68.4 59.6Q68 60.2 67.5 60.8Q67 61.4 66.5 62Q65.9 62.5 65.2 63Q64.6 63.5 63.8 63.9Q63.1 64.4 62.3 64.7Q61.5 65.1 60.7 65.4Q59.9 65.6 59 65.8Q58.2 66 57.4 66.1Q56.5 66.1 55.7 66.1Q54.9 66.1 54.2 66Q53.4 65.9 52.7 65.7Q52 65.5 51.4 65.2Q50.8 64.9 50.3 64.5Q49.8 64.1 49.4 63.6Q49 63.2 48.8 62.7Q48.5 62.2 48.3 61.6Q48.2 61 48.2 60.4Q48.2 59.8 48.3 59.2Q48.4 58.6 48.6 57.9Q48.9 57.3 49.2 56.7Q49.6 56.1 50.1 55.5Q50.6 54.9 51.1 54.3Q51.7 53.8 52.4 53.3Q53.1 52.8 53.8 52.4Q54.5 51.9 55.3 51.6Q56.1 51.2 56.9 50.9Q57.8 50.7 58.6 50.5Q59.4 50.3 60.3 50.2Q61.1 50.2 61.9 50.2Q62.7 50.2 63.4 50.3Q64.2 50.4 64.9 50.6Q65.6 50.8 66.2 51.1Q66.8 51.4 67.3 51.8Q67.8 52.2 68.2 52.7Q68.6 53.1 68.8 53.6L69.1 54.1Z\"/></clipPath><path class=\"gog-frame-dark\" d=\"M44.2 62.9Q44.9 64.6 45.4 65.4Q45.9 66.2 46.6 66.9Q47.2 67.6 48.1 68.2Q48.9 68.8 49.8 69.3Q50.8 69.8 51.9 70.1Q52.9 70.5 54.1 70.7Q55.2 70.9 56.4 70.9Q57.6 70.9 58.8 70.8Q60 70.7 61.2 70.5Q62.4 70.2 63.6 69.9Q64.7 69.5 65.8 68.9Q66.9 68.4 67.9 67.8Q68.9 67.1 69.8 66.4Q70.7 65.7 71.4 64.8Q72.2 64 72.8 63.1Q73.4 62.2 73.8 61.3Q74.2 60.4 74.4 59.4Q74.6 58.4 74.7 57.5Q74.7 56.6 74.6 55.6Q74.4 54.7 74.1 53.8Q73.8 53 73.2 52.2Q72.7 51.4 72.1 50.7Q71.4 50 70.5 49.4Q69.7 48.8 68.8 48.3Q67.8 47.8 66.8 47.5Q65.7 47.1 64.6 46.9Q63.4 46.7 62.2 46.7Q61 46.6 59.8 46.7Q58.6 46.8 57.4 47.1Q56.2 47.3 55 47.7Q53.9 48.1 52.8 48.6Q51.7 49.2 50.7 49.8Q49.7 50.4 48.8 51.2Q47.9 51.9 47.2 52.8Q46.4 53.6 45.8 54.5Q45.3 55.4 44.8 56.3Q44.4 57.2 44.2 58.2Q44 59.1 43.9 60.1Q43.9 61 44 62L44.2 62.9Z\"/><g clip-path=\"url(#gogRimL)\"><path class=\"gog-frame\" d=\"M44.2 62.9Q44.9 64.6 45.4 65.4Q45.9 66.2 46.6 66.9Q47.2 67.6 48.1 68.2Q48.9 68.8 49.8 69.3Q50.8 69.8 51.9 70.1Q52.9 70.5 54.1 70.7Q55.2 70.9 56.4 70.9Q57.6 70.9 58.8 70.8Q60 70.7 61.2 70.5Q62.4 70.2 63.6 69.9Q64.7 69.5 65.8 68.9Q66.9 68.4 67.9 67.8Q68.9 67.1 69.8 66.4Q70.7 65.7 71.4 64.8Q72.2 64 72.8 63.1Q73.4 62.2 73.8 61.3Q74.2 60.4 74.4 59.4Q74.6 58.4 74.7 57.5Q74.7 56.6 74.6 55.6Q74.4 54.7 74.1 53.8Q73.8 53 73.2 52.2Q72.7 51.4 72.1 50.7Q71.4 50 70.5 49.4Q69.7 48.8 68.8 48.3Q67.8 47.8 66.8 47.5Q65.7 47.1 64.6 46.9Q63.4 46.7 62.2 46.7Q61 46.6 59.8 46.7Q58.6 46.8 57.4 47.1Q56.2 47.3 55 47.7Q53.9 48.1 52.8 48.6Q51.7 49.2 50.7 49.8Q49.7 50.4 48.8 51.2Q47.9 51.9 47.2 52.8Q46.4 53.6 45.8 54.5Q45.3 55.4 44.8 56.3Q44.4 57.2 44.2 58.2Q44 59.1 43.9 60.1Q43.9 61 44 62L44.2 62.9Z\" transform=\"translate(-1.5 -1.5)\"/><path class=\"gog-frame-light\" fill-rule=\"evenodd\" d=\"M44.2 62.9Q44.9 64.6 45.4 65.4Q45.9 66.2 46.6 66.9Q47.2 67.6 48.1 68.2Q48.9 68.8 49.8 69.3Q50.8 69.8 51.9 70.1Q52.9 70.5 54.1 70.7Q55.2 70.9 56.4 70.9Q57.6 70.9 58.8 70.8Q60 70.7 61.2 70.5Q62.4 70.2 63.6 69.9Q64.7 69.5 65.8 68.9Q66.9 68.4 67.9 67.8Q68.9 67.1 69.8 66.4Q70.7 65.7 71.4 64.8Q72.2 64 72.8 63.1Q73.4 62.2 73.8 61.3Q74.2 60.4 74.4 59.4Q74.6 58.4 74.7 57.5Q74.7 56.6 74.6 55.6Q74.4 54.7 74.1 53.8Q73.8 53 73.2 52.2Q72.7 51.4 72.1 50.7Q71.4 50 70.5 49.4Q69.7 48.8 68.8 48.3Q67.8 47.8 66.8 47.5Q65.7 47.1 64.6 46.9Q63.4 46.7 62.2 46.7Q61 46.6 59.8 46.7Q58.6 46.8 57.4 47.1Q56.2 47.3 55 47.7Q53.9 48.1 52.8 48.6Q51.7 49.2 50.7 49.8Q49.7 50.4 48.8 51.2Q47.9 51.9 47.2 52.8Q46.4 53.6 45.8 54.5Q45.3 55.4 44.8 56.3Q44.4 57.2 44.2 58.2Q44 59.1 43.9 60.1Q43.9 61 44 62L44.2 62.9Z M45.6 64.3Q46.3 66.0 46.8 66.8Q47.3 67.6 48.0 68.3Q48.6 69.0 49.5 69.6Q50.3 70.2 51.2 70.7Q52.2 71.2 53.3 71.5Q54.3 71.9 55.5 72.1Q56.6 72.3 57.8 72.3Q59.0 72.3 60.2 72.2Q61.4 72.1 62.6 71.9Q63.8 71.6 65.0 71.3Q66.1 70.9 67.2 70.3Q68.3 69.8 69.3 69.2Q70.3 68.5 71.2 67.8Q72.1 67.1 72.8 66.2Q73.6 65.4 74.2 64.5Q74.8 63.6 75.2 62.7Q75.6 61.8 75.8 60.8Q76.0 59.8 76.1 58.9Q76.1 58.0 76.0 57.0Q75.8 56.1 75.5 55.2Q75.2 54.4 74.6 53.6Q74.1 52.8 73.5 52.1Q72.8 51.4 71.9 50.8Q71.1 50.2 70.2 49.7Q69.2 49.2 68.2 48.9Q67.1 48.5 66.0 48.3Q64.8 48.1 63.6 48.1Q62.4 48.0 61.2 48.1Q60.0 48.2 58.8 48.5Q57.6 48.7 56.4 49.1Q55.3 49.5 54.2 50.0Q53.1 50.6 52.1 51.2Q51.1 51.8 50.2 52.6Q49.3 53.3 48.6 54.2Q47.8 55.0 47.2 55.9Q46.7 56.8 46.2 57.7Q45.8 58.6 45.6 59.6Q45.4 60.5 45.3 61.5Q45.3 62.4 45.4 63.4L45.6 64.3Z\"/></g><g clip-path=\"url(#gogLensL)\"><path class=\"gog-glass-dark\" d=\"M69.1 54.1Q69.4 55.3 69.4 55.9Q69.4 56.5 69.3 57.1Q69.2 57.7 69 58.4Q68.7 59 68.4 59.6Q68 60.2 67.5 60.8Q67 61.4 66.5 62Q65.9 62.5 65.2 63Q64.6 63.5 63.8 63.9Q63.1 64.4 62.3 64.7Q61.5 65.1 60.7 65.4Q59.9 65.6 59 65.8Q58.2 66 57.4 66.1Q56.5 66.1 55.7 66.1Q54.9 66.1 54.2 66Q53.4 65.9 52.7 65.7Q52 65.5 51.4 65.2Q50.8 64.9 50.3 64.5Q49.8 64.1 49.4 63.6Q49 63.2 48.8 62.7Q48.5 62.2 48.3 61.6Q48.2 61 48.2 60.4Q48.2 59.8 48.3 59.2Q48.4 58.6 48.6 57.9Q48.9 57.3 49.2 56.7Q49.6 56.1 50.1 55.5Q50.6 54.9 51.1 54.3Q51.7 53.8 52.4 53.3Q53.1 52.8 53.8 52.4Q54.5 51.9 55.3 51.6Q56.1 51.2 56.9 50.9Q57.8 50.7 58.6 50.5Q59.4 50.3 60.3 50.2Q61.1 50.2 61.9 50.2Q62.7 50.2 63.4 50.3Q64.2 50.4 64.9 50.6Q65.6 50.8 66.2 51.1Q66.8 51.4 67.3 51.8Q67.8 52.2 68.2 52.7Q68.6 53.1 68.8 53.6L69.1 54.1Z\"/><path class=\"gog-glass\" d=\"M69.1 54.1Q69.4 55.3 69.4 55.9Q69.4 56.5 69.3 57.1Q69.2 57.7 69 58.4Q68.7 59 68.4 59.6Q68 60.2 67.5 60.8Q67 61.4 66.5 62Q65.9 62.5 65.2 63Q64.6 63.5 63.8 63.9Q63.1 64.4 62.3 64.7Q61.5 65.1 60.7 65.4Q59.9 65.6 59 65.8Q58.2 66 57.4 66.1Q56.5 66.1 55.7 66.1Q54.9 66.1 54.2 66Q53.4 65.9 52.7 65.7Q52 65.5 51.4 65.2Q50.8 64.9 50.3 64.5Q49.8 64.1 49.4 63.6Q49 63.2 48.8 62.7Q48.5 62.2 48.3 61.6Q48.2 61 48.2 60.4Q48.2 59.8 48.3 59.2Q48.4 58.6 48.6 57.9Q48.9 57.3 49.2 56.7Q49.6 56.1 50.1 55.5Q50.6 54.9 51.1 54.3Q51.7 53.8 52.4 53.3Q53.1 52.8 53.8 52.4Q54.5 51.9 55.3 51.6Q56.1 51.2 56.9 50.9Q57.8 50.7 58.6 50.5Q59.4 50.3 60.3 50.2Q61.1 50.2 61.9 50.2Q62.7 50.2 63.4 50.3Q64.2 50.4 64.9 50.6Q65.6 50.8 66.2 51.1Q66.8 51.4 67.3 51.8Q67.8 52.2 68.2 52.7Q68.6 53.1 68.8 53.6L69.1 54.1Z\" transform=\"translate(-2.2 -2.6)\"/></g><path class=\"gog-edge\" d=\"M44.2 62.9Q44.9 64.6 45.4 65.4Q45.9 66.2 46.6 66.9Q47.2 67.6 48.1 68.2Q48.9 68.8 49.8 69.3Q50.8 69.8 51.9 70.1Q52.9 70.5 54.1 70.7Q55.2 70.9 56.4 70.9Q57.6 70.9 58.8 70.8Q60 70.7 61.2 70.5Q62.4 70.2 63.6 69.9Q64.7 69.5 65.8 68.9Q66.9 68.4 67.9 67.8Q68.9 67.1 69.8 66.4Q70.7 65.7 71.4 64.8Q72.2 64 72.8 63.1Q73.4 62.2 73.8 61.3Q74.2 60.4 74.4 59.4Q74.6 58.4 74.7 57.5Q74.7 56.6 74.6 55.6Q74.4 54.7 74.1 53.8Q73.8 53 73.2 52.2Q72.7 51.4 72.1 50.7Q71.4 50 70.5 49.4Q69.7 48.8 68.8 48.3Q67.8 47.8 66.8 47.5Q65.7 47.1 64.6 46.9Q63.4 46.7 62.2 46.7Q61 46.6 59.8 46.7Q58.6 46.8 57.4 47.1Q56.2 47.3 55 47.7Q53.9 48.1 52.8 48.6Q51.7 49.2 50.7 49.8Q49.7 50.4 48.8 51.2Q47.9 51.9 47.2 52.8Q46.4 53.6 45.8 54.5Q45.3 55.4 44.8 56.3Q44.4 57.2 44.2 58.2Q44 59.1 43.9 60.1Q43.9 61 44 62L44.2 62.9Z\"/><path class=\"gog-edge\" d=\"M69.1 54.1Q69.4 55.3 69.4 55.9Q69.4 56.5 69.3 57.1Q69.2 57.7 69 58.4Q68.7 59 68.4 59.6Q68 60.2 67.5 60.8Q67 61.4 66.5 62Q65.9 62.5 65.2 63Q64.6 63.5 63.8 63.9Q63.1 64.4 62.3 64.7Q61.5 65.1 60.7 65.4Q59.9 65.6 59 65.8Q58.2 66 57.4 66.1Q56.5 66.1 55.7 66.1Q54.9 66.1 54.2 66Q53.4 65.9 52.7 65.7Q52 65.5 51.4 65.2Q50.8 64.9 50.3 64.5Q49.8 64.1 49.4 63.6Q49 63.2 48.8 62.7Q48.5 62.2 48.3 61.6Q48.2 61 48.2 60.4Q48.2 59.8 48.3 59.2Q48.4 58.6 48.6 57.9Q48.9 57.3 49.2 56.7Q49.6 56.1 50.1 55.5Q50.6 54.9 51.1 54.3Q51.7 53.8 52.4 53.3Q53.1 52.8 53.8 52.4Q54.5 51.9 55.3 51.6Q56.1 51.2 56.9 50.9Q57.8 50.7 58.6 50.5Q59.4 50.3 60.3 50.2Q61.1 50.2 61.9 50.2Q62.7 50.2 63.4 50.3Q64.2 50.4 64.9 50.6Q65.6 50.8 66.2 51.1Q66.8 51.4 67.3 51.8Q67.8 52.2 68.2 52.7Q68.6 53.1 68.8 53.6L69.1 54.1Z\"/><path class=\"gog-shine\" d=\"M65.1 54L60 59.9\"/><path class=\"gog-shine\" d=\"M60.8 53.8L55.5 58.6\"/><clipPath id=\"gogRimR\"><path d=\"M115.8 62.9Q115.1 64.6 114.6 65.4Q114.1 66.2 113.4 66.9Q112.8 67.6 111.9 68.2Q111.1 68.8 110.2 69.3Q109.2 69.8 108.1 70.1Q107.1 70.5 105.9 70.7Q104.8 70.9 103.6 70.9Q102.4 70.9 101.2 70.8Q100 70.7 98.8 70.5Q97.6 70.2 96.4 69.9Q95.3 69.5 94.2 68.9Q93.1 68.4 92.1 67.8Q91.1 67.1 90.2 66.4Q89.3 65.7 88.6 64.8Q87.8 64 87.2 63.1Q86.6 62.2 86.2 61.3Q85.8 60.4 85.6 59.4Q85.4 58.4 85.3 57.5Q85.3 56.6 85.4 55.6Q85.6 54.7 85.9 53.8Q86.2 53 86.8 52.2Q87.3 51.4 87.9 50.7Q88.6 50 89.5 49.4Q90.3 48.8 91.2 48.3Q92.2 47.8 93.2 47.5Q94.3 47.1 95.4 46.9Q96.6 46.7 97.8 46.7Q99 46.6 100.2 46.7Q101.4 46.8 102.6 47.1Q103.8 47.3 105 47.7Q106.1 48.1 107.2 48.6Q108.3 49.2 109.3 49.8Q110.3 50.4 111.2 51.2Q112.1 51.9 112.8 52.8Q113.6 53.6 114.2 54.5Q114.7 55.4 115.2 56.3Q115.6 57.2 115.8 58.2Q116 59.1 116.1 60.1Q116.1 61 116 62L115.8 62.9Z\"/></clipPath><clipPath id=\"gogLensR\"><path d=\"M90.9 54.1Q90.6 55.3 90.6 55.9Q90.6 56.5 90.7 57.1Q90.8 57.7 91 58.4Q91.3 59 91.6 59.6Q92 60.2 92.5 60.8Q93 61.4 93.5 62Q94.1 62.5 94.8 63Q95.4 63.5 96.2 63.9Q96.9 64.4 97.7 64.7Q98.5 65.1 99.3 65.4Q100.1 65.6 101 65.8Q101.8 66 102.6 66.1Q103.5 66.1 104.3 66.1Q105.1 66.1 105.8 66Q106.6 65.9 107.3 65.7Q108 65.5 108.6 65.2Q109.2 64.9 109.7 64.5Q110.2 64.1 110.6 63.6Q111 63.2 111.2 62.7Q111.5 62.2 111.7 61.6Q111.8 61 111.8 60.4Q111.8 59.8 111.7 59.2Q111.6 58.6 111.4 57.9Q111.1 57.3 110.8 56.7Q110.4 56.1 109.9 55.5Q109.4 54.9 108.9 54.3Q108.3 53.8 107.6 53.3Q106.9 52.8 106.2 52.4Q105.5 51.9 104.7 51.6Q103.9 51.2 103.1 50.9Q102.2 50.7 101.4 50.5Q100.6 50.3 99.7 50.2Q98.9 50.2 98.1 50.2Q97.3 50.2 96.6 50.3Q95.8 50.4 95.1 50.6Q94.4 50.8 93.8 51.1Q93.2 51.4 92.7 51.8Q92.2 52.2 91.8 52.7Q91.4 53.1 91.2 53.6L90.9 54.1Z\"/></clipPath><path class=\"gog-frame-dark\" d=\"M115.8 62.9Q115.1 64.6 114.6 65.4Q114.1 66.2 113.4 66.9Q112.8 67.6 111.9 68.2Q111.1 68.8 110.2 69.3Q109.2 69.8 108.1 70.1Q107.1 70.5 105.9 70.7Q104.8 70.9 103.6 70.9Q102.4 70.9 101.2 70.8Q100 70.7 98.8 70.5Q97.6 70.2 96.4 69.9Q95.3 69.5 94.2 68.9Q93.1 68.4 92.1 67.8Q91.1 67.1 90.2 66.4Q89.3 65.7 88.6 64.8Q87.8 64 87.2 63.1Q86.6 62.2 86.2 61.3Q85.8 60.4 85.6 59.4Q85.4 58.4 85.3 57.5Q85.3 56.6 85.4 55.6Q85.6 54.7 85.9 53.8Q86.2 53 86.8 52.2Q87.3 51.4 87.9 50.7Q88.6 50 89.5 49.4Q90.3 48.8 91.2 48.3Q92.2 47.8 93.2 47.5Q94.3 47.1 95.4 46.9Q96.6 46.7 97.8 46.7Q99 46.6 100.2 46.7Q101.4 46.8 102.6 47.1Q103.8 47.3 105 47.7Q106.1 48.1 107.2 48.6Q108.3 49.2 109.3 49.8Q110.3 50.4 111.2 51.2Q112.1 51.9 112.8 52.8Q113.6 53.6 114.2 54.5Q114.7 55.4 115.2 56.3Q115.6 57.2 115.8 58.2Q116 59.1 116.1 60.1Q116.1 61 116 62L115.8 62.9Z\"/><g clip-path=\"url(#gogRimR)\"><path class=\"gog-frame\" d=\"M115.8 62.9Q115.1 64.6 114.6 65.4Q114.1 66.2 113.4 66.9Q112.8 67.6 111.9 68.2Q111.1 68.8 110.2 69.3Q109.2 69.8 108.1 70.1Q107.1 70.5 105.9 70.7Q104.8 70.9 103.6 70.9Q102.4 70.9 101.2 70.8Q100 70.7 98.8 70.5Q97.6 70.2 96.4 69.9Q95.3 69.5 94.2 68.9Q93.1 68.4 92.1 67.8Q91.1 67.1 90.2 66.4Q89.3 65.7 88.6 64.8Q87.8 64 87.2 63.1Q86.6 62.2 86.2 61.3Q85.8 60.4 85.6 59.4Q85.4 58.4 85.3 57.5Q85.3 56.6 85.4 55.6Q85.6 54.7 85.9 53.8Q86.2 53 86.8 52.2Q87.3 51.4 87.9 50.7Q88.6 50 89.5 49.4Q90.3 48.8 91.2 48.3Q92.2 47.8 93.2 47.5Q94.3 47.1 95.4 46.9Q96.6 46.7 97.8 46.7Q99 46.6 100.2 46.7Q101.4 46.8 102.6 47.1Q103.8 47.3 105 47.7Q106.1 48.1 107.2 48.6Q108.3 49.2 109.3 49.8Q110.3 50.4 111.2 51.2Q112.1 51.9 112.8 52.8Q113.6 53.6 114.2 54.5Q114.7 55.4 115.2 56.3Q115.6 57.2 115.8 58.2Q116 59.1 116.1 60.1Q116.1 61 116 62L115.8 62.9Z\" transform=\"translate(-1.5 -1.5)\"/><path class=\"gog-frame-light\" fill-rule=\"evenodd\" d=\"M115.8 62.9Q115.1 64.6 114.6 65.4Q114.1 66.2 113.4 66.9Q112.8 67.6 111.9 68.2Q111.1 68.8 110.2 69.3Q109.2 69.8 108.1 70.1Q107.1 70.5 105.9 70.7Q104.8 70.9 103.6 70.9Q102.4 70.9 101.2 70.8Q100 70.7 98.8 70.5Q97.6 70.2 96.4 69.9Q95.3 69.5 94.2 68.9Q93.1 68.4 92.1 67.8Q91.1 67.1 90.2 66.4Q89.3 65.7 88.6 64.8Q87.8 64 87.2 63.1Q86.6 62.2 86.2 61.3Q85.8 60.4 85.6 59.4Q85.4 58.4 85.3 57.5Q85.3 56.6 85.4 55.6Q85.6 54.7 85.9 53.8Q86.2 53 86.8 52.2Q87.3 51.4 87.9 50.7Q88.6 50 89.5 49.4Q90.3 48.8 91.2 48.3Q92.2 47.8 93.2 47.5Q94.3 47.1 95.4 46.9Q96.6 46.7 97.8 46.7Q99 46.6 100.2 46.7Q101.4 46.8 102.6 47.1Q103.8 47.3 105 47.7Q106.1 48.1 107.2 48.6Q108.3 49.2 109.3 49.8Q110.3 50.4 111.2 51.2Q112.1 51.9 112.8 52.8Q113.6 53.6 114.2 54.5Q114.7 55.4 115.2 56.3Q115.6 57.2 115.8 58.2Q116 59.1 116.1 60.1Q116.1 61 116 62L115.8 62.9Z M117.2 64.3Q116.5 66.0 116.0 66.8Q115.5 67.6 114.8 68.3Q114.2 69.0 113.3 69.6Q112.5 70.2 111.6 70.7Q110.6 71.2 109.5 71.5Q108.5 71.9 107.3 72.1Q106.2 72.3 105.0 72.3Q103.8 72.3 102.6 72.2Q101.4 72.1 100.2 71.9Q99.0 71.6 97.8 71.3Q96.7 70.9 95.6 70.3Q94.5 69.8 93.5 69.2Q92.5 68.5 91.6 67.8Q90.7 67.1 90.0 66.2Q89.2 65.4 88.6 64.5Q88.0 63.6 87.6 62.7Q87.2 61.8 87.0 60.8Q86.8 59.8 86.7 58.9Q86.7 58.0 86.8 57.0Q87.0 56.1 87.3 55.2Q87.6 54.4 88.2 53.6Q88.7 52.8 89.3 52.1Q90.0 51.4 90.9 50.8Q91.7 50.2 92.6 49.7Q93.6 49.2 94.6 48.9Q95.7 48.5 96.8 48.3Q98.0 48.1 99.2 48.1Q100.4 48.0 101.6 48.1Q102.8 48.2 104.0 48.5Q105.2 48.7 106.4 49.1Q107.5 49.5 108.6 50.0Q109.7 50.6 110.7 51.2Q111.7 51.8 112.6 52.6Q113.5 53.3 114.2 54.2Q115.0 55.0 115.6 55.9Q116.1 56.8 116.6 57.7Q117.0 58.6 117.2 59.6Q117.4 60.5 117.5 61.5Q117.5 62.4 117.4 63.4L117.2 64.3Z\"/></g><g clip-path=\"url(#gogLensR)\"><path class=\"gog-glass-dark\" d=\"M90.9 54.1Q90.6 55.3 90.6 55.9Q90.6 56.5 90.7 57.1Q90.8 57.7 91 58.4Q91.3 59 91.6 59.6Q92 60.2 92.5 60.8Q93 61.4 93.5 62Q94.1 62.5 94.8 63Q95.4 63.5 96.2 63.9Q96.9 64.4 97.7 64.7Q98.5 65.1 99.3 65.4Q100.1 65.6 101 65.8Q101.8 66 102.6 66.1Q103.5 66.1 104.3 66.1Q105.1 66.1 105.8 66Q106.6 65.9 107.3 65.7Q108 65.5 108.6 65.2Q109.2 64.9 109.7 64.5Q110.2 64.1 110.6 63.6Q111 63.2 111.2 62.7Q111.5 62.2 111.7 61.6Q111.8 61 111.8 60.4Q111.8 59.8 111.7 59.2Q111.6 58.6 111.4 57.9Q111.1 57.3 110.8 56.7Q110.4 56.1 109.9 55.5Q109.4 54.9 108.9 54.3Q108.3 53.8 107.6 53.3Q106.9 52.8 106.2 52.4Q105.5 51.9 104.7 51.6Q103.9 51.2 103.1 50.9Q102.2 50.7 101.4 50.5Q100.6 50.3 99.7 50.2Q98.9 50.2 98.1 50.2Q97.3 50.2 96.6 50.3Q95.8 50.4 95.1 50.6Q94.4 50.8 93.8 51.1Q93.2 51.4 92.7 51.8Q92.2 52.2 91.8 52.7Q91.4 53.1 91.2 53.6L90.9 54.1Z\"/><path class=\"gog-glass\" d=\"M90.9 54.1Q90.6 55.3 90.6 55.9Q90.6 56.5 90.7 57.1Q90.8 57.7 91 58.4Q91.3 59 91.6 59.6Q92 60.2 92.5 60.8Q93 61.4 93.5 62Q94.1 62.5 94.8 63Q95.4 63.5 96.2 63.9Q96.9 64.4 97.7 64.7Q98.5 65.1 99.3 65.4Q100.1 65.6 101 65.8Q101.8 66 102.6 66.1Q103.5 66.1 104.3 66.1Q105.1 66.1 105.8 66Q106.6 65.9 107.3 65.7Q108 65.5 108.6 65.2Q109.2 64.9 109.7 64.5Q110.2 64.1 110.6 63.6Q111 63.2 111.2 62.7Q111.5 62.2 111.7 61.6Q111.8 61 111.8 60.4Q111.8 59.8 111.7 59.2Q111.6 58.6 111.4 57.9Q111.1 57.3 110.8 56.7Q110.4 56.1 109.9 55.5Q109.4 54.9 108.9 54.3Q108.3 53.8 107.6 53.3Q106.9 52.8 106.2 52.4Q105.5 51.9 104.7 51.6Q103.9 51.2 103.1 50.9Q102.2 50.7 101.4 50.5Q100.6 50.3 99.7 50.2Q98.9 50.2 98.1 50.2Q97.3 50.2 96.6 50.3Q95.8 50.4 95.1 50.6Q94.4 50.8 93.8 51.1Q93.2 51.4 92.7 51.8Q92.2 52.2 91.8 52.7Q91.4 53.1 91.2 53.6L90.9 54.1Z\" transform=\"translate(-2.2 -2.6)\"/></g><path class=\"gog-edge\" d=\"M115.8 62.9Q115.1 64.6 114.6 65.4Q114.1 66.2 113.4 66.9Q112.8 67.6 111.9 68.2Q111.1 68.8 110.2 69.3Q109.2 69.8 108.1 70.1Q107.1 70.5 105.9 70.7Q104.8 70.9 103.6 70.9Q102.4 70.9 101.2 70.8Q100 70.7 98.8 70.5Q97.6 70.2 96.4 69.9Q95.3 69.5 94.2 68.9Q93.1 68.4 92.1 67.8Q91.1 67.1 90.2 66.4Q89.3 65.7 88.6 64.8Q87.8 64 87.2 63.1Q86.6 62.2 86.2 61.3Q85.8 60.4 85.6 59.4Q85.4 58.4 85.3 57.5Q85.3 56.6 85.4 55.6Q85.6 54.7 85.9 53.8Q86.2 53 86.8 52.2Q87.3 51.4 87.9 50.7Q88.6 50 89.5 49.4Q90.3 48.8 91.2 48.3Q92.2 47.8 93.2 47.5Q94.3 47.1 95.4 46.9Q96.6 46.7 97.8 46.7Q99 46.6 100.2 46.7Q101.4 46.8 102.6 47.1Q103.8 47.3 105 47.7Q106.1 48.1 107.2 48.6Q108.3 49.2 109.3 49.8Q110.3 50.4 111.2 51.2Q112.1 51.9 112.8 52.8Q113.6 53.6 114.2 54.5Q114.7 55.4 115.2 56.3Q115.6 57.2 115.8 58.2Q116 59.1 116.1 60.1Q116.1 61 116 62L115.8 62.9Z\"/><path class=\"gog-edge\" d=\"M90.9 54.1Q90.6 55.3 90.6 55.9Q90.6 56.5 90.7 57.1Q90.8 57.7 91 58.4Q91.3 59 91.6 59.6Q92 60.2 92.5 60.8Q93 61.4 93.5 62Q94.1 62.5 94.8 63Q95.4 63.5 96.2 63.9Q96.9 64.4 97.7 64.7Q98.5 65.1 99.3 65.4Q100.1 65.6 101 65.8Q101.8 66 102.6 66.1Q103.5 66.1 104.3 66.1Q105.1 66.1 105.8 66Q106.6 65.9 107.3 65.7Q108 65.5 108.6 65.2Q109.2 64.9 109.7 64.5Q110.2 64.1 110.6 63.6Q111 63.2 111.2 62.7Q111.5 62.2 111.7 61.6Q111.8 61 111.8 60.4Q111.8 59.8 111.7 59.2Q111.6 58.6 111.4 57.9Q111.1 57.3 110.8 56.7Q110.4 56.1 109.9 55.5Q109.4 54.9 108.9 54.3Q108.3 53.8 107.6 53.3Q106.9 52.8 106.2 52.4Q105.5 51.9 104.7 51.6Q103.9 51.2 103.1 50.9Q102.2 50.7 101.4 50.5Q100.6 50.3 99.7 50.2Q98.9 50.2 98.1 50.2Q97.3 50.2 96.6 50.3Q95.8 50.4 95.1 50.6Q94.4 50.8 93.8 51.1Q93.2 51.4 92.7 51.8Q92.2 52.2 91.8 52.7Q91.4 53.1 91.2 53.6L90.9 54.1Z\"/><path class=\"gog-shine\" d=\"M102.3 55L95.6 60.1\"/><path class=\"gog-shine\" d=\"M105.4 56.5L101.5 60.1\"/></g>"
    },
    {
      id: 'catfriend', slot: 'hat', label: 'Cat friend', icon: '50 4 60 50',
      lines: ['a friend on my head!', 'mew! (not me)', 'shh, it is napping'],
      // an orange kitten resting on his head, its paws draped over the front; traced from Lauren's sketch, fills built from the outline so no gap shows
      svg: "<g class=\"hat-catfriend\"><clipPath id=\"catFriendClip\"><path d=\"M72.2 14.3Q80.2 12.6 84.1 13Q87.9 13.3 89.4 11.8Q90.9 10.2 92.2 9.4Q93.6 8.6 95 8.8Q96.4 8.9 97 9.4Q97.5 9.9 97.9 10.6Q98.2 11.3 98.9 14.4Q99.5 17.5 101.9 21.7Q104.3 25.8 104.5 27.4Q104.8 29 104.6 30.6Q104.4 32.2 103.8 33.7Q103.1 35.1 101.2 36.6Q99.4 38.1 97.9 38.6Q96.3 39 91.7 39.6L87.1 40.3L73.8 40.3L73.8 40.3L69.2 39.7Q64.5 39.2 63.0 38.7Q61.5 38.3 59.6 36.8Q57.8 35.3 57.1 33.8Q56.4 32.4 56.2 30.8Q56.0 29.2 56.2 27.6Q56.4 26.0 58.8 21.8Q61.2 17.7 61.8 14.6Q62.4 11.5 62.8 10.8Q63.1 10.1 63.7 9.6Q64.2 9.1 65.6 8.9Q67.0 8.7 68.4 9.5Q69.7 10.3 71.3 11.9Q72.8 13.4 76.6 13.0Q80.4 12.6 88.5 14.2Z\"/></clipPath><path d=\"M64.7 39.5Q62.3 43.6 61.8 45Q61.3 46.5 61.4 48Q61.5 49.4 62 50Q62.4 50.5 63 50.8Q63.6 51.1 64.3 51.1Q65 51.1 66.4 50.5Q67.7 49.8 70.1 46.7Q72.5 43.7 74.3 42.2L76.1 40.7Z\" fill=\"#fbc88c\" stroke=\"none\" /><path d=\"M64.7 39.5Q62.3 43.6 61.8 45Q61.3 46.5 61.4 48Q61.5 49.4 62 50Q62.4 50.5 63 50.8Q63.6 51.1 64.3 51.1Q65 51.1 66.4 50.5Q67.7 49.8 70.1 46.7Q72.5 43.7 74.3 42.2L76.1 40.7\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M96 39.5Q98.4 43.6 98.9 45Q99.4 46.5 99.2 48Q99.1 49.4 98.7 50Q98.3 50.5 97.7 50.8Q97 51.1 96.3 51.1Q95.6 51.1 94.3 50.5Q93 49.8 90.6 46.7Q88.2 43.7 86.4 42.2L84.6 40.7Z\" fill=\"#fbc88c\" stroke=\"none\" /><path d=\"M96 39.5Q98.4 43.6 98.9 45Q99.4 46.5 99.2 48Q99.1 49.4 98.7 50Q98.3 50.5 97.7 50.8Q97 51.1 96.3 51.1Q95.6 51.1 94.3 50.5Q93 49.8 90.6 46.7Q88.2 43.7 86.4 42.2L84.6 40.7\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M62.6 47 q0.4 2.6 2 3.2 q1.8 .2 2.6 -1.4 q-2.200 -1.200 -4.600 -1.800Z\" fill=\"#e8985a\" stroke=\"none\" /><path d=\"M97.4 47 q-0.4 2.6 -2 3.2 q-1.8 .2 -2.6 -1.4 q2.200 -1.200 4.600 -1.800Z\" fill=\"#e8985a\" stroke=\"none\" /><path d=\"M64.7 39.5Q62.3 43.6 61.8 45Q61.3 46.5 61.4 48Q61.5 49.4 62 50Q62.4 50.5 63 50.8Q63.6 51.1 64.3 51.1Q65 51.1 66.4 50.5Q67.7 49.8 70.1 46.7Q72.5 43.7 74.3 42.2L76.1 40.7\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M96 39.5Q98.4 43.6 98.9 45Q99.4 46.5 99.2 48Q99.1 49.4 98.7 50Q98.3 50.5 97.7 50.8Q97 51.1 96.3 51.1Q95.6 51.1 94.3 50.5Q93 49.8 90.6 46.7Q88.2 43.7 86.4 42.2L84.6 40.7\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M72.2 14.3Q80.2 12.6 84.1 13Q87.9 13.3 89.4 11.8Q90.9 10.2 92.2 9.4Q93.6 8.6 95 8.8Q96.4 8.9 97 9.4Q97.5 9.9 97.9 10.6Q98.2 11.3 98.9 14.4Q99.5 17.5 101.9 21.7Q104.3 25.8 104.5 27.4Q104.8 29 104.6 30.6Q104.4 32.2 103.8 33.7Q103.1 35.1 101.2 36.6Q99.4 38.1 97.9 38.6Q96.3 39 91.7 39.6L87.1 40.3L73.8 40.3L73.8 40.3L69.2 39.7Q64.5 39.2 63.0 38.7Q61.5 38.3 59.6 36.8Q57.8 35.3 57.1 33.8Q56.4 32.4 56.2 30.8Q56.0 29.2 56.2 27.6Q56.4 26.0 58.8 21.8Q61.2 17.7 61.8 14.6Q62.4 11.5 62.8 10.8Q63.1 10.1 63.7 9.6Q64.2 9.1 65.6 8.9Q67.0 8.7 68.4 9.5Q69.7 10.3 71.3 11.9Q72.8 13.4 76.6 13.0Q80.4 12.6 88.5 14.2Z\" fill=\"#e8985a\" stroke=\"none\" /><g clip-path=\"url(#catFriendClip)\"><path d=\"M72.2 14.3Q80.2 12.6 84.1 13Q87.9 13.3 89.4 11.8Q90.9 10.2 92.2 9.4Q93.6 8.6 95 8.8Q96.4 8.9 97 9.4Q97.5 9.9 97.9 10.6Q98.2 11.3 98.9 14.4Q99.5 17.5 101.9 21.7Q104.3 25.8 104.5 27.4Q104.8 29 104.6 30.6Q104.4 32.2 103.8 33.7Q103.1 35.1 101.2 36.6Q99.4 38.1 97.9 38.6Q96.3 39 91.7 39.6L87.1 40.3L73.8 40.3L73.8 40.3L69.2 39.7Q64.5 39.2 63.0 38.7Q61.5 38.3 59.6 36.8Q57.8 35.3 57.1 33.8Q56.4 32.4 56.2 30.8Q56.0 29.2 56.2 27.6Q56.4 26.0 58.8 21.8Q61.2 17.7 61.8 14.6Q62.4 11.5 62.8 10.8Q63.1 10.1 63.7 9.6Q64.2 9.1 65.6 8.9Q67.0 8.7 68.4 9.5Q69.7 10.3 71.3 11.9Q72.8 13.4 76.6 13.0Q80.4 12.6 88.5 14.2Z\" fill=\"#fbc88c\" stroke=\"none\" transform=\"translate(-1.1 -2.3)\"/><path d=\"M62 28 Q60.500 20 64 14 Q64 22 67 26Z\" fill=\"#ffe6c4\" stroke=\"none\" opacity=\".9\"/><ellipse cx=\"66\" cy=\"33\" rx=\"3.6\" ry=\"2.2\" fill=\"#ff9fba\" opacity=\".55\"/><ellipse cx=\"94\" cy=\"33\" rx=\"3.6\" ry=\"2.2\" fill=\"#ff9fba\" opacity=\".55\"/></g><path d=\"M65.1 15.9Q67.9 14.8 68.2 14.4Q68.4 14 68.1 13.5Q67.8 13 67.3 12.7Q66.7 12.4 66.3 12.6Q65.9 12.8 65.5 14.1L65 15.5Z\" fill=\"#ff8fb1\" stroke=\"none\" /><path d=\"M65.1 15.9Q67.9 14.8 68.2 14.4Q68.4 14 68.1 13.5Q67.8 13 67.3 12.7Q66.7 12.4 66.3 12.6Q65.9 12.8 65.5 14.1L65 15.5\" fill=\"none\" stroke=\"#ff8fb1\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M95.5 15.9Q92.7 14.8 92.5 14.4Q92.2 14 92.5 13.5Q92.8 13 93.4 12.7Q93.9 12.4 94.3 12.6Q94.8 12.8 95.2 14.1L95.6 15.5Z\" fill=\"#ff8fb1\" stroke=\"none\" /><path d=\"M95.5 15.9Q92.7 14.8 92.5 14.4Q92.2 14 92.5 13.5Q92.8 13 93.4 12.7Q93.9 12.4 94.3 12.6Q94.8 12.8 95.2 14.1L95.6 15.5\" fill=\"none\" stroke=\"#ff8fb1\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M67.2 14.3Q66.7 14.5 66.5 14.6Q66.2 14.8 66.2 14.5Q66.3 14.2 66.4 13.9Q66.5 13.6 66.7 13.5Q67 13.4 67.3 13.5Q67.5 13.6 67.4 13.9Q67.2 14.1 67 14.3Q66.8 14.5 66.6 14.6Q66.3 14.7 66 14.8Q65.8 14.9 65.5 15L65.3 15.2Z\" fill=\"#ff8fb1\" stroke=\"none\" /><path d=\"M67.2 14.3Q66.7 14.5 66.5 14.6Q66.2 14.8 66.2 14.5Q66.3 14.2 66.4 13.9Q66.5 13.6 66.7 13.5Q67 13.4 67.3 13.5Q67.5 13.6 67.4 13.9Q67.2 14.1 67 14.3Q66.8 14.5 66.6 14.6Q66.3 14.7 66 14.8Q65.8 14.9 65.5 15L65.3 15.2\" fill=\"none\" stroke=\"#ff8fb1\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M93.4 14.3Q93.9 14.5 94.2 14.6Q94.5 14.8 94.4 14.5Q94.4 14.2 94.3 13.9Q94.2 13.6 93.9 13.5Q93.6 13.4 93.4 13.5Q93.1 13.6 93.3 13.9Q93.4 14.1 93.6 14.3Q93.8 14.5 94.1 14.6Q94.3 14.7 94.6 14.8Q94.9 14.9 95.1 15L95.4 15.2Z\" fill=\"#ff8fb1\" stroke=\"none\" /><path d=\"M93.4 14.3Q93.9 14.5 94.2 14.6Q94.5 14.8 94.4 14.5Q94.4 14.2 94.3 13.9Q94.2 13.6 93.9 13.5Q93.6 13.4 93.4 13.5Q93.1 13.6 93.3 13.9Q93.4 14.1 93.6 14.3Q93.8 14.5 94.1 14.6Q94.3 14.7 94.6 14.8Q94.9 14.9 95.1 15L95.4 15.2\" fill=\"none\" stroke=\"#ff8fb1\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M72.2 14.3Q80.2 12.6 84.1 13Q87.9 13.3 89.4 11.8Q90.9 10.2 92.2 9.4Q93.6 8.6 95 8.8Q96.4 8.9 97 9.4Q97.5 9.9 97.9 10.6Q98.2 11.3 98.9 14.4Q99.5 17.5 101.9 21.7Q104.3 25.8 104.5 27.4Q104.8 29 104.6 30.6Q104.4 32.2 103.8 33.7Q103.1 35.1 101.2 36.6Q99.4 38.1 97.9 38.6Q96.3 39 91.7 39.6L87.1 40.3\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M88.5 14.2Q80.4 12.6 76.6 13Q72.8 13.4 71.3 11.9Q69.7 10.3 68.4 9.5Q67 8.7 65.6 8.9Q64.2 9.1 63.7 9.6Q63.1 10.1 62.8 10.8Q62.4 11.5 61.8 14.6Q61.2 17.7 58.8 21.8Q56.4 26 56.2 27.6Q56 29.2 56.2 30.8Q56.4 32.4 57.1 33.8Q57.8 35.3 59.6 36.8Q61.5 38.3 63 38.7Q64.5 39.2 69.2 39.7L73.8 40.3\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M72.1 40.1L82.8 40.6\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M88.8 40L78.1 40.6\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M68.7 28.3Q68.2 27.7 68.4 27.9Q68.5 28 68.4 28.3Q68.3 28.6 67.8 28.6Q67.4 28.6 67.1 28.3Q66.8 28 66.9 27.6Q67.1 27.2 67.6 27Q68 26.9 68.5 27.1Q69 27.3 69.2 27.8Q69.4 28.3 69.2 28.8Q68.9 29.3 68.4 29.6Q67.8 29.8 67.2 29.7Q66.6 29.6 66.3 29.1Q65.9 28.7 66 28.1Q66 27.5 66.5 27.1Q66.9 26.7 67.5 26.6Q68.1 26.4 68.7 26.7Q69.2 27 69.4 27.5Q69.6 28 69.4 28.4Q69.2 28.8 68.9 28.5L68.7 28.3Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"2.0\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M92 28.3Q92.5 27.7 92.3 27.9Q92.1 28 92.3 28.3Q92.4 28.6 92.8 28.6Q93.2 28.6 93.5 28.3Q93.8 28 93.7 27.6Q93.6 27.2 93.1 27Q92.6 26.9 92.1 27.1Q91.6 27.3 91.4 27.8Q91.2 28.3 91.5 28.8Q91.7 29.3 92.3 29.6Q92.8 29.8 93.4 29.7Q94 29.6 94.4 29.1Q94.8 28.7 94.7 28.1Q94.6 27.5 94.2 27.1Q93.8 26.7 93.1 26.6Q92.5 26.4 92 26.7Q91.5 27 91.3 27.5Q91.1 28 91.3 28.4Q91.5 28.8 91.8 28.5L92 28.3Z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"2.0\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M68.5 27.8Q67.6 27.5 67.7 27.8Q67.9 28.1 67.9 27.9Q67.9 27.7 68.2 27.8Q68.5 27.9 68.2 27.7L68 27.5\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.0\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M92.2 27.8Q93.1 27.5 92.9 27.8Q92.8 28.1 92.8 27.9Q92.7 27.7 92.5 27.8Q92.2 27.9 92.4 27.7L92.7 27.5\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.0\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M67.6 28.1h0.01\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.0\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M93 28.1h0.01\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.0\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M77 32.3Q77.2 33.4 77.6 33.7Q78 34 78.5 34Q79.1 33.9 79.7 33.1L80.3 32.3\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M83 32.3Q82.8 33.4 82.4 33.7Q82 34 81.5 34Q80.9 33.9 80.3 33.1L79.7 32.3\" fill=\"none\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M79.8 31.7Q79.3 31.7 79.1 31.5Q78.8 31.4 78.7 31.3Q78.5 31.1 78.7 31Q79 30.9 79.2 30.9Q79.4 30.8 79.7 30.8Q79.9 30.8 80.1 30.8L80.4 30.8\" fill=\"none\" stroke=\"#ff8fb1\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M80.2 31.7Q80.7 31.7 80.9 31.5Q81.2 31.4 81.3 31.3Q81.5 31.1 81.3 31Q81 30.9 80.8 30.9Q80.6 30.8 80.3 30.8Q80.1 30.8 79.9 30.8L79.6 30.8\" fill=\"none\" stroke=\"#ff8fb1\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g>"
    },
    {
      id: 'maid', slot: 'hat', label: "Maid's hairband",
      lines: ['at your service!', 'so frilly!', 'I\'ll tidy the snacks'],
      svg: '<g class="hat-maid">' +
        '<circle cx="40.7" cy="53.6" r="5.4"/>' +
        '<circle cx="46.2" cy="48.2" r="5.4"/>' +
        '<circle cx="53.3" cy="43.9" r="5.4"/>' +
        '<circle cx="61.5" cy="40.9" r="5.4"/>' +
        '<circle cx="70.6" cy="39.1" r="5.4"/>' +
        '<circle cx="80.0" cy="38.5" r="5.4"/>' +
        '<circle cx="89.4" cy="39.1" r="5.4"/>' +
        '<circle cx="98.5" cy="40.9" r="5.4"/>' +
        '<circle cx="106.7" cy="43.9" r="5.4"/>' +
        '<circle cx="113.8" cy="48.2" r="5.4"/>' +
        '<circle cx="119.3" cy="53.6" r="5.4"/>' +
        '<path class="maid-band" d="M38 62 C50 36 110 36 122 62"/>' +
        '<g transform="translate(110 46) rotate(25)"><path class="maid-bow" d="M0 0 L-8 -5 L-8 5 Z M0 0 L8 -5 L8 5 Z"/><circle class="maid-bow" r="2.4"/></g>' +
        '</g>'
    },
    {
      id: 'sunhat', slot: 'hat', label: 'Sun hat',
      lines: ['beach day?!', 'picnic time!', 'so summery!'],
      svg: '<g transform="rotate(-6 80 40)" class="hat-sun">' +
        '<ellipse class="straw" cx="80" cy="42" rx="44" ry="10"/>' +
        // a stitched line that follows the curve of the brim
        '<path class="straw-weave" d="M42 42 A38 7 0 0 0 118 42"/>' +
        '<path class="straw-top" d="M57 42 C57 20 103 20 103 42 Q80 48 57 42 Z"/>' +
        // the band wraps around the base of the dome, so both edges curve the way the brim does
        '<path class="sun-ribbon" d="M60.2 33.1 Q80 39 99.8 33.1 C101.5 35 103 38 103 42 Q80 48 57 42 C57 38 58.5 35 60.2 33.1 Z"/>' +
        '<g transform="translate(95 38.5)" class="sun-flower">' +
        '<circle cx="0" cy="-3.6" r="2.8"/><circle cx="3.4" cy="-1.1" r="2.8"/><circle cx="2.1" cy="2.9" r="2.8"/><circle cx="-2.1" cy="2.9" r="2.8"/><circle cx="-3.4" cy="-1.1" r="2.8"/>' +
        '<circle class="sun-flower-mid" r="1.9"/></g>' +
        '</g>'
    },
    {
      id: 'cap', slot: 'hat', label: 'Lad\'s cap',
      lines: ['very proper!', 'off to the market!', 'class is in session!'],
      // a peaked student cap: flat top, gold cord and buttons, short dark visor
      svg: '<g transform="rotate(-7 80 36)" class="hat-cap">' +
        '<path class="cap-crown" d="M60 41 C55 37 49 31 50 27.5 Q80 19 110 27.5 C111 31 105 37 100 41 Q80 45 60 41 Z"/>' +
        '<ellipse class="cap-top" cx="80" cy="26.5" rx="30" ry="7"/>' +
        '<path class="cap-shine" d="M58 25.5 Q66 22.5 76 22"/>' +
        '<path class="cap-band" d="M59.5 37.5 Q80 42 100.5 37.5 L100 42.5 Q80 47 60 42.5 Z"/>' +
        '<path class="cap-cord" d="M61 40 Q80 44.5 99 40"/>' +
        '<path class="cap-visor" d="M60 42 Q80 47.5 100 42 Q103 49 95 53 Q80 57.5 65 53 Q57 49 60 42 Z"/>' +
        '<path class="cap-visor-shine" d="M66 51 Q74 54 83 53.6"/>' +
        '<circle class="cap-button" cx="61.5" cy="40.5" r="2.4"/><circle class="cap-button" cx="98.5" cy="40.5" r="2.4"/>' +
        '</g>'
    },
    {
      id: 'hoodie', slot: 'body', label: 'Cow hoodie', layer: 'body', hood: true, sleeves: true, icon: '4 14 152 130',
      lines: ['moo! so cozy!', 'a cow? me?!', 'so soft and fluffy!'],
      // a white hoodie whose hood is a little cow: horns, floppy ears and spots,
      // with an opening for the face so every species shows through
      svg: '<g class="hoodie">' +
        '<path class="hood-horn" d="M58 46 C51 34 54 24 61 26 C61 32 64 38 68 42 Z"/>' +
        '<path class="hood-horn" d="M102 46 C109 34 106 24 99 26 C99 32 96 38 92 42 Z"/>' +
        '<g transform="rotate(-28 24 60)"><ellipse class="hood-ear" cx="24" cy="60" rx="15" ry="7.5"/><ellipse class="hood-ear-in" cx="22" cy="60" rx="8" ry="3.6"/></g>' +
        '<g transform="rotate(28 136 60)"><ellipse class="hood-ear" cx="136" cy="60" rx="15" ry="7.5"/><ellipse class="hood-ear-in" cx="138" cy="60" rx="8" ry="3.6"/></g>' +
        '<path class="hood" fill-rule="evenodd" d="M80 34 C126 34 149 69 149 102 C149 130 120 140 80 140 C40 140 11 130 11 102 C11 69 34 34 80 34 Z M80 69 C51 69 27 82 27 99 C27 117 51 130 80 130 C109 130 133 117 133 99 C133 82 109 69 80 69 Z"/>' +
        '<path class="hood-spot" d="M48 44 C56 40 66 44 64 52 C62 59 50 60 45 55 C41 51 43 47 48 44 Z"/>' +
        '<path class="hood-spot" d="M104 46 C112 43 124 49 126 58 C127 65 118 67 113 63 C108 60 103 54 104 46 Z"/>' +
        '<path class="hood-spot" d="M137 104 C142 102 146 108 145 115 C144 121 138 124 136 118 C134 112 134 106 137 104 Z"/>' +
        '<path class="hood-spot" d="M20 86 C24 83 27 90 26 98 C25 104 19 104 17 99 C15 93 17 88 20 86 Z"/>' +
        // the hood's own cow face, above the opening
        '<g class="hood-face" transform="translate(0 -4.5)"><ellipse class="hood-eye" cx="66.5" cy="49.5" rx="4" ry="4.8"/><ellipse class="hood-eye" cx="93.5" cy="49.5" rx="4" ry="4.8"/>' +
        '<circle class="hood-glint" cx="65.3" cy="47.8" r="1.4"/><circle class="hood-glint" cx="92.3" cy="47.8" r="1.4"/>' +
        '<ellipse class="hood-muzzle" cx="80" cy="59" rx="12.5" ry="6"/>' +
        '<ellipse class="hood-nostril" cx="75.5" cy="58.6" rx="1.5" ry="2"/><ellipse class="hood-nostril" cx="84.5" cy="58.6" rx="1.5" ry="2"/></g>' +
        '<ellipse class="hood-rim" cx="80" cy="99.5" rx="56.5" ry="33.5"/>' +
        '<path class="hood-string" d="M68 131 C67 134 66 136 66 139 M92 131 C93 134 94 136 94 139"/>' +
        '<circle class="hood-toggle" cx="66" cy="140" r="2.4"/><circle class="hood-toggle" cx="94" cy="140" r="2.4"/>' +
        '</g>'
    },
    {
      id: 'pighoodie', slot: 'body', label: 'Pig hoodie', layer: 'body', hood: true, sleeves: true, icon: '4 14 152 130',
      lines: ['oink oink!', 'in the pink!', 'snout cute!'],
      // the cow hoodie's shape in pink, with pig ears folding forward and a snout above the face opening
      svg: '<g class="hoodie hoodie-pig">' +
        '<path class="pig-hood-ear" d="M40 52 C30 40 30 26 38 20 C46 26 56 36 60 44 Z"/>' +
        '<path class="pig-hood-ear-in" d="M42 46 C37 38 37 30 40 26 C45 31 50 37 53 42 Z"/>' +
        '<path class="pig-hood-ear" d="M120 52 C130 40 130 26 122 20 C114 26 104 36 100 44 Z"/>' +
        '<path class="pig-hood-ear-in" d="M118 46 C123 38 123 30 120 26 C115 31 110 37 107 42 Z"/>' +
        '<path class="hood" fill-rule="evenodd" d="M80 34 C126 34 149 69 149 102 C149 130 120 140 80 140 C40 140 11 130 11 102 C11 69 34 34 80 34 Z M80 69 C51 69 27 82 27 99 C27 117 51 130 80 130 C109 130 133 117 133 99 C133 82 109 69 80 69 Z"/>' +
        '<g class="hood-face" transform="translate(0 -4.5)"><ellipse class="hood-eye" cx="64" cy="49" rx="3.6" ry="4.4"/><ellipse class="hood-eye" cx="96" cy="49" rx="3.6" ry="4.4"/>' +
        '<circle class="hood-glint" cx="62.9" cy="47.4" r="1.3"/><circle class="hood-glint" cx="94.9" cy="47.4" r="1.3"/>' +
        '<ellipse class="pig-hood-snout" cx="80" cy="57.6" rx="10.5" ry="7"/>' +
        '<ellipse class="pig-hood-nostril" cx="76" cy="57.6" rx="1.8" ry="2.6"/><ellipse class="pig-hood-nostril" cx="84" cy="57.6" rx="1.8" ry="2.6"/></g>' +
        '<ellipse class="hood-rim" cx="80" cy="99.5" rx="56.5" ry="33.5"/>' +
        '<path class="hood-string" d="M68 131 C67 134 66 136 66 139 M92 131 C93 134 94 136 94 139"/>' +
        '<circle class="hood-toggle" cx="66" cy="140" r="2.4"/><circle class="hood-toggle" cx="94" cy="140" r="2.4"/>' +
        '</g>'
    },    {
      id: 'berrydress', slot: 'body', label: 'Strawberry dress', layer: 'body', icon: '8 100 144 46',
      lines: ['berry pretty!', 'twirl twirl!', 'sweet as can be', 'tulle-y fabulous!'],
      // after a pink tulle dress: V neckline with a ruffle trim, little strawberries all over, a ribbon bow
      // with long ties, a big ruffled hem and puff sleeves (sleeves: the arms are drawn pink with the hand peeking out)
      sleeves: true,
      svg: '<g class="dress-berry">' +
        '<path class="dress-tulle" d="M15 106 Q46 107.6 66 111.4 L80 121 L94 111.4 Q114 107.6 145 106 L148.6 113.8 L143.0 120.6 L134.7 126.1 L124.0 130.3 L111.1 133.3 L96.4 135 L80.0 135.6 L63.6 135 L48.9 133.3 L36.0 130.3 L25.3 126.1 L17.0 120.6 L11.4 113.8 Z"/>' +
        '<g transform="rotate(-12 26 113)"><path class="sb-berry" d="M26 110.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M23.4 111 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(10 42 116)"><path class="sb-berry" d="M42 113.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M39.4 114 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(-6 58 119)"><path class="sb-berry" d="M58 116.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M55.4 117 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(8 102 119)"><path class="sb-berry" d="M102 116.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M99.4 117 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(-10 118 116)"><path class="sb-berry" d="M118 113.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M115.4 114 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(12 134 113)"><path class="sb-berry" d="M134 110.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M131.4 111 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(6 32 124)"><path class="sb-berry" d="M32 121.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M29.4 122 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(-14 50 127)"><path class="sb-berry" d="M50 124.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M47.4 125 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(10 68 128)"><path class="sb-berry" d="M68 125.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M65.4 126 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(-8 92 128)"><path class="sb-berry" d="M92 125.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M89.4 126 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(6 110 127)"><path class="sb-berry" d="M110 124.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M107.4 125 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(-6 128 124)"><path class="sb-berry" d="M128 121.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M125.4 122 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(4 42 134.6)"><path class="sb-berry" d="M42 132.2 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M39.4 132.6 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(-10 80 132)"><path class="sb-berry" d="M80 129.6 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M77.4 130 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(8 118 134.6)"><path class="sb-berry" d="M118 132.2 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M115.4 132.6 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(-4 60 136.4)"><path class="sb-berry" d="M60 134.0 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M57.4 134.4 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g><g transform="rotate(10 100 136.4)"><path class="sb-berry" d="M100 134.0 c2.2 0 3.2 1.2 3.2 2.6 c0 2.2 -1.9 3.8 -3.2 4.6 c-1.3 -.8 -3.2 -2.4 -3.2 -4.6 c0 -1.4 1 -2.6 3.2 -2.6 Z"/><path class="sb-top" d="M97.4 134.4 l1.4 -.9 l1.2 .7 l1.2 -.7 l1.4 .9 l-1.2 .9 h-2.8 Z"/></g>' +
        // the skirt flares out a little at the sides (same length as before): the hem ruffle is a bit wider than the
        // body, and the bodice runs straight into it, so the outline is one piece with no edges
        '<g transform="translate(80 0) scale(1.1 1) translate(-80 0)">' +
        '<path class="dress-ruffle" d="M17.6 113.8 L22.7 120.6 L30.3 126.1 L40.0 130.3 L51.7 133.3 L65.1 135.0 L80.0 135.6 L94.9 135.0 L108.3 133.3 L120.0 130.3 L129.7 126.1 L137.3 120.6 L142.4 113.8 L142.4 119.8 Q139.8 126.0 137.3 126.6 Q133.5 132.2 129.7 132.1 Q124.9 137.0 120.0 136.3 Q114.2 140.6 108.3 139.3 Q101.6 143.0 94.9 141.0 Q87.5 144.1 80.0 141.6 Q72.5 144.1 65.1 141.0 Q58.4 143.0 51.7 139.3 Q45.8 140.6 40.0 136.3 Q35.1 137.0 30.3 132.1 Q26.5 132.2 22.7 126.6 Q20.2 126.0 17.6 119.8 Z"/>' +
        '<path class="dress-fold" d="M22.7 120.9 q.3 2.2 0 4.4 M40.0 130.6 q.3 2.2 0 4.4 M65.1 135.3 q.3 2.2 0 4.4 M94.9 135.3 q.3 2.2 0 4.4 M120.0 130.6 q.3 2.2 0 4.4 M137.3 120.9 q.3 2.2 0 4.4"/>' +
        '</g>' +
        '<path class="dress-trim" d="M16.6 107.2 Q46 108.8 66.4 112.6 L80 122.2 L93.6 112.6 Q114 108.8 143.4 107.2"/>' +
        '<path class="dress-bow" d="M80 121.4 c-3 -3.6 -8 -3.6 -7.4 -.6 c.4 2.2 4.4 2.2 7.4 .6 Z M80 121.4 c3 -3.6 8 -3.6 7.4 -.6 c-.4 2.2 -4.4 2.2 -7.4 .6 Z"/><path class="dress-tie" d="M79.2 122.4 C77.4 126 76 129.4 74.6 133 M80.8 122.4 C82.6 126 84 129.4 85.4 133"/><circle class="dress-bow" cx="80" cy="121.4" r="1.5"/>' +
        '</g>'
    },

    {
      id: 'lilacdress', slot: 'body', label: 'Lilac dress', layer: 'body', icon: '8 100 144 46',
      lines: ['so dainty!', 'a proper sailor!', 'twirl twirl!', 'tea party ready!'],
      // a lilac dress with pleats, a cream scalloped collar, a brown bow, buttons and a cream ruffle hem (sleeves: lilac arms)
      sleeves: true,
      svg: "<g class=\"cl\"><clipPath id=\"lilacClip\"><path d=\"M15 106 Q46 107.6 66 111.4 L80 121 L94 111.4 Q114 107.6 145 106 L148.6 113.8 L143.0 120.6 L134.7 126.1 L124.0 130.3 L111.1 133.3 L96.4 135 L80.0 135.6 L63.6 135 L48.9 133.3 L36.0 130.3 L25.3 126.1 L17.0 120.6 L11.4 113.8 Z\"/></clipPath><g transform=\"translate(80 0) scale(1.1 1) translate(-80 0)\"><path d=\"M17.6 113.8 L22.7 120.6 L30.3 126.1 L40.0 130.3 L51.7 133.3 L65.1 135.0 L80.0 135.6 L94.9 135.0 L108.3 133.3 L120.0 130.3 L129.7 126.1 L137.3 120.6 L142.4 113.8 L142.4 119.8 Q139.8 126.0 137.3 126.6 Q133.5 132.2 129.7 132.1 Q124.9 137.0 120.0 136.3 Q114.2 140.6 108.3 139.3 Q101.6 143.0 94.9 141.0 Q87.5 144.1 80.0 141.6 Q72.5 144.1 65.1 141.0 Q58.4 143.0 51.7 139.3 Q45.8 140.6 40.0 136.3 Q35.1 137.0 30.3 132.1 Q26.5 132.2 22.7 126.6 Q20.2 126.0 17.6 119.8 Z\" fill=\"#fff0d6\" stroke=\"#5b4239\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M15 106 Q46 107.6 66 111.4 L80 121 L94 111.4 Q114 107.6 145 106 L148.6 113.8 L143.0 120.6 L134.7 126.1 L124.0 130.3 L111.1 133.3 L96.4 135 L80.0 135.6 L63.6 135 L48.9 133.3 L36.0 130.3 L25.3 126.1 L17.0 120.6 L11.4 113.8 Z\" fill=\"#c8b5ec\" stroke=\"none\" /><g clip-path=\"url(#lilacClip)\"><path d=\"M40 120 L26.0 145\" fill=\"none\" stroke=\"#b39ddb\" stroke-width=\"1\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M56 120 L47.6 145\" fill=\"none\" stroke=\"#b39ddb\" stroke-width=\"1\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M72 120 L69.2 145\" fill=\"none\" stroke=\"#b39ddb\" stroke-width=\"1\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M88 120 L90.8 145\" fill=\"none\" stroke=\"#b39ddb\" stroke-width=\"1\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M104 120 L112.4 145\" fill=\"none\" stroke=\"#b39ddb\" stroke-width=\"1\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M120 120 L134.0 145\" fill=\"none\" stroke=\"#b39ddb\" stroke-width=\"1\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M15 106 Q46 107.6 66 111.4 L80 121 L94 111.4 Q114 107.6 145 106 L148.6 113.8 L143.0 120.6 L134.7 126.1 L124.0 130.3 L111.1 133.3 L96.4 135 L80.0 135.6 L63.6 135 L48.9 133.3 L36.0 130.3 L25.3 126.1 L17.0 120.6 L11.4 113.8 Z\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g><path d=\"M80 123 Q73 128 67 123 Q59 126.500 53 120.500 Q43 121 43.500 112.500 Q42 108.500 44 106.500 L66 111.400 L80 121.500 Z\" fill=\"#fff4dc\" stroke=\"#5b4239\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><g transform=\"translate(160 0) scale(-1 1)\"><path d=\"M80 123 Q73 128 67 123 Q59 126.500 53 120.500 Q43 121 43.500 112.500 Q42 108.500 44 106.500 L66 111.400 L80 121.500 Z\" fill=\"#fff4dc\" stroke=\"#5b4239\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M80 122.5 q-4.4 -4.95 -8.25 -1.6500000000000001 q0.8800000000000001 3.74 8.25 1.6500000000000001Z\" fill=\"#7a5240\" stroke=\"#5b4239\" stroke-width=\"1\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M80 122.5 q4.4 -4.95 8.25 -1.6500000000000001 q-0.8800000000000001 3.74 -8.25 1.6500000000000001Z\" fill=\"#7a5240\" stroke=\"#5b4239\" stroke-width=\"1\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"80\" cy=\"122.5\" r=\"1.7600000000000002\" fill=\"#7a5240\" stroke=\"#5b4239\" stroke-width=\"1\"/><circle cx=\"80\" cy=\"129\" r=\"1.7\" fill=\"#fff\" stroke=\"#5b4239\" stroke-width=\".8\"/><circle cx=\"80\" cy=\"134\" r=\"1.7\" fill=\"#fff\" stroke=\"#5b4239\" stroke-width=\".8\"/></g>"
    },
    {
      id: 'overalls', slot: 'body', label: 'Overalls dress', layer: 'body', icon: '8 96 144 46',
      lines: ['pocket full of snacks!', 'so handy!', 'ready to work!'],
      // blue overalls dress traced from Lauren's sketch: straps with gold buckles, a pocket with a heart, a stitched hem
      svg: "<g class=\"cl\"><clipPath id=\"overallsClip\"><path d=\"M12.3 105.4Q18.7 109.9 21 111.1Q23.3 112.3 27 113.5Q30.8 114.8 33.9 115.5Q37.1 116.2 40.3 116.6Q43.6 116.9 48.2 117Q52.8 117 67 116.8L81.2 116.6L78.8 116.6L78.8 116.6L93.0 116.8Q107.2 117.0 111.8 117.0Q116.4 116.9 119.7 116.6Q122.9 116.2 126.1 115.5Q129.2 114.8 133.0 113.5Q136.7 112.3 139.0 111.1Q141.3 109.9 147.7 105.4L148.8 104.8L148.8 104.8L149.1 106.8Q149.3 108.9 149.3 110.9Q149.3 112.9 149.0 115.5Q148.8 118.1 148.6 118.6Q148.3 119.2 143.9 123.0Q139.5 126.8 137.3 128.2Q135.1 129.6 132.1 131.0Q129.1 132.3 126.0 133.3Q122.9 134.3 116.6 135.7Q110.2 137.1 99.8 138.3Q89.5 139.6 80.2 139.6L79.8 139.6L79.8 139.6Q70.5 139.6 60.2 138.3Q49.8 137.1 43.4 135.7Q37.1 134.3 34 133.3Q30.9 132.3 27.9 131Q24.9 129.6 22.7 128.2Q20.5 126.8 16.1 123Q11.7 119.2 11.4 118.6Q11.2 118.1 11 115.5Q10.7 112.9 10.7 110.9Q10.7 108.9 10.9 106.8L11.2 104.8Z\"/></clipPath><clipPath id=\"overallsClips\"><path d=\"M34.2 115.9Q41.9 115.7 42.1 115.3Q42.4 114.8 42.3 114.2Q42.3 113.6 41.8 111.8Q41.3 109.9 40.1 107.6Q38.9 105.3 37.1 103.4Q35.2 101.5 33.6 100.4Q32 99.4 30.8 98.9Q29.6 98.4 27.7 98Q25.8 97.5 22.5 97.5Q19.2 97.4 17.9 97.6Q16.6 97.8 15.5 98.3Q14.3 98.9 13.9 99.3Q13.4 99.8 13 101Q12.5 102.1 12.3 103.4L12.1 104.8L12.1 104.8Q22.5 105.9 24.9 106.7Q27.4 107.5 29.1 108.4Q30.8 109.3 31.8 110.2Q32.8 111 33.5 112.1Q34.2 113.2 34.6 114.2L35 115.3Z\"/></clipPath><clipPath id=\"overallsClipt\"><path d=\"M125.8 115.9Q118.1 115.7 117.9 115.3Q117.6 114.8 117.7 114.2Q117.7 113.6 118.2 111.8Q118.7 109.9 119.9 107.6Q121.1 105.3 122.9 103.4Q124.8 101.5 126.4 100.4Q128 99.4 129.2 98.9Q130.4 98.4 132.3 98Q134.2 97.5 137.5 97.5Q140.8 97.4 142.1 97.6Q143.4 97.8 144.5 98.3Q145.7 98.9 146.1 99.3Q146.6 99.8 147 101Q147.5 102.1 147.7 103.4L147.9 104.8L147.9 104.8Q137.5 105.9 135.1 106.7Q132.6 107.5 130.9 108.4Q129.2 109.3 128.2 110.2Q127.2 111 126.5 112.1Q125.8 113.2 125.4 114.2L125 115.3Z\"/></clipPath><path d=\"M12.3 105.4Q18.7 109.9 21 111.1Q23.3 112.3 27 113.5Q30.8 114.8 33.9 115.5Q37.1 116.2 40.3 116.6Q43.6 116.9 48.2 117Q52.8 117 67 116.8L81.2 116.6L78.8 116.6L78.8 116.6L93.0 116.8Q107.2 117.0 111.8 117.0Q116.4 116.9 119.7 116.6Q122.9 116.2 126.1 115.5Q129.2 114.8 133.0 113.5Q136.7 112.3 139.0 111.1Q141.3 109.9 147.7 105.4L148.8 104.8L148.8 104.8L149.1 106.8Q149.3 108.9 149.3 110.9Q149.3 112.9 149.0 115.5Q148.8 118.1 148.6 118.6Q148.3 119.2 143.9 123.0Q139.5 126.8 137.3 128.2Q135.1 129.6 132.1 131.0Q129.1 132.3 126.0 133.3Q122.9 134.3 116.6 135.7Q110.2 137.1 99.8 138.3Q89.5 139.6 80.2 139.6L79.8 139.6L79.8 139.6Q70.5 139.6 60.2 138.3Q49.8 137.1 43.4 135.7Q37.1 134.3 34 133.3Q30.9 132.3 27.9 131Q24.9 129.6 22.7 128.2Q20.5 126.8 16.1 123Q11.7 119.2 11.4 118.6Q11.2 118.1 11 115.5Q10.7 112.9 10.7 110.9Q10.7 108.9 10.9 106.8L11.2 104.8Z\" fill=\"#4aa4e0\" stroke=\"none\" /><g clip-path=\"url(#overallsClip)\"><path d=\"M12.3 105.4Q18.7 109.9 21 111.1Q23.3 112.3 27 113.5Q30.8 114.8 33.9 115.5Q37.1 116.2 40.3 116.6Q43.6 116.9 48.2 117Q52.8 117 67 116.8L81.2 116.6L78.8 116.6L78.8 116.6L93.0 116.8Q107.2 117.0 111.8 117.0Q116.4 116.9 119.7 116.6Q122.9 116.2 126.1 115.5Q129.2 114.8 133.0 113.5Q136.7 112.3 139.0 111.1Q141.3 109.9 147.7 105.4L148.8 104.8L148.8 104.8L149.1 106.8Q149.3 108.9 149.3 110.9Q149.3 112.9 149.0 115.5Q148.8 118.1 148.6 118.6Q148.3 119.2 143.9 123.0Q139.5 126.8 137.3 128.2Q135.1 129.6 132.1 131.0Q129.1 132.3 126.0 133.3Q122.9 134.3 116.6 135.7Q110.2 137.1 99.8 138.3Q89.5 139.6 80.2 139.6L79.8 139.6L79.8 139.6Q70.5 139.6 60.2 138.3Q49.8 137.1 43.4 135.7Q37.1 134.3 34 133.3Q30.9 132.3 27.9 131Q24.9 129.6 22.7 128.2Q20.5 126.8 16.1 123Q11.7 119.2 11.4 118.6Q11.2 118.1 11 115.5Q10.7 112.9 10.7 110.9Q10.7 108.9 10.9 106.8L11.2 104.8Z\" fill=\"#6ec6ff\" stroke=\"none\" transform=\"translate(0 -2.6)\"/><path d=\"M80.2 139.6Q89.5 139.6 99.8 138.3Q110.2 137.1 116.6 135.7Q122.9 134.3 126 133.3Q129.1 132.3 132.1 131Q135.1 129.6 137.3 128.2Q139.5 126.8 143.9 123Q148.3 119.2 148.6 118.6Q148.8 118.1 149 115.5Q149.3 112.9 149.3 110.9Q149.3 108.9 149.1 106.8L148.8 104.8\" fill=\"none\" stroke=\"#b4e2ff\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(0 -3.2)\" stroke-dasharray=\"2.2 1.6\"/><path d=\"M79.8 139.6Q70.5 139.6 60.2 138.3Q49.8 137.1 43.4 135.7Q37.1 134.3 34 133.3Q30.9 132.3 27.9 131Q24.9 129.6 22.7 128.2Q20.5 126.8 16.1 123Q11.7 119.2 11.4 118.6Q11.2 118.1 11 115.5Q10.7 112.9 10.7 110.9Q10.7 108.9 10.9 106.8L11.2 104.8\" fill=\"none\" stroke=\"#b4e2ff\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(0 -3.2)\" stroke-dasharray=\"2.2 1.6\"/><path d=\"M20 118 Q40 119.500 60 120 L60 121 Q40 121 20 120Z\" fill=\"#b4e2ff\" stroke=\"none\" opacity=\".6\"/></g><path d=\"M34.2 115.9Q41.9 115.7 42.1 115.3Q42.4 114.8 42.3 114.2Q42.3 113.6 41.8 111.8Q41.3 109.9 40.1 107.6Q38.9 105.3 37.1 103.4Q35.2 101.5 33.6 100.4Q32 99.4 30.8 98.9Q29.6 98.4 27.7 98Q25.8 97.5 22.5 97.5Q19.2 97.4 17.9 97.6Q16.6 97.8 15.5 98.3Q14.3 98.9 13.9 99.3Q13.4 99.8 13 101Q12.5 102.1 12.3 103.4L12.1 104.8L12.1 104.8Q22.5 105.9 24.9 106.7Q27.4 107.5 29.1 108.4Q30.8 109.3 31.8 110.2Q32.8 111 33.5 112.1Q34.2 113.2 34.6 114.2L35 115.3Z\" fill=\"#4aa4e0\" stroke=\"none\" /><g clip-path=\"url(#overallsClips)\"><path d=\"M34.2 115.9Q41.9 115.7 42.1 115.3Q42.4 114.8 42.3 114.2Q42.3 113.6 41.8 111.8Q41.3 109.9 40.1 107.6Q38.9 105.3 37.1 103.4Q35.2 101.5 33.6 100.4Q32 99.4 30.8 98.9Q29.6 98.4 27.7 98Q25.8 97.5 22.5 97.5Q19.2 97.4 17.9 97.6Q16.6 97.8 15.5 98.3Q14.3 98.9 13.9 99.3Q13.4 99.8 13 101Q12.5 102.1 12.3 103.4L12.1 104.8L12.1 104.8Q22.5 105.9 24.9 106.7Q27.4 107.5 29.1 108.4Q30.8 109.3 31.8 110.2Q32.8 111 33.5 112.1Q34.2 113.2 34.6 114.2L35 115.3Z\" fill=\"#6ec6ff\" stroke=\"none\" transform=\"translate(0.8 -2)\"/></g><path d=\"M125.8 115.9Q118.1 115.7 117.9 115.3Q117.6 114.8 117.7 114.2Q117.7 113.6 118.2 111.8Q118.7 109.9 119.9 107.6Q121.1 105.3 122.9 103.4Q124.8 101.5 126.4 100.4Q128 99.4 129.2 98.9Q130.4 98.4 132.3 98Q134.2 97.5 137.5 97.5Q140.8 97.4 142.1 97.6Q143.4 97.8 144.5 98.3Q145.7 98.9 146.1 99.3Q146.6 99.8 147 101Q147.5 102.1 147.7 103.4L147.9 104.8L147.9 104.8Q137.5 105.9 135.1 106.7Q132.6 107.5 130.9 108.4Q129.2 109.3 128.2 110.2Q127.2 111 126.5 112.1Q125.8 113.2 125.4 114.2L125 115.3Z\" fill=\"#4aa4e0\" stroke=\"none\" /><g clip-path=\"url(#overallsClipt)\"><path d=\"M125.8 115.9Q118.1 115.7 117.9 115.3Q117.6 114.8 117.7 114.2Q117.7 113.6 118.2 111.8Q118.7 109.9 119.9 107.6Q121.1 105.3 122.9 103.4Q124.8 101.5 126.4 100.4Q128 99.4 129.2 98.9Q130.4 98.4 132.3 98Q134.2 97.5 137.5 97.5Q140.8 97.4 142.1 97.6Q143.4 97.8 144.5 98.3Q145.7 98.9 146.1 99.3Q146.6 99.8 147 101Q147.5 102.1 147.7 103.4L147.9 104.8L147.9 104.8Q137.5 105.9 135.1 106.7Q132.6 107.5 130.9 108.4Q129.2 109.3 128.2 110.2Q127.2 111 126.5 112.1Q125.8 113.2 125.4 114.2L125 115.3Z\" fill=\"#6ec6ff\" stroke=\"none\" transform=\"translate(-0.8 -2)\"/></g><path d=\"M50.2 121.8 L109.8 121.8 L109.8 126.1 Q105 129.5 94 131.3 Q86 132.2 80 132.6 Q74 132.2 66 131.3 Q55 129.5 50.2 126.1 Z\" fill=\"#93d6ff\" stroke=\"none\" /><path d=\"M52 122.4 L108 122.4 L108 123.6 L52 123.600Z\" fill=\"#b4e2ff\" stroke=\"none\" opacity=\".6\"/><path d=\"M34.2 115.9Q41.9 115.7 42.1 115.3Q42.4 114.8 42.3 114.2Q42.3 113.6 41.8 111.8Q41.3 109.9 40.1 107.6Q38.9 105.3 37.1 103.4Q35.2 101.5 33.6 100.4Q32 99.4 30.8 98.9Q29.6 98.4 27.7 98Q25.8 97.5 22.5 97.5Q19.2 97.4 17.9 97.6Q16.6 97.8 15.5 98.3Q14.3 98.9 13.9 99.3Q13.4 99.8 13 101Q12.5 102.1 12.3 103.4L12.1 104.8\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M125.8 115.9Q118.1 115.7 117.9 115.3Q117.6 114.8 117.7 114.2Q117.7 113.6 118.2 111.8Q118.7 109.9 119.9 107.6Q121.1 105.3 122.9 103.4Q124.8 101.5 126.4 100.4Q128 99.4 129.2 98.9Q130.4 98.4 132.3 98Q134.2 97.5 137.5 97.5Q140.8 97.4 142.1 97.6Q143.4 97.8 144.5 98.3Q145.7 98.9 146.1 99.3Q146.6 99.8 147 101Q147.5 102.1 147.7 103.4L147.9 104.8\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12.1 104.8Q22.5 105.9 24.9 106.7Q27.4 107.5 29.1 108.4Q30.8 109.3 31.8 110.2Q32.8 111 33.5 112.1Q34.2 113.2 34.6 114.2L35 115.3\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M147.9 104.8Q137.5 105.9 135.1 106.7Q132.6 107.5 130.9 108.4Q129.2 109.3 128.2 110.2Q127.2 111 126.5 112.1Q125.8 113.2 125.4 114.2L125 115.3\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M12.3 105.4Q18.7 109.9 21 111.1Q23.3 112.3 27 113.5Q30.8 114.8 33.9 115.5Q37.1 116.2 40.3 116.6Q43.6 116.9 48.2 117Q52.8 117 67 116.8L81.2 116.6\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M147.7 105.4Q141.3 109.9 139 111.1Q136.7 112.3 133 113.5Q129.2 114.8 126.1 115.5Q122.9 116.2 119.7 116.6Q116.4 116.9 111.8 117Q107.2 117 93 116.8L78.8 116.6\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M80.2 139.6Q89.5 139.6 99.8 138.3Q110.2 137.1 116.6 135.7Q122.9 134.3 126 133.3Q129.1 132.3 132.1 131Q135.1 129.6 137.3 128.2Q139.5 126.8 143.9 123Q148.3 119.2 148.6 118.6Q148.8 118.1 149 115.5Q149.3 112.9 149.3 110.9Q149.3 108.9 149.1 106.8L148.8 104.8\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M79.8 139.6Q70.5 139.6 60.2 138.3Q49.8 137.1 43.4 135.7Q37.1 134.3 34 133.3Q30.9 132.3 27.9 131Q24.9 129.6 22.7 128.2Q20.5 126.8 16.1 123Q11.7 119.2 11.4 118.6Q11.2 118.1 11 115.5Q10.7 112.9 10.7 110.9Q10.7 108.9 10.9 106.8L11.2 104.8\" fill=\"none\" stroke=\"#5b4239\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M50.2 121.8L80.8 121.1\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M109.8 121.8L79.2 121.1\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M50.2 121.9Q50.2 122.4 50.2 122.7Q50.2 123 50.2 123.3Q50.2 123.6 50.2 123.9Q50.2 124.1 50.2 124.4Q50.2 124.7 50.2 124.9Q50.2 125.2 50.2 125.4Q50.2 125.6 50.2 125.9L50.2 126.1\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M109.8 121.9Q109.8 122.4 109.8 122.7Q109.8 123 109.8 123.3Q109.8 123.6 109.8 123.9Q109.8 124.1 109.8 124.4Q109.8 124.7 109.8 124.9Q109.8 125.2 109.8 125.4Q109.8 125.6 109.8 125.9L109.8 126.1\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M50 126.4Q53.4 128.3 57.1 129.5Q60.9 130.6 66.1 131.3Q71.3 131.9 75.8 132.3L80.3 132.6\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M110 126.4Q106.6 128.3 102.9 129.5Q99.1 130.6 93.9 131.3Q88.7 131.9 84.2 132.3L79.7 132.6\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M51.3 117.9Q51.3 118.4 51.2 118.6Q51.2 118.9 51.1 119.1L51 119.3\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M108.7 117.9Q108.7 118.4 108.8 118.6Q108.8 118.9 108.9 119.1L109 119.3\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M57.8 117.6Q57.8 118.1 57.8 118.4L57.8 118.6\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M102.2 117.6Q102.2 118.1 102.2 118.4L102.2 118.6\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M60.5 117.7Q60.5 118.1 60.5 118.4L60.5 118.6\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M99.5 117.7Q99.5 118.1 99.5 118.4L99.5 118.6\" fill=\"none\" stroke=\"#069bff\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M130.8 98.6Q132.8 99.8 134.5 101.7Q136.3 103.6 136.6 104.1Q136.9 104.6 136.9 105Q136.9 105.4 136.5 105.7Q136.2 106.1 134.4 106.6Q132.7 107.2 132.2 107Q131.7 106.8 130.8 105.8Q130 104.9 128.7 102.8Q127.4 100.7 127.5 100.3Q127.6 99.9 128 99.7Q128.4 99.4 129.6 99L130.8 98.6Z\" fill=\"#ffd166\" stroke=\"none\" /><path d=\"M130.8 98.6Q132.8 99.8 134.5 101.7Q136.3 103.6 136.6 104.1Q136.9 104.6 136.9 105Q136.9 105.4 136.5 105.7Q136.2 106.1 134.4 106.6Q132.7 107.2 132.2 107Q131.7 106.8 130.8 105.8Q130 104.9 128.7 102.8Q127.4 100.7 127.5 100.3Q127.6 99.9 128 99.7Q128.4 99.4 129.6 99L130.8 98.6Z\" fill=\"none\" stroke=\"#d9a63a\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M29.2 98.6Q27.2 99.8 25.5 101.7Q23.7 103.6 23.4 104.1Q23.1 104.6 23.1 105Q23.1 105.4 23.5 105.7Q23.8 106.1 25.6 106.6Q27.3 107.2 27.8 107Q28.3 106.8 29.2 105.8Q30 104.9 31.3 102.8Q32.6 100.7 32.5 100.3Q32.4 99.9 32 99.7Q31.6 99.4 30.4 99L29.2 98.6Z\" fill=\"#ffd166\" stroke=\"none\" /><path d=\"M29.2 98.6Q27.2 99.8 25.5 101.7Q23.7 103.6 23.4 104.1Q23.1 104.6 23.1 105Q23.1 105.4 23.5 105.7Q23.8 106.1 25.6 106.6Q27.3 107.2 27.8 107Q28.3 106.8 29.2 105.8Q30 104.9 31.3 102.8Q32.6 100.7 32.5 100.3Q32.4 99.9 32 99.7Q31.6 99.4 30.4 99L29.2 98.6Z\" fill=\"none\" stroke=\"#d9a63a\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><circle cx=\"121.4\" cy=\"115.5\" r=\"2.1\" fill=\"#ffd166\" stroke=\"#d9a63a\" stroke-width=\"1.1\"/><circle cx=\"38.6\" cy=\"115.5\" r=\"2.1\" fill=\"#ffd166\" stroke=\"#d9a63a\" stroke-width=\"1.1\"/><path d=\"M96.4 128 c-3 -2.2 -3.6 -3.8 -2.7 -4.7 c.9 -.8 2.1 -.2 2.7 .9 c.6 -1.1 1.8 -1.7 2.7 -.9 c.9 .9 .3 2.5 -2.7 4.7Z\" fill=\"#ff8fb1\" stroke=\"none\" /></g>"
    },
    // ---- build 759: more outfits, the same cut as the dresses ----
    {
      id: 'picnicdress', slot: 'body', label: 'Picnic dress', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['who packed the snacks?', 'checked and ready!', 'picnic time!'],
      // red gingham with a cream ruffle hem and a red bow
      svg: frock('picnicdress', FR_V, '#fff6ea', frRuffle('#fff6ea', '#ecd6bc'),
        frStripes(10, 150, 10, 5, '#e8545f', .5) + frBands([108, 116, 124, 132], 4, '#e8545f', .5),
        '<path class="fr-mark" stroke="#fff6ea" stroke-width="2" d="M17 107.6 Q46 109.2 65.6 112.8 L80 123 L94.4 112.8 Q114 109.2 143 107.6"/>' + frBow(80, 122, '#e8545f'))
    },
    {
      id: 'sailordress', slot: 'body', label: 'Sailor dress', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['ahoy!', 'anchors aweigh!', 'all aboard the snack boat'],
      // navy with a white sailor collar, a red knot and a white ruffle hem
      svg: frock('sailordress', FR_V, '#5878b8', frRuffle('#fffaf2', '#c9d6ee'),
        '<path class="fr-mark" stroke="#fffaf2" stroke-width="1.6" d="M14.4 112.6 L20.4 118 L27.6 122.6 L37.4 126.6 L49.6 129.6 L64 131.4 L80 132 L96 131.4 L110.4 129.6 L122.6 126.6 L132.4 122.6 L139.6 118 L145.6 112.6"/>',
        frBoth('<path class="fr-part" fill="#fffaf2" d="M80 122.6 L62 123 Q47 121.6 44.6 107.2 L66 111.4 Z"/><path class="fr-mark" stroke="#5878b8" stroke-width="1.3" d="M74.6 119.8 L62.6 120 Q51 118.6 48.4 110.4"/>') +
        '<path class="fr-thin" fill="#e8545f" d="M80 123 l-3.4 7.4 l3.4 -1.6 l3.4 1.6 Z"/>' + frBow(80, 122.6, '#e8545f'))
    },
    {
      id: 'raincoat', slot: 'body', label: 'Raincoat', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['puddle time!', 'drip drop!', 'bring on the rain'],
      // a yellow raincoat: collar, a button flap, two pockets and a wide hem
      svg: frock('raincoat', FR_ROUND, '#ffd34d', frHem('#ffd34d', 5, 1.08),
        '<path class="fr-mark" stroke="#ffe58f" stroke-width="2.2" d="M24 117 Q28 123 36 127"/>',
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.2" d="M80 119 V140"/>' +
        frBoth('<path class="fr-part" fill="#ffe17a" d="M80 113.4 Q62 112.6 45 108.6 Q43.4 113.6 46.6 117.4 Q62 120.6 77 120.4 Z"/>' +
          '<path class="fr-thin" fill="#ffc533" d="M42 123.4 Q51 126.6 61 127.6 L60.6 131.4 Q50.6 130.4 41.6 127.2 Z"/>') +
        '<circle class="fr-thin" fill="#fff6ea" cx="84.6" cy="125" r="1.7"/><circle class="fr-thin" fill="#fff6ea" cx="84.6" cy="131.6" r="1.7"/>')
    },
    {
      id: 'sweater', slot: 'body', label: 'Cosy sweater', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['so cosy!', 'knitted with love', 'sweater weather!'],
      // a peach knit with two cream stripes that follow the tummy, a rolled collar and a cream hem
      svg: frock('sweater', FR_ROUND, '#f2a48c', frHem('#fff6ea', 4.4, 1.02),
        '<path class="fr-mark" stroke="#fff6ea" stroke-width="3.2" d="M6 108 Q80 138 154 108 M6 114.4 Q80 144.4 154 114.4"/>' +
        '<path class="fr-mark" stroke="#f7bfae" stroke-width="2" d="M22 118 Q25 122.6 31 126"/>',
        '<g clip-path="url(#bodyClip)"><path class="fr-part" fill="#fff6ea" d="M12 103.4 Q80 115.6 148 103.4 L148 109.6 Q80 121.8 12 109.6 Z"/>' +
        '<path class="fr-mark" stroke="#e6d3bd" stroke-width="1.2" d="M26 107.3 v2.8 M38 108.8 v2.8 M50 109.9 v2.8 M62 110.7 v2.8 M74 111.1 v2.8 M86 111.1 v2.8 M98 110.7 v2.8 M110 109.9 v2.8 M122 108.8 v2.8 M134 107.3 v2.8"/></g>')
    },
    {
      id: 'tuxedo', slot: 'body', label: 'Tuxedo', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['very dapper!', 'table for one, please', 'the name is Fumu'],
      // a dark jacket with lapels, a white shirt front, a black bow and a pocket square
      svg: frock('tuxedo', FR_ROUND, '#4a4352', '',
        '<path fill="#fffaf2" d="M58 104 H102 L80 137 Z"/><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="2" d="M80 123.6 h.1 M80 129 h.1"/>',
        frBoth('<path class="fr-part" fill="#625a6c" d="M57.4 110 L80 135.6 L71.6 120.6 L76.6 118.4 L66.4 111.2 Z"/>') +
        '<path class="fr-thin" fill="#fffaf2" d="M103 119.6 l5.6 -1.2 l-.6 3.6 Z"/>' + frBow(80, 117, '#3a3442'))
    },
    {
      id: 'pyjamas', slot: 'body', label: 'Star pyjamas', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['bedtime already?', 'so sleepy…', 'pillow fight!'],
      // soft blue pyjamas with yellow stars, white piping and buttons
      svg: frock('pyjamas', FR_V, '#a9c8f0', '',
        '<path fill="#ffe9a3" d="' + [[26, 114], [41, 123], [56, 117], [61, 130], [101, 129], [104, 117], [120, 124], [135, 114], [86, 131]].map(function (p, i) { return starPath(p[0], p[1], i % 2 ? 2.4 : 3, i % 2 ? 1.1 : 1.4); }).join(' ') + '"/>',
        '<path class="fr-mark" stroke="#fffaf2" stroke-width="1.8" d="M17 107.8 Q46 109.4 65.4 113 L80 123.4 L94.6 113 Q114 109.4 143 107.8"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.1" d="M80 121.6 V135"/>' +
        '<circle class="fr-thin" fill="#fffaf2" cx="76" cy="126.4" r="1.6"/><circle class="fr-thin" fill="#fffaf2" cx="76" cy="132" r="1.6"/>')
    },
    // ---- build 762: six more outfits ----
    {
      id: 'aloha', slot: 'body', label: 'Aloha shirt', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['aloha!', 'holiday mode: on', 'where is my coconut?'],
      // a teal holiday shirt with cream and pink flowers, a pointed collar and buttons
      svg: frock('aloha', FR_V, '#3fb5a8', '',
        '<path class="fr-mark" stroke="#2f9c90" stroke-width="1.6" d="M30 110 q3 3 1 7 M52 122 q4 1 5 5 M124 112 q-4 2 -3 6 M108 124 q-1 4 -5 5 M70 126 q3 2 2 6"/>' +
        [[25, 115, 0], [42, 124, 1], [58, 117.6, 1], [64, 129.6, 0], [97, 130, 1], [103, 118, 0], [119, 125, 1], [136, 114.6, 0]].map(function (p) { return frFlower(p[0], p[1], p[2] ? '#ffb3c6' : '#fff6ea'); }).join(''),
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.1" d="M80 121.6 V135"/>' +
        frBoth('<path class="fr-part" fill="#63cabc" d="M80 122 L66 111.4 L53 109.2 L60.4 120.8 Z"/>') +
        '<circle class="fr-thin" fill="#fff6ea" cx="83.6" cy="126.4" r="1.5"/><circle class="fr-thin" fill="#fff6ea" cx="83.6" cy="131.6" r="1.5"/>')
    },
    {
      id: 'beesuit', slot: 'body', label: 'Bee suit', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['bzzz bzzz!', 'bee-have yourself', 'un-bee-lievably cute'],
      // yellow and brown stripes that follow the tummy, a fluffy cream collar, two little wings and a tiny stinger
      svg: frock('beesuit', FR_ROUND, '#ffd34d', '<path class="fr-part" fill="#5a4038" d="M77 139 L80 144.6 L83 139 Z"/>' +
        frBoth('<g transform="rotate(32 12 104)"><ellipse class="fr-thin" fill="#e6f6ff" cx="3" cy="104" rx="10" ry="5.4"/><path class="fr-mark" stroke="#b9dcee" stroke-width="1" d="M-3 104 H8"/></g>'),
        '<path class="fr-mark" stroke="#5a4038" stroke-width="5" d="M4 108.6 Q80 141 156 108.6 M4 119.6 Q80 152 156 119.6"/>' +
        '<path class="fr-mark" stroke="#ffe58f" stroke-width="1.8" d="M22 116.4 Q24 119 27.4 121.2"/>',
        '<g clip-path="url(#bodyClip)"><path class="fr-part" fill="#fff6ea" d="M12 103.4 Q80 115.6 148 103.4 L148 109.6 Q80 121.8 12 109.6 Z"/></g>')
    },
    {
      id: 'kimono', slot: 'body', label: 'Blossom kimono', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['so graceful!', 'cherry blossom season', 'tea first, snacks after'],
      // a pink kimono with white blossoms, a crossed cream collar and a plum sash tied with a bow
      svg: frock('kimono', FR_V, '#f7b9cb', '',
        [[24, 114], [40, 119.6], [56, 116.6], [104, 116.6], [121, 119.4], [137, 113.6]].map(function (p) { return frFlower(p[0], p[1], '#fffaf2', '#f08aa6'); }).join('') +
        '<path class="fr-mark" stroke="#8d6fc0" stroke-width="6.4" d="M4 114.8 Q80 147.2 156 114.8"/>' +
        '<path class="fr-mark" stroke="#a98ad6" stroke-width="1.2" d="M4 113.2 Q80 145.6 156 113.2"/>',
        '<path class="fr-part" fill="#fffaf2" d="M144 106.2 Q114 107.8 94 111.4 L80.4 121 L82.6 124.6 L95.4 115.2 Q114 111.8 144.8 110.6 Z"/>' +
        '<path class="fr-part" fill="#fffaf2" d="M16 106.2 Q46 107.8 66 111.4 L85 124.8 L82.4 128 L64.6 115.2 Q46 111.8 15.2 110.6 Z"/>' +
        '<g transform="translate(80 131) scale(1.5 1.35)">' + frBow(0, 0, '#b79be0') + '</g>')
    },
    {
      id: 'jersey', slot: 'body', label: 'Football shirt', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['goooal!', 'hup hup hup!', 'pass the snacks!'],
      // an orange football shirt: dark collar with a white line, white side panels and a white number 10
      svg: frock('jersey', FR_V, '#ff8f33', '',
        frBoth('<path fill="#fffaf2" d="M10 104 H27 L33 134 H10 Z"/><path class="fr-mark" stroke="#3a3442" stroke-width="1.3" d="M27.6 107 L33 130"/>'),
        '<path class="fr-mark" stroke="#3a3442" stroke-width="3.4" d="M17.4 107.6 Q46 109.2 65.4 112.9 L80 123.2 L94.6 112.9 Q114 109.2 142.6 107.6"/>' +
        '<path class="fr-mark" stroke="#fffaf2" stroke-width="1" d="M17.4 107.6 Q46 109.2 65.4 112.9 L80 123.2 L94.6 112.9 Q114 109.2 142.6 107.6"/>' +
        '<path class="fr-mark" stroke="#fffaf2" stroke-width="2.1" d="M74.4 127.4 L76.6 125.8 V132.6"/>' +
        '<ellipse class="fr-mark" stroke="#fffaf2" stroke-width="2.1" cx="83.2" cy="129.2" rx="2.5" ry="3.4"/>')
    },
    {
      id: 'denimjacket', slot: 'body', label: 'Denim jacket', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['effortlessly cool', 'pockets for crumbs', 'vintage, obviously'],
      // a blue denim jacket: collar, gold stitching, two flap pockets with buttons and a waistband
      svg: frock('denimjacket', FR_ROUND, '#6f9bd8', frHem('#5d88c6', 4, 1.04),
        '<path class="fr-mark" stroke="#8fb4e6" stroke-width="2.4" d="M23 117 Q26.6 122 33 125.6 M131 124 q3 -2 5 -5"/>',
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.2" d="M80 119 V139.6"/>' +
        '<path class="fr-mark" stroke="#f3d08a" stroke-width=".9" stroke-dasharray="1.6 1.3" d="M77.6 121 V135 M82.4 121 V135"/>' +
        frBoth('<path class="fr-part" fill="#8fb4e6" d="M80 113.4 Q62 112.6 45 108.6 Q43.4 113.6 46.6 117.4 Q62 120.6 77 120.4 Z"/>' +
          '<path class="fr-thin" fill="#7fa8e0" d="M46 122.6 Q54 125.4 62.6 126.2 L62 131.6 Q57.6 133.6 53.4 130.4 Q48.6 130.6 45.6 126.8 Z"/>' +
          '<path class="fr-mark" stroke="#f3d08a" stroke-width=".9" stroke-dasharray="1.6 1.3" d="M46.4 124.8 Q54 127.4 62.2 128.2"/>' +
          '<circle class="fr-thin" fill="#f6c445" cx="54" cy="127.4" r="1.2"/>') +
        '<circle class="fr-thin" fill="#f6c445" cx="80" cy="137.6" r="1.4"/>')
    },
    {
      id: 'duckfloat', slot: 'body', label: 'Duck floatie', layer: 'body', icon: '4 100 152 46',
      lines: ['quack!', 'cannonball!', 'I can totally swim'],
      // a yellow swim ring round the tummy with a little duck's head at the front
      svg: '<g class="cl fr-duckfloat">' +
        '<path class="fr-part" fill="#ffd95a" stroke-width="1.8" d="M12 106.6 Q80 123 148 106.6 C157.6 108.6 157.6 123.6 148.6 127.6 Q80 152.4 11.4 127.6 C2.4 123.6 2.4 108.6 12 106.6 Z"/>' +
        '<path class="fr-mark" stroke="#f2b93a" stroke-width="1.4" d="M36 113.4 Q33 124 37.6 134.6 M124 113.4 Q127 124 122.4 134.6"/>' +
        '<path class="fr-mark" stroke="#fff3bf" stroke-width="2.6" d="M11 113.6 Q11.6 118.6 16 122.4 M46 119.6 Q54 122.4 62 123.4"/>' +
        '<circle class="fr-part" fill="#ffe27a" cx="80" cy="126.4" r="9"/>' +
        '<path class="fr-thin" fill="#ff9d3c" d="M74.2 128.6 Q80 126.2 85.8 128.6 Q84.8 132.6 80 132.6 Q75.2 132.6 74.2 128.6 Z"/>' +
        '<circle fill="var(--pet-ink)" cx="75.8" cy="124.6" r="1.2"/><circle fill="var(--pet-ink)" cx="84.2" cy="124.6" r="1.2"/>' +
        '<path class="fr-mark" stroke="#fff6cf" stroke-width="1.5" d="M74.2 121 Q76 119.2 78.6 119"/>' +
        '</g>'
    },
    {
      id: 'hardhat', slot: 'hat', label: 'Hard hat',
      lines: ['safety first!', 'let\'s build a snack fort!', 'construction crew!'],
      svg: '<g transform="rotate(-5 80 40)" class="hat-hard">' +
        '<path class="hard-dome" d="M55 41 C55 15 105 15 105 41 Z"/>' +
        '<path class="hard-ridge" d="M74 41 V21 Q80 17 86 21 V41"/>' +
        '<path class="hard-shine" d="M63.5 34 Q65 28.5 69.5 25.5"/>' +
        '<path class="hard-brim" d="M48 41 Q80 34 112 41 Q113 46 108 46 Q80 41 52 46 Q47 46 48 41 Z"/>' +
        '<circle class="hard-sticker" cx="95" cy="31" r="4.2"/>' +
        '<path class="hard-sticker-face" d="M93.3 30.2 v.1 M96.7 30.2 v.1 M93.4 32.6 Q95 34 96.6 32.6"/>' +
        '</g>'
    },
    {
      id: 'bandana', slot: 'hat', snug: true, label: 'Bandana',
      lines: ['ready for adventure!', 'so cool, so comfy!', 'tied it myself!'],
      svg: '<g class="hat-bandana">' +
        // hugs the top of the head down to the forehead, with a knot on the side
        '<path class="bandana-cloth" d="M124 57 C123.2 55.8 121.2 51.7 119.5 49.6 C117.8 47.5 115.7 45.8 113.6 44.2 C111.5 42.6 109.3 41.1 106.8 39.8 C104.3 38.5 101.6 37.4 98.8 36.5 C96.0 35.6 93.0 34.9 89.9 34.4 C86.8 33.9 83.3 33.6 80 33.6 C76.7 33.6 73.2 33.9 70.1 34.4 C67.0 34.9 64.0 35.6 61.2 36.5 C58.4 37.4 55.7 38.5 53.2 39.8 C50.7 41.1 48.5 42.6 46.4 44.2 C44.3 45.8 42.2 47.5 40.5 49.6 C38.8 51.7 36.8 55.8 36 57 C60 60 100 60 124 57 Z"/>' +
        '<path class="bandana-edge" d="M38 56 C60 58.6 100 58.6 122 56"/>' +
        '<circle class="bandana-dot" cx="64" cy="41" r="2"/><circle class="bandana-dot" cx="80" cy="37.5" r="2"/>' +
        '<circle class="bandana-dot" cx="96" cy="41" r="2"/><circle class="bandana-dot" cx="72" cy="49" r="1.6"/>' +
        '<circle class="bandana-dot" cx="88" cy="49" r="1.6"/><circle class="bandana-dot" cx="54" cy="50" r="1.6"/><circle class="bandana-dot" cx="106" cy="50" r="1.6"/>' +
        '<path class="bandana-cloth" d="M123 55 L134 50 L131 59 Z"/>' +
        '<path class="bandana-cloth" d="M123 56 L132 65 L124.5 66 Z"/>' +
        '<circle class="bandana-cloth" cx="123" cy="56" r="3.6"/>' +
        '</g>'
    },
    {
      id: 'headphones', slot: 'hat', snug: true, label: 'Head\u00ADphones', icon: '14 24 132 60',
      lines: ['my jam!', 'turn it up!', '♪ shopping beats ♪'],
      svg: phones('')
    },
    {
      id: 'chefhat', slot: 'hat', snug: true, label: 'Chef hat', icon: '40 -4 80 56',
      lines: ['oui, chef!', 'what are we cooking?', 'taste test time!'],
      svg: '<g transform="rotate(-5 80 36)" class="hat-chef">' +
        '<path class="chef-puff" d="M60 31 C47 31 45 13 58 12 C58 1 73 -3 80 5 C87 -3 102 1 102 12 C115 13 113 31 100 31 Z"/>' +
        '<path class="chef-fold" d="M70 14 C70 20 71 25 72 30 M90 14 C90 20 89 25 88 30"/>' +
        '<path class="chef-shine" d="M55 18 Q56 13.5 60 12.5"/>' +
        '<path class="chef-band" d="M57 44 Q80 36 103 44 L101 29 Q80 25.5 59 29 Z"/>' +
        '<path class="chef-pleat" d="M66 30.5 V40 M73 29.5 V38.6 M80 29 V38 M87 29.5 V38.6 M94 30.5 V40"/>' +
        '</g>'
    },
    {
      id: 'knight', slot: 'hat', snug: true, label: 'Knight helmet', icon: '24 -2 112 70',
      lines: ['for the snacks!', 'I shall guard the fridge', 'brave and shiny!'],
      svg: '<g class="hat-knight">' +
        '<path class="knight-plume" d="M80 30 C77 15 89 3 104 5 C98 9 95 15 95 22 C93 26 88 29 80 30 Z"/>' +
        '<path class="knight-plume-line" d="M84 24 C87 17 92 12 99 8.5 M88 26 C91 21 95 16 99 13"/>' +
        '<path class="knight-dome" d="M30 62 C30 40 52 29 80 29 C108 29 130 40 130 62 Z"/>' +
        '<path class="knight-ridge" d="M80 29.5 V58"/>' +
        '<path class="knight-shine" d="M42 47 C46 40 53 35.5 61 33.5"/>' +
        '<path class="knight-visor" d="M58 40 C64 33.5 96 33.5 102 40 L100 47 C94 42.5 66 42.5 60 47 Z"/>' +
        '<path class="knight-slit" d="M66 41.5 H74 M86 41.5 H94"/>' +
        '<path class="knight-band" d="M31 58 Q80 49 129 58 Q132.5 61.6 129.5 65.6 Q80 56.6 30.5 65.6 Q27.5 61.6 31 58 Z"/>' +
        '<circle class="knight-rivet" cx="39" cy="60" r="1.6"/><circle class="knight-rivet" cx="59" cy="56.6" r="1.6"/>' +
        '<circle class="knight-rivet" cx="80" cy="55.5" r="1.6"/><circle class="knight-rivet" cx="101" cy="56.6" r="1.6"/>' +
        '<circle class="knight-rivet" cx="121" cy="60" r="1.6"/>' +
        '</g>'
    },
    {
      id: 'beret', slot: 'hat', snug: true, label: 'Strawberry beret', icon: '24 8 112 58',
      lines: ['berry chic!', 'très sweet!', 'ooh la la!'],
      svg: '<g class="hat-beret"><g transform="rotate(-4 80 44)">' +
        // the band is drawn first and its top edge tucks under the beret, so the two are joined
        '<path class="beret-band" d="M39 46.5 Q80 52 121 46.5 Q123.4 52 124.3 57.7 Q80 67 35.7 57.7 Q36.6 52 39 46.5 Z"/>' +
        '<path class="beret-top" d="M32 48 C30 30 54 25 80 26 C108 27 130 34 128 49 C112 55 50 56 32 48 Z"/>' +
        '<path class="beret-shine" d="M44 38 C50 32 60 29.6 70 29"/>' +
        '<path class="beret-seed" d="M52 40 l1.6 3.6 l-1.6 .6 l-1.6 -.6 Z M70 46 l1.6 3.6 l-1.6 .6 l-1.6 -.6 Z M92 41 l1.6 3.6 l-1.6 .6 l-1.6 -.6 Z M110 45 l1.6 3.6 l-1.6 .6 l-1.6 -.6 Z M80 38 l1.6 3.6 l-1.6 .6 l-1.6 -.6 Z M100 34 l1.6 3.4 l-1.6 .6 l-1.6 -.6 Z M62 34 l1.6 3.4 l-1.6 .6 l-1.6 -.6 Z"/>' +
        '<path class="beret-leaf" d="M82 27 C76 24 70 25 69 29 C74 30 78 29.6 82 27.8 C80 22 85 19 89 22 C88 25 86 27 84 28 C90 26 95 28 95 32 C91 33 86 31 83.4 29 Z"/>' +
        '<path class="beret-stem" d="M83 28 C83.4 24 84 22 85.4 20"/>' +
        '</g></g>'
    },
    {
      id: 'bananapeel', slot: 'hat', snug: true, label: 'Banana peel', icon: '62 -2 84 58',
      lines: ['slippery when worn!', 'a-peeling, right?', 'going bananas!'],
      svg: '<g class="hat-banana" transform="translate(24 4) translate(80 40) rotate(34) scale(.6) translate(-80 -40)">' +
        // the strips share one outline (drawn wide underneath, then the fills on top), so the peel is one piece
        '<g class="peel-out"><path d="M76 42 C62 28 40 32 32 54 C44 56 60 51 72 47 Z"/><path d="M84 42 C98 28 120 32 128 54 C116 56 100 51 88 47 Z"/><path d="M71 44 C67 26 74 14 80 8 C86 14 93 26 89 44 C85 47 75 47 71 44 Z"/><ellipse cx="80" cy="45" rx="11" ry="4.6"/></g>' +
        '<g class="peel-fill"><path d="M76 42 C62 28 40 32 32 54 C44 56 60 51 72 47 Z"/><path d="M84 42 C98 28 120 32 128 54 C116 56 100 51 88 47 Z"/><path d="M71 44 C67 26 74 14 80 8 C86 14 93 26 89 44 C85 47 75 47 71 44 Z"/><ellipse cx="80" cy="45" rx="11" ry="4.6"/></g>' +
        '<path class="peel-line" d="M80 14 V40 M66 36 C58 36 48 41 40 50 M94 36 C102 36 112 41 120 50"/>' +
        '<path class="peel-tip" d="M77.4 12 C77.6 8 78.6 6 80 5 C81.4 6 82.4 8 82.6 12 Z"/>' +
        '<circle class="peel-spot" cx="45" cy="47" r="1.2"/><circle class="peel-spot" cx="115" cy="47" r="1.2"/><circle class="peel-spot" cx="76" cy="28" r="1.1"/>' +
        '</g>'
    },
    {
      id: 'trashlid', slot: 'hat', snug: true, label: 'Trash can lid', icon: '20 14 120 52',
      lines: ['one man\'s trash!', 'clang clang!', 'raccoon approved'],
      svg: '<g class="hat-lid" transform="rotate(-5 80 44)">' +
        '<ellipse class="lid-rim" cx="80" cy="47" rx="47" ry="6.4"/>' +
        '<path class="lid-top" d="M36 46 C37 36 56 30 80 30 C104 30 123 36 124 46 C110 50 50 50 36 46 Z"/>' +
        // a galvanised lid like a real metal bin: stepped rings round the dome (a dark groove with a bright edge under it)
        // and a flat strap handle riveted on with two tabs
        '<path class="lid-ring" d="M39.6 44.2 C54 48.6 106 48.6 120.4 44.2 M49 39.6 C61 43.6 99 43.6 111 39.6 M60 35.4 C68 38.2 92 38.2 100 35.4"/>' +
        '<path class="lid-ring-hi" d="M40.6 45.8 C55 50 105 50 119.4 45.8 M50 41.2 C62 45 98 45 110 41.2 M61 37 C69 39.6 91 39.6 99 37"/>' +
        '<path class="lid-shine" d="M44 39.4 C48 35 55 32.6 63 31.8"/>' +
        '<path class="lid-handle" d="M68 35 C68 28 69.6 25.6 74.6 25.6 H85.4 C90.4 25.6 92 28 92 35"/><path class="lid-handle-in" d="M68 35 C68 28 69.6 25.6 74.6 25.6 H85.4 C90.4 25.6 92 28 92 35"/>' +
        '<rect class="lid-tab" x="63.4" y="33.4" width="8.4" height="3.6" rx="1.2"/><rect class="lid-tab" x="88.2" y="33.4" width="8.4" height="3.6" rx="1.2"/>' +
        '<circle class="lid-rivet" cx="65.6" cy="35.2" r=".8"/><circle class="lid-rivet" cx="94.4" cy="35.2" r=".8"/>' +
        '</g>'
    },
    {
      id: 'clownwig', slot: 'hat', wig: true, snug: true, label: 'Clown wig', icon: '8 8 144 80',
      lines: ['honk honk!', 'send in the clowns!', 'big top energy!'],
      svg: '<g class="hat-wig">' +
        '<g class="wig-out"><circle cx="27.1" cy="83.6" r="13"/><circle cx="25.1" cy="69.6" r="13"/><circle cx="29.2" cy="55.9" r="13"/><circle cx="39" cy="44" r="13"/><circle cx="53.4" cy="35.2" r="13"/><circle cx="70.8" cy="30.6" r="13"/><circle cx="89.2" cy="30.6" r="13"/><circle cx="106.6" cy="35.2" r="13"/><circle cx="121" cy="44" r="13"/><circle cx="130.8" cy="55.9" r="13"/><circle cx="134.9" cy="69.6" r="13"/><circle cx="132.9" cy="83.6" r="13"/><circle cx="34.3" cy="75.7" r="9.5"/><circle cx="35.2" cy="64.6" r="9.5"/><circle cx="41.1" cy="54.4" r="9.5"/><circle cx="51.3" cy="46.2" r="9.5"/><circle cx="64.8" cy="40.8" r="9.5"/><circle cx="80" cy="39" r="9.5"/><circle cx="95.2" cy="40.8" r="9.5"/><circle cx="108.7" cy="46.2" r="9.5"/><circle cx="118.9" cy="54.4" r="9.5"/><circle cx="124.8" cy="64.6" r="9.5"/><circle cx="125.7" cy="75.7" r="9.5"/></g>' +
        '<circle class="wig-r" cx="27.1" cy="83.6" r="13"/><circle class="wig-r" cx="25.1" cy="69.6" r="13"/><circle class="wig-o" cx="29.2" cy="55.9" r="13"/><circle class="wig-o" cx="39" cy="44" r="13"/><circle class="wig-y" cx="53.4" cy="35.2" r="13"/><circle class="wig-y" cx="70.8" cy="30.6" r="13"/><circle class="wig-g" cx="89.2" cy="30.6" r="13"/><circle class="wig-g" cx="106.6" cy="35.2" r="13"/><circle class="wig-b" cx="121" cy="44" r="13"/><circle class="wig-b" cx="130.8" cy="55.9" r="13"/><circle class="wig-p" cx="134.9" cy="69.6" r="13"/><circle class="wig-p" cx="132.9" cy="83.6" r="13"/><circle class="wig-r" cx="34.3" cy="75.7" r="9.5"/><circle class="wig-r" cx="35.2" cy="64.6" r="9.5"/><circle class="wig-o" cx="41.1" cy="54.4" r="9.5"/><circle class="wig-o" cx="51.3" cy="46.2" r="9.5"/><circle class="wig-y" cx="64.8" cy="40.8" r="9.5"/><circle class="wig-y" cx="80" cy="39" r="9.5"/><circle class="wig-g" cx="95.2" cy="40.8" r="9.5"/><circle class="wig-g" cx="108.7" cy="46.2" r="9.5"/><circle class="wig-b" cx="118.9" cy="54.4" r="9.5"/><circle class="wig-b" cx="124.8" cy="64.6" r="9.5"/><circle class="wig-p" cx="125.7" cy="75.7" r="9.5"/>' +
        '</g>'
    },
    {
      id: 'jestercap', slot: 'hat', snug: true, label: 'Jester cap', icon: '18 2 124 58',
      lines: ['jingle jingle!', 'the royal fool!', 'jest for you!'],
      svg: '<g class="hat-jester">' +
        '<path class="jester-purple" d="M80 45 C80 30 90 20 102 20 C112 20 120 32 125.4 46 C120.6 43 116.4 43 113 46 Z"/>' +
        '<path class="jester-red" d="M66 45 C66 34 66 22 58 21 C50 20 44 28 40 33 C36 37 31 41 27 44 C34 44.4 42 45 48 46 Z"/>' +
        '<path class="jester-gold" d="M63 45 C61 30 66 12 78 9 C88 7 96 9 100.6 14 C94.6 13 90.4 14.4 88.4 18.4 C86.4 24 86.4 34 86.6 45 Z"/>' +
        '<path class="jester-brim" d="M45 44 Q80 37.6 115 44 L114 52.6 Q80 46.4 46 52.6 Z"/>' +
        '<path class="jester-brim-hi" d="M48 45.6 Q80 40.4 112 45.6"/>' +
        '<circle class="jester-pom" cx="26.4" cy="44.4" r="4"/><circle class="jester-pom" cx="101.6" cy="14.6" r="4"/><circle class="jester-pom" cx="126.2" cy="47.4" r="4"/>' +
        '</g>'
    },
    {
      id: 'cowboyhat', slot: 'hat', snug: true, label: 'Cowboy hat', icon: '14 10 132 50',
      lines: ['yeehaw!', 'howdy, partner!', 'giddy up!'],
      svg: '<g class="hat-cowboy">' +
        '<path class="cowboy-crown" d="M52 46 C50 31 54 18 64 18 C70 18 74 22.4 80 22.4 C86 22.4 90 18 96 18 C106 18 110 31 108 46 C96 48 64 48 52 46 Z"/>' +
        '<path class="cowboy-band" d="M51.6 38 C64 40.6 96 40.6 108.4 38 L108.2 45 C96 47.6 64 47.6 51.8 45 Z"/>' +
        '<path class="cowboy-crease" d="M80 23.4 V33 M66 21 C64 26 63.6 31 64 35"/>' +
        '<path class="cowboy-brim" d="M21 44 C30 54 130 54 139 44 C143 39.6 141 35.6 135.6 37.6 C122 46 38 46 24.4 37.6 C19 35.6 17 39.6 21 44 Z"/>' +
        '<path class="cowboy-stitch" d="M30 46.4 C50 51.4 110 51.4 130 46.4"/>' +
        '</g>'
    },
    {
      id: 'sidecap', slot: 'hat', snug: true, label: 'Orange cap', icon: '40 12 106 42',
      lines: ['hup Holland hup!', 'oranje boven!', 'lekker bezig!', 'gezellig!'],
      svg: '<g class="hat-sidecap">' +
        '<path class="side-bill" d="M106 40 C118 37 134 38.6 142 45 C135 50 118 50.4 104 47.6 Z"/>' +
        '<path class="side-bill-line" d="M110 42 C121 41 132 42 138 45"/>' +
        '<path class="side-dome" d="M48 47 C47 28 62 17 80 17 C98 17 113 28 112 47 C96 50 64 50 48 47 Z"/>' +
        '<path class="side-seam" d="M80 17.6 C72 26 68 36 67 48.6 M80 17.6 C88 26 92 36 93 48.6"/>' +
        '<path class="side-band" d="M48.4 43 C64 46.4 96 46.4 111.6 43 L112 47 C96 50 64 50 48 47 Z"/>' +
        '<circle class="side-button" cx="80" cy="17.6" r="2.6"/>' +
        // a little Dutch flag patch on the side
        '<g transform="rotate(-14 59 34)"><path class="flag-red" d="M52 29.6 H66 V33.4 H52 Z"/><path class="flag-white" d="M52 33.4 H66 V37.2 H52 Z"/>' +
        '<path class="flag-blue" d="M52 37.2 H66 V41 H52 Z"/><rect class="flag-edge" x="52" y="29.6" width="14" height="11.4" rx="1.6"/></g>' +
        '</g>'
    },
    // ---- build 757: more everyday hats ----
    {
      id: 'beanie', slot: 'hat', snug: true, label: 'Pom beanie', icon: '28 4 104 62',
      lines: ['snug as a bug!', 'pom pom!', 'knitted with love'],
      svg: '<g class="hat-beanie" transform="rotate(-4 80 44)">' +
        '<circle class="beanie-pom" cx="80" cy="17" r="8.4"/>' +
        '<path class="beanie-pom-line" d="M75.4 14 q1.6 -2.4 4 -2.6 M83 19.6 q2 -.6 2.6 -2.6 M76 20.4 q1.4 1.2 3 1"/>' +
        '<path class="beanie-dome" d="M38 53 C38 33 56 23 80 23 C104 23 122 33 122 53 Z"/>' +
        '<path class="beanie-rib" d="M63.6 28.6 C59 35 57 42 57 50 M80 26.4 V48 M96.4 28.6 C101 35 103 42 103 50 M50.6 35 C47 40 45.6 45 45.4 51 M109.4 35 C113 40 114.4 45 114.6 51"/>' +
        '<path class="beanie-shine" d="M46 39 C50 32.6 56 28.6 63 26.8"/>' +
        '<path class="beanie-cuff" d="M35 47.6 Q80 39 125 47.6 Q128 54 126 60.6 Q80 52 34 60.6 Q32 54 35 47.6 Z"/>' +
        '<path class="beanie-cuff-rib" d="M44 48.8 L43.6 56.2 M54 47.5 L53.7 54.9 M64 46.6 L63.8 54 M74 46.1 L73.9 53.6 M86 46.1 L86.1 53.6 M96 46.6 L96.2 54 M106 47.5 L106.3 54.9 M116 48.8 L116.4 56.2"/>' +
        '</g>'
    },
    {
      id: 'mushroom', slot: 'hat', snug: true, label: 'Mushroom cap', icon: '22 8 116 60',
      lines: ['fun guy!', 'forest friend', 'do not eat my hat'],
      svg: '<g class="hat-shroom" transform="rotate(-3 80 44)">' +
        '<path class="shroom-under" d="M29 51 C44 57 116 57 131 51 C131 58 110 63.6 80 63.6 C50 63.6 29 58 29 51 Z"/>' +
        '<path class="shroom-gill" d="M43 54 L44.6 57.4 M55.6 56 L56.8 59.6 M67.6 57 L68.2 60.6 M80 57 V61 M92.4 57 L91.8 60.6 M104.4 56 L103.2 59.6 M117 54 L115.4 57.4"/>' +
        '<path class="shroom-cap" d="M28 52 C24 30 50 17 80 17 C110 17 136 30 132 52 C118 58 42 58 28 52 Z"/>' +
        '<ellipse class="shroom-spot" cx="57" cy="32" rx="7" ry="5.6" transform="rotate(-24 57 32)"/>' +
        '<ellipse class="shroom-spot" cx="90" cy="26" rx="6" ry="4.4" transform="rotate(8 90 26)"/>' +
        '<ellipse class="shroom-spot" cx="113" cy="41" rx="6.6" ry="5.4" transform="rotate(28 113 41)"/>' +
        '<ellipse class="shroom-spot" cx="79" cy="45" rx="5.4" ry="4.4"/>' +
        '<ellipse class="shroom-spot" cx="40" cy="46" rx="4.4" ry="3.6" transform="rotate(-30 40 46)"/>' +
        '<path class="shroom-shine" d="M38 36 C42 29 49 24.6 57 22.4"/>' +
        '</g>'
    },
    {
      id: 'eggshell', slot: 'hat', snug: true, label: 'Eggshell', icon: '30 10 100 56',
      lines: ['just hatched!', 'peep?', 'still a bit eggy'],
      svg: '<g class="hat-egg" transform="rotate(5 80 44)">' +
        '<path class="egg-shell" d="M37 55 C34 35 54 20 80 20 C106 20 126 35 123 55 L113.6 47.6 L104.6 56.6 L96 47.6 L88 56.6 L80 47.6 L72 56.6 L64 47.6 L55.4 56.6 L46.4 47.6 Z"/>' +
        '<path class="egg-crack" d="M94 21.6 l-3.4 6 l5.4 3.6 l-2.6 5"/>' +
        '<ellipse class="egg-speck" cx="58" cy="34" rx="2.4" ry="1.8"/><ellipse class="egg-speck" cx="72" cy="27" rx="1.6" ry="1.2"/>' +
        '<ellipse class="egg-speck" cx="106" cy="36" rx="2.2" ry="1.7"/><ellipse class="egg-speck" cx="84" cy="38" rx="1.6" ry="1.2"/><ellipse class="egg-speck" cx="48" cy="43" rx="1.4" ry="1.1"/>' +
        '<path class="egg-shine" d="M44 39 C47 32 53 27.6 60 25.4"/>' +
        '</g>'
    },
    {
      id: 'sprout', slot: 'hat', snug: true, label: 'Little sprout', icon: '46 0 68 46',
      lines: ['I am growing!', 'water me, please', 'photosynthesis time'],
      svg: '<g class="hat-sprout">' +
        '<path class="sprout-stem-o" d="M80 37.6 C80.6 32 79 28 80 23.6"/><path class="sprout-stem" d="M80 37.6 C80.6 32 79 28 80 23.6"/>' +
        '<path class="sprout-leaf" d="M80 24.6 C73 11 58 8 51 14 C55 26 70 29.6 80 24.6 Z"/>' +
        '<path class="sprout-leaf" d="M80 24.6 C85 9 100 4 109 9.6 C106 22.6 91 29 80 24.6 Z"/>' +
        '<path class="sprout-vein" d="M78 23 C72 18 65 15.4 57 14.6 M82 23 C88 17 95 13 104 10.8"/>' +
        '</g>'
    },
    {
      id: 'propeller', slot: 'hat', snug: true, label: 'Propeller cap', icon: '40 0 80 54',
      lines: ['wheee!', 'cleared for take-off', 'bzzzzz!'],
      svg: '<g class="hat-prop" transform="rotate(-4 80 44)">' +
        '<path class="prop-stalk" d="M80 20 V11.6"/>' +
        '<g class="prop-blades"><ellipse class="prop-blade-a" cx="70" cy="10.6" rx="10" ry="3.6" transform="rotate(-8 70 10.6)"/>' +
        '<ellipse class="prop-blade-b" cx="90" cy="10.6" rx="10" ry="3.6" transform="rotate(8 90 10.6)"/></g>' +
        '<circle class="prop-hub" cx="80" cy="11" r="2.8"/>' +
        '<path class="prop-mid" d="M48 47 C47 29 62 20 80 20 C98 20 113 29 112 47 C96 50 64 50 48 47 Z"/>' +
        '<path class="prop-left" d="M48 47 C47 29 62 20 80 20 C71 27 67 37 67 49 C60 48.6 54 48 48 47 Z"/>' +
        '<path class="prop-right" d="M112 47 C113 29 98 20 80 20 C89 27 93 37 93 49 C100 48.6 106 48 112 47 Z"/>' +
        '<path class="prop-shine" d="M53 37 C55 31 59 27 64 24.6"/>' +
        '<path class="prop-bill" d="M56 47.6 C64 45.6 96 45.6 104 47.6 C102 54 92 56.6 80 56.6 C68 56.6 58 54 56 47.6 Z"/>' +
        '</g>'
    },
    {
      id: 'piratehat', slot: 'hat', snug: true, label: 'Pirate hat', icon: '18 6 124 56',
      lines: ['arr!', 'to the snack island!', 'shiver me crumbs!'],
      svg: '<g class="hat-pirate" transform="rotate(-3 80 44)">' +
        '<path class="pirate-felt" d="M24 51 C40 47 54 31 80 14 C106 31 120 47 136 51 Q80 49 24 51 Z"/>' +
        '<path class="pirate-trim" d="M32.6 48.6 C46 43 58 30.6 80 18.6 C102 30.6 114 43 127.4 48.6"/>' +
        '<path class="pirate-bone-o" d="M70.6 31 L89.4 45 M89.4 31 L70.6 45"/><path class="pirate-bone" d="M70.6 31 L89.4 45 M89.4 31 L70.6 45"/>' +
        '<path class="pirate-skull" d="M73.6 36 C73.6 31.6 76.4 29.4 80 29.4 C83.6 29.4 86.4 31.6 86.4 36 C86.4 38.4 85.4 39.8 84 40.6 V43 H76 V40.6 C74.6 39.8 73.6 38.4 73.6 36 Z"/>' +
        '<path class="pirate-eye" d="M77.4 36 h.1 M82.6 36 h.1"/><path class="pirate-tooth" d="M80 41 V43"/>' +
        '</g>'
    },
    {
      id: 'nightcap', slot: 'hat', snug: true, label: 'Nightcap', icon: '34 4 106 58',
      lines: ['yaaawn…', 'five more minutes', 'sweet dreams!'],
      svg: '<g class="hat-nightcap" transform="rotate(-3 80 44)">' +
        '<path class="ncap-cloth" d="M46 48 C46 28 64 12 88 12 C110 12 126 26 130 45 C122 37 112 33 104 34 C110 38 114 43 114 48 Z"/>' +
        '<path class="ncap-star" d="' + starPath(66, 32, 4.2, 1.9) + ' ' + starPath(90, 24, 3.6, 1.6) + ' ' + starPath(111, 26.6, 3, 1.4) + ' ' + starPath(94, 34.4, 2.6, 1.2) + '"/>' +
        '<path class="ncap-shine" d="M54 33 C58 25 65 19.6 73 16.6"/>' +
        '<path class="ncap-cuff" d="M43 44 Q80 37 117 44 Q120 49 118 54.4 Q80 47.4 42 54.4 Q40 49 43 44 Z"/>' +
        '<circle class="ncap-pom" cx="130.6" cy="47.6" r="6.2"/>' +
        '</g>'
    },
    {
      id: 'halo', slot: 'hat', label: 'Halo', icon: '50 6 60 34',
      lines: ['I am an angel', 'who, me?', 'never did a thing wrong'],
      svg: '<g class="hat-halo">' +
        '<ellipse class="halo-o" cx="80" cy="22" rx="19" ry="5.4"/><ellipse class="halo-ring" cx="80" cy="22" rx="19" ry="5.4"/>' +
        '<path class="halo-shine" d="M64.6 20.4 Q70 17.6 77 17.2"/>' +
        '<path class="halo-spark" d="M105 11 l1.1 2.6 l2.6 1.1 l-2.6 1.1 l-1.1 2.6 l-1.1 -2.6 l-2.6 -1.1 l2.6 -1.1 Z"/>' +
        '</g>'
    },
    {
      id: 'daisycrown', slot: 'hat', snug: true, label: 'Daisy crown', icon: '34 20 92 40',
      lines: ['fresh from the meadow', 'he loves me…', 'smells like spring!'],
      svg: '<g class="hat-daisy">' +
        '<path class="daisy-vine" d="M43 50 Q80 27 117 50"/>' +
        '<path class="daisy-leaf" d="M50.4 43 q-5 -4.4 -9 -1.4 q3.6 4.6 9 1.4 Z M109.6 43 q5 -4.4 9 -1.4 q-3.6 4.6 -9 1.4 Z M70 34 q-1.6 -5.6 -6.4 -5.6 q.4 5.4 6.4 5.6 Z M90 34 q1.6 -5.6 6.4 -5.6 q-.4 5.4 -6.4 5.6 Z"/>' +
        [0, 1, 2, 3, 4, 5, 6].map(function (i) {
          var t = i / 6, x = 43 * (1 - t) * (1 - t) + 160 * t * (1 - t) + 117 * t * t, y = 50 * (1 - t) * (1 - t) + 54 * t * (1 - t) + 50 * t * t;
          return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (i % 2 ? .82 : 1) + ')">' + daisy(['w', 'p', 'w', 'y', 'w', 'p', 'w'][i]) + '</g>';
        }).join('') +
        '</g>'
    },
    {
      id: 'rainhat', slot: 'hat', snug: true, label: 'Rain hat', icon: '26 6 108 56',
      lines: ['drip drop!', 'bring on the puddles', 'dry as toast'],
      // a yellow sou'wester to go with the raincoat: a seamed dome over a wide brim that droops at the sides,
      // stitched round the edge, with a little raindrop badge
      svg: '<g class="hat-rain" transform="rotate(-4 80 44)">' +
        '<path class="rain-dome" d="M50 47 C50 25 64 14 80 14 C96 14 110 25 110 47 Z"/>' +
        '<path class="rain-seam" d="M80 17.6 V23 M66.4 21 C61.6 27 60 34 60 42 M93.6 21 C98.4 27 100 34 100 42"/>' +
        '<path class="rain-shine" d="M56.6 34 C58.6 27.6 62 23.4 66.6 20.4"/>' +
        '<path class="rain-brim" d="M37 45.6 Q80 35 123 45.6 Q132 50.4 131.6 58.6 Q127 59.4 121.4 55.4 Q80 46.4 38.6 55.4 Q33 59.4 28.4 58.6 Q28 50.4 37 45.6 Z"/>' +
        '<path class="rain-stitch" d="M36 50.4 Q80 40 124 50.4"/>' +
        '<path class="rain-brim-shine" d="M43 48.4 Q52 46 62 44.6"/>' +
        '<path class="rain-drop" d="M80 25.4 C82.6 29.4 84.2 31.6 84.2 33.6 A4.2 4.2 0 0 1 75.8 33.6 C75.8 31.6 77.4 29.4 80 25.4 Z"/>' +
        '<path class="rain-drop-shine" d="M78 33 Q78 31.4 79 30.2"/>' +
        '</g>'
    },
    // ---- the hats Fumu wears in the holiday celebrations (they come in the gift box of that day: `gift: true`, see bonuses.js) ----
    {
      id: 'partyhat', slot: 'hat', gift: true, label: 'Party hat', icon: '58 -6 52 54',
      lines: ['party time!', 'is it my birthday?', 'confetti, please!'],
      svg: '<g class="hat-gift"><g transform="translate(83 37) rotate(-4)"><path d="M0 -30 L15 0 Q0 5 -15 0 Z" fill="#ff8fb1" stroke="#5b4239" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-8 -12 L8 -12 M-12 -5 L12 -5" stroke="#fff6ec" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-31" r="4" fill="#ffd36b" stroke="#5b4239" stroke-width="2"/></g></g>'
    },
    {
      id: 'santahat', slot: 'hat', gift: true, label: 'Santa hat', icon: '56 -4 60 52',
      lines: ['ho ho ho!', 'merry christmas!', 'cosy and festive'],
      svg: '<g class="hat-gift"><g transform="translate(83 38) rotate(-3)"><path d="M-16 0 Q-14 -24 3 -30 Q16 -34 22 -22 Q23 -16 18 -12 Q16 -6 16 0 Z" fill="#e8445a" stroke="#5b4239" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-8 -14 Q-2 -22 6 -24" fill="none" stroke="#ff909d" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="-19" y="-5" width="38" height="9" rx="4.5" fill="#fffaf0" stroke="#5b4239" stroke-width="2"/>' +
        '<circle cx="22" cy="-20" r="5" fill="#fffaf0" stroke="#5b4239" stroke-width="2"/></g></g>'
    },
    {
      id: 'witchhat', slot: 'hat', gift: true, label: 'Witch hat', icon: '52 -6 66 54',
      lines: ['trick or treat!', 'spooky and cute', 'boo!'],
      svg: '<g class="hat-gift"><g transform="translate(83 38) rotate(-3)"><path d="M-11 -2 Q-8 -18 0 -28 Q4 -34 12 -37 Q10 -30 12 -26 Q13 -12 14 -2 Z" fill="#7b4fc4" stroke="#5b4239" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-7 -14 Q-3 -22 3 -27" fill="none" stroke="#a98be0" stroke-width="2" stroke-linecap="round"/>' +
        '<ellipse cx="1" cy="-1" rx="23" ry="5.5" fill="#5b3d8f" stroke="#5b4239" stroke-width="2"/>' +
        '<path d="M-10 -5 Q1 -2 13 -5 L13 -9 Q1 -6 -10 -9 Z" fill="#ff9a3c" stroke="#5b4239" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<rect x="-1.5" y="-9.5" width="6" height="5.5" rx="1" fill="#ffd36b" stroke="#5b4239" stroke-width="1.4"/></g></g>'
    },
    {
      id: 'newyearhat', slot: 'hat', gift: true, label: 'New Year hat', icon: '58 -8 52 56',
      lines: ['happy new year!', 'countdown time!', 'ten, nine, eight…'],
      svg: '<g class="hat-gift"><g transform="translate(83 37) rotate(-4)"><path d="M0 -30 L15 0 Q0 5 -15 0 Z" fill="#ffd36b" stroke="#5b4239" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-8 -12 L8 -12 M-12 -5 L12 -5" stroke="#3fa7ff" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M0 -41 l2.2 4.6 5 .6 -3.7 3.4 1 5 -4.5 -2.5 -4.5 2.5 1 -5 -3.7 -3.4 5 -.6z" fill="#fff6ec" stroke="#5b4239" stroke-width="1.6" stroke-linejoin="round" transform="translate(0 6)"/></g></g>'
    },
    {
      id: 'bunnyears', slot: 'hat', gift: true, label: 'Easter ears', icon: '50 -6 60 56',
      lines: ['hop hop!', 'where are the eggs?', 'happy easter!'],
      // bunny ears on a pink headband; a bunny, who has ears already, wears the flower crown instead (styles.css)
      svg: '<g class="hat-gift hat-ears"><g class="ge-ears">' +
        '<g transform="translate(67 38) rotate(-12)"><ellipse cx="0" cy="-17" rx="6.5" ry="18" fill="#fffaf0" stroke="#5b4239" stroke-width="2"/><ellipse cx="0" cy="-16" rx="3.2" ry="13" fill="#ffb8c6"/></g>' +
        '<g transform="translate(93 38) rotate(12)"><ellipse cx="0" cy="-17" rx="6.5" ry="18" fill="#fffaf0" stroke="#5b4239" stroke-width="2"/><ellipse cx="0" cy="-16" rx="3.2" ry="13" fill="#ffb8c6"/></g>' +
        '<path d="M60 41 Q80 31 100 41" fill="none" stroke="#ff9ec1" stroke-width="3.6" stroke-linecap="round"/><path d="M60 41 Q80 31 100 41" fill="none" stroke="#5b4239" stroke-width=".9" stroke-linecap="round" opacity=".5"/>' +
        '<g transform="translate(80 33)"><circle cx="-5" cy="0" r="3.2" fill="#ffe27a" stroke="#5b4239" stroke-width="1.2"/><circle cx="5" cy="0" r="3.2" fill="#ffe27a" stroke="#5b4239" stroke-width="1.2"/><circle r="2.4" fill="#ff9ec1" stroke="#5b4239" stroke-width="1.2"/></g></g>' +
        '<g class="ge-crown"><path d="M61 40 Q80 28 99 40" fill="none" stroke="#5b9b6b" stroke-width="2.4" stroke-linecap="round"/>' +
        [0, 1, 2, 3, 4, 5].map(function (i) { return '<g transform="translate(' + (63.5 + i * 6.6).toFixed(1) + ' ' + (38 - Math.sin((i / 5) * Math.PI) * 5).toFixed(1) + ')"><circle r="4.4" fill="' + ['#ff9ec1', '#fffaf0', '#ffe27a', '#ffb8d9', '#fffaf0', '#ff9ec1'][i] + '" stroke="#5b4239" stroke-width="1.4"/><circle r="1.5" fill="#ffd36b"/></g>'; }).join('') + '</g></g>'
    },
    {
      id: 'kingscrown', slot: 'hat', gift: true, label: 'Golden crown', icon: '56 -2 48 46',
      lines: ['hup Holland hup!', 'long live the king!', 'oranje boven!'],
      svg: '<g class="hat-gift"><g transform="translate(80 38)"><path d="M-17 0 L-19 -20 L-9 -11 L0 -25 L9 -11 L19 -20 L17 0 Z" fill="#ffd36b" stroke="#5b4239" stroke-width="2" stroke-linejoin="round"/>' +
        '<rect x="-18" y="-4" width="36" height="7" rx="2.5" fill="#ffc83a" stroke="#5b4239" stroke-width="2"/>' +
        '<circle cx="0" cy="-0.5" r="2.6" fill="#ff8a1f" stroke="#5b4239" stroke-width="1.2"/><circle cx="-10" cy="-0.5" r="2" fill="#ff8a1f" stroke="#5b4239" stroke-width="1.1"/><circle cx="10" cy="-0.5" r="2" fill="#ff8a1f" stroke="#5b4239" stroke-width="1.1"/>' +
        '<circle cx="-19" cy="-21" r="2.6" fill="#fffaf0" stroke="#5b4239" stroke-width="1.3"/><circle cx="0" cy="-26.5" r="2.8" fill="#ff8a1f" stroke="#5b4239" stroke-width="1.3"/><circle cx="19" cy="-21" r="2.6" fill="#fffaf0" stroke="#5b4239" stroke-width="1.3"/></g></g>'
    },
    {
      id: 'scarf', slot: 'neck', label: 'Winter scarf', icon: '10 104 140 56',
      lines: ['so toasty!', 'snow day?', 'cozy cozy cozy'],
      svg: '<g class="neck-scarf">' +
        // the hanging end, drawn first so the band and the knot sit over its top
        '<path class="scarf-band" d="M95 116 Q105 113 115 116 L119 146 Q105 151 92 146 Z"/>' +
        '<path class="scarf-orange" d="M93.4 130 L117.6 130.4 L118.3 139 L92.6 138.8 Z M94.4 146 L118.8 146 L119 146 Q105 151 92 146 Z"/>' +
        '<path class="scarf-outline" d="M95 116 Q105 113 115 116 L119 146 Q105 151 92 146 Z"/>' +
        '<path class="scarf-fringe-o" d="M95 147.0 v5.4 M100 148.1 v5.4 M105 148.5 v5.4 M110 148.1 v5.4 M115 147.0 v5.4 "/><path class="scarf-fringe" d="M95 147.0 v5.4 M100 148.1 v5.4 M105 148.5 v5.4 M110 148.1 v5.4 M115 147.0 v5.4 "/>' +
        '<path class="scarf-band" d="M17 108 Q80 124 143 108 Q147 114 145 121 Q80 140 15 121 Q13 114 17 108 Z"/>' +
        '<path class="scarf-orange" d="M32.8 111.5 L38 112.4 L43.2 113.3 L48.5 114 L47.5 128.1 L42.1 127.3 L36.7 126.3 L31.2 125.2 Z M64.2 115.5 L69.5 115.8 L74.8 115.9 L80 116 L80 130.5 L74.6 130.4 L69.2 130.2 L63.8 129.9 Z M95.8 115.5 L101 115.1 L106.3 114.6 L111.5 114 L112.5 128.1 L107.1 128.9 L101.7 129.4 L96.2 129.9 Z M127.2 111.5 L132.5 110.4 L137.8 109.3 L143 108 L145 121 L139.6 122.5 L134.2 123.9 L128.8 125.2 Z "/>' +
        '<path class="scarf-outline" d="M17 108 Q80 124 143 108 Q147 114 145 121 Q80 140 15 121 Q13 114 17 108 Z"/>' +
        '<path class="scarf-knit" d="M25 117 l2 1.6 l2 -1.6 M60 122 l2 1.6 l2 -1.6 M130 117 l2 1.6 l2 -1.6"/>' +
        // the knot where the end hangs from the band
        '<path class="scarf-band scarf-knot" d="M95.5 115.2 Q105 112.4 115 115 Q118.2 121.4 115.4 127.6 Q105 130.6 95.6 127.8 Q92.6 121.4 95.5 115.2 Z"/>' +
        '<path class="scarf-knit" d="M101 120.6 l2 1.6 l2 -1.6 M106 120.6 l2 1.6 l2 -1.6"/>' +
        '</g>'
    },
    {
      id: 'boa', slot: 'neck', label: 'Feather boa', icon: '8 104 144 46',
      lines: ['dahling!', 'fabulous, simply fabulous', 'strike a pose!'],
      svg: '<g class="neck-boa">' + boa() + '</g>'
    },
    {
      id: 'toast', slot: 'mouth', label: 'Toast in mouth', icon: '60 88 56 34',
      lines: ['mmf mmf!', 'late for the shop!', 'buttery!'],
      svg: '<g class="neck-toast" transform="translate(78 109) rotate(86) translate(-10 -17) scale(1.12)">' +
        '<path class="toast-crust" d="M2 20 V10 C-1.5 9 -1.5 3 2.5 2 C4 -2 9 -3 10.5 0 C12 -2.5 17 -2 18 2 a2.6 2.6 0 0 0 -.5 4 a2.6 2.6 0 0 0 1 4 L20 10 V20 Z"/>' +
        '<path class="toast-crumb" transform="translate(10 10.5) scale(.76) translate(-10 -10.5)" d="M2 20 V10 C-1.5 9 -1.5 3 2.5 2 C4 -2 9 -3 10.5 0 C12 -2.5 17 -2 18 2 a2.6 2.6 0 0 0 -.5 4 a2.6 2.6 0 0 0 1 4 L20 10 V20 Z"/>' +
        '<rect class="toast-butter" x="6.2" y="7.4" width="6.4" height="5" rx="1.3" transform="rotate(-8 9.4 10)"/>' +
        '<path class="toast-dots" d="M6 15.6 h.1 M12.4 15 h.1 M14.6 11.6 h.1"/>' +
        '</g>'
    },
    {
      id: 'leaf', slot: 'mouth', label: 'Leaf in mouth', icon: '66 86 50 32',
      lines: ['nom… leafy', 'very natural', 'crunchy greens!'],
      // a leaf held by its stem at the side of the mouth, flopping down
      svg: '<g class="mouth-leaf">' +
        '<path class="leaf-stem" d="M78.6 106.6 Q84.6 105.4 88 108.4"/>' +
        '<path class="leaf-blade" d="M87.4 107.6 C95.4 105.8 101.4 112.6 100.2 121.6 C99.6 126.2 97.4 129.4 94.2 133.4 C92.6 130.4 89.6 127.4 88 122.4 C86.4 117.6 85.8 112.4 87.4 107.6 Z"/>' +
        '<path class="leaf-vein" d="M88.6 109.6 C93.4 115 95.4 122 94.4 131.4 M93.2 116.6 l3.6 -2 M94.6 122.2 l3.8 -1.4 M92.4 120.2 l-3 -1.6 M93.6 126.4 l-2.8 -1.4"/>' +
        '</g>'
    },
    {
      id: 'hay', slot: 'mouth', label: 'Hay in mouth', icon: '66 82 56 32',
      lines: ['yeehaw…', 'just chillin', 'farm life'],
      // a stalk of straw chewed like a farmer, bending down under its little seed head
      svg: '<g class="mouth-hay">' +
        '<path class="hay-line" d="M77 106.6 Q91 102.4 99 109.4 Q104.4 114.6 105.6 124 M95 106 Q100.6 104.6 104 107.4"/>' +
        '<path class="hay-stalk" d="M77 106.6 Q91 102.4 99 109.4 Q104.4 114.6 105.6 124"/>' +
        '<path class="hay-stalk hay-thin" d="M95 106 Q100.6 104.6 104 107.4"/>' +
        '<g class="hay-seeds"><ellipse cx="105.8" cy="127.4" rx="1.7" ry="3.4" transform="rotate(-6 105.8 127.4)"/>' +
        '<ellipse cx="103.2" cy="130" rx="1.5" ry="3" transform="rotate(24 103.2 130)"/>' +
        '<ellipse cx="108.4" cy="130.2" rx="1.5" ry="3" transform="rotate(-30 108.4 130.2)"/></g>' +
        '</g>'
    },
    {
      id: 'necktie', slot: 'neck', label: 'Necktie', icon: '40 108 80 42',
      lines: ['dressed for success!', 'meeting at nine!', 'very businesslike'],
      svg: '<g class="neck-tie">' +
        '<path class="tie-collar" d="M75 116 L55 111 Q55 121 67 127 L76 123 Z M85 116 L105 111 Q105 121 93 127 L84 123 Z"/>' +
        '<path class="tie-cloth" d="M73 124 L87 124 L90 143 Q80 148 70 143 Z"/>' +
        '<path class="tie-stripe" d="M72.4 133 L87.6 130 M71.6 139 L88.4 136"/>' +
        '<path class="tie-cloth" d="M72 117 H88 L86 125 H74 Z"/>' +
        '<path class="tie-fold" d="M76 118.6 Q80 121 84 118.6"/>' +
        '</g>'
    },
    {
      id: 'uglytie', slot: 'neck', label: 'Hideous tie', icon: '40 108 80 42',
      lines: ['it was a gift', 'bold choice, right?', 'my lucky tie!'],
      // the same shape as the necktie, with a clashing patchwork of greens, mustard, red and navy and some white doodles
      svg: '<g class="neck-tie neck-ugly">' +
        '<path class="ugly-collar" d="M75 116 L55 111 Q55 121 67 127 L76 123 Z M85 116 L105 111 Q105 121 93 127 L84 123 Z"/>' +
        '<path class="ugly-collar-dark" d="M75 120 L58 116.4 Q60 122.4 67 127 L76 123 Z M85 120 L102 116.4 Q100 122.4 93 127 L84 123 Z"/>' +
        '<path class="ugly-base" d="M73 124 L87 124 L90 143 Q80 148 70 143 Z"/>' +
        '<path class="ugly-olive" d="M73.6 125.4 L83 125 L81.6 130.4 L72.9 131 Z"/>' +
        '<path class="ugly-navy" d="M72.2 133.6 L77.4 131.8 L78.2 137.8 L71.4 139 Z"/>' +
        '<path class="ugly-mustard" d="M80.4 134.6 L85 133.4 L87.4 136.6 L84.6 140 L80.2 139 Z"/>' +
        '<path class="ugly-teal" d="M74.8 141.4 L84.6 140.6 L87.2 143 Q80 145.6 72.8 143.2 Z"/>' +
        '<path class="ugly-red" d="M83.6 126.2 L86.6 126 L87.2 131.4 L84.2 131.8 Z"/>' +
        '<path class="ugly-doodle" d="M85 128 l1.4 1.4 M86.4 128 l-1.4 1.4 M76 140.2 h2.4 M77.2 139 v2.4 M82.4 136.6 l1.6 -1"/>' +
        '<circle class="ugly-dot" cx="75.4" cy="128" r=".9"/><circle class="ugly-dot" cx="81.6" cy="142.6" r=".8"/>' +
        '<path class="ugly-outline" d="M73 124 L87 124 L90 143 Q80 148 70 143 Z"/>' +
        '<path class="ugly-knot" d="M72 117 H88 L86 125 H74 Z"/>' +
        '<path class="ugly-diamond" d="M80 118.6 l2.6 2.6 l-2.6 2.6 l-2.6 -2.6 Z M80 120.4 l.8 .8 l-.8 .8 l-.8 -.8 Z"/>' +
        '</g>'
    },
    {
      id: 'bowtie', slot: 'neck', label: 'Bow tie', icon: '48 106 64 30',
      lines: ['bow ties are cool', 'fancy dinner?', 'looking dapper!'],
      svg: '<g class="neck-bow">' +
        '<path class="bow-wing" d="M79 121 C71 112.6 62 111.4 59.6 114 C57.6 118 57.6 124 59.6 128 C62 130.6 71 129.4 79 121 Z"/>' +
        '<path class="bow-wing" d="M81 121 C89 112.6 98 111.4 100.4 114 C102.4 118 102.4 124 100.4 128 C98 130.6 89 129.4 81 121 Z"/>' +
        '<path class="bow-dot" d="M64.6 117.6 h.1 M67.6 123.6 h.1 M63.4 124.6 h.1 M70.6 119 h.1 M95.4 117.6 h.1 M92.4 123.6 h.1 M96.6 124.6 h.1 M89.4 119 h.1"/>' +
        '<path class="bow-fold" d="M73.4 119 Q70 121 73.4 123 M86.6 119 Q90 121 86.6 123"/>' +
        '<rect class="bow-knot" x="75" y="116.2" width="10" height="9.6" rx="3.2"/>' +
        '</g>'
    },
    {
      id: 'bell', slot: 'neck', label: 'Bell collar', icon: '40 104 80 36',
      lines: ['jingle jingle!', 'you can hear me coming', 'ding!'],
      svg: '<g class="neck-bell">' +
        '<path class="bell-band" clip-path="url(#bodyClip)" d="M8 105 Q80 126.6 152 105 L152 111.6 Q80 133.2 8 111.6 Z"/>' +
        '<path class="bell-stitch" clip-path="url(#bodyClip)" d="M8 108.3 Q80 129.9 152 108.3"/>' +
        '<g transform="rotate(14 46 117)"><rect class="bell-buckle" x="42" y="112.4" width="8" height="9.4" rx="1.6"/>' +
        '<path class="bell-prong" d="M43.6 117 H48.4"/></g>' +
        '<path class="bell-ring" d="M80 121.4 v3"/>' +
        '<circle class="bell-ball" cx="80" cy="129.6" r="6.4"/>' +
        '<path class="bell-rim" d="M74.1 127.6 Q80 129.8 85.9 127.6"/>' +
        '<path class="bell-slit" d="M75 131.4 H85 M80 131.4 V135.4"/><circle class="bell-hole" cx="80" cy="131.4" r="1.3"/>' +
        '<path class="bell-shine" d="M76 127.6 Q77 125.4 79.4 125"/>' +
        '</g>'
    },
    {
      id: 'pearls', slot: 'neck', label: 'Pearl necklace', icon: '30 104 100 36',
      lines: ['how elegant!', 'pearls before snacks', 'simply divine, darling'],
      svg: '<g class="neck-pearls"><g clip-path="url(#bodyClip)">' +
        (function () {
          var out = '', hi = '';
          for (var i = 0; i <= 22; i++) {
            var t = i / 22, x = 14 * (1 - t) * (1 - t) + 160 * t * (1 - t) + 146 * t * t, y = 107 * (1 - t) * (1 - t) + 2 * 135 * t * (1 - t) + 107 * t * t;
            var r = 2.7 + Math.sin(t * Math.PI) * .9;
            out += '<circle class="pearl" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '"/>';
            hi += 'M' + (x - 1).toFixed(1) + ' ' + (y - 1).toFixed(1) + ' h.1 ';
          }
          return out + '<path class="pearl-shine" d="' + hi + '"/>';
        })() +
        '</g></g>'
    },
    {
      id: 'lei', slot: 'neck', label: 'Flower lei', icon: '10 100 140 40',
      lines: ['aloha!', 'smells like holiday', 'flower power!'],
      svg: '<g class="neck-lei"><g clip-path="url(#bodyClip)"><path class="daisy-vine" d="M14 107 Q80 135 146 107"/>' +
        (function () {
          var out = '';
          for (var k = 0; k < 8; k++) {
            var m = neckAt(.07 + (k + .5) / 8 * .86);
            out += '<ellipse class="daisy-leaf" transform="translate(' + m[0].toFixed(1) + ' ' + (m[1] + (k % 2 ? 4.6 : -4.6)).toFixed(1) + ') rotate(' + (k % 2 ? 70 : -70) + ')" rx="4.6" ry="2.6"/>';
          }
          for (var i = 0; i <= 8; i++) {
            var q = neckAt(.07 + i / 8 * .86);
            out += '<g transform="translate(' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ') rotate(' + (i * 37 % 60) + ') scale(1.3)">' + daisy(['p', 'y', ''][i % 3]) + '</g>';
          }
          return out;
        })() +
        '</g></g>'
    },
    {
      id: 'medal', slot: 'neck', label: 'Gold medal', icon: '40 100 80 42',
      lines: ['first place!', 'champion shopper!', 'I trained for this'],
      svg: '<g class="neck-medal">' +
        // two ribbons: bare, it comes from under the cheeks; over clothes (.outfit-neck-over) a shorter one hangs from the neckline
        '<g class="nmedal-under"><path class="nmedal-ribbon" d="M33 105 L45 101.4 L84.6 122 L77.4 127.6 Z M127 105 L115 101.4 L75.4 122 L82.6 127.6 Z"/>' +
        '<path class="nmedal-stripe" d="M39 103.2 L81 124.8 M121 103.2 L79 124.8"/></g>' +
        '<g class="nmedal-over"><path class="nmedal-ribbon" d="M55.6 110.4 L67 112.6 L84.6 122.4 L77.4 127.6 Z M104.4 110.4 L93 112.6 L75.4 122.4 L82.6 127.6 Z"/>' +
        '<path class="nmedal-stripe" d="M61.4 111.6 L81 124.8 M98.6 111.6 L79 124.8"/></g>' +
        '<rect class="nmedal-loop" x="76" y="121" width="8" height="4.6" rx="1.6"/>' +
        '<circle class="nmedal-disc" cx="80" cy="130.4" r="8.4"/>' +
        '<circle class="nmedal-rim" cx="80" cy="130.4" r="6"/>' +
        '<path class="nmedal-star" d="' + starPath(80, 130.6, 4.3, 2) + '"/>' +
        '<path class="nmedal-shine" d="M74.2 127.4 Q75.2 125 77.8 124.2"/>' +
        '</g>'
    },
    {
      id: 'ruff', slot: 'neck', label: 'Frilly collar', icon: '10 98 140 44',
      lines: ['ta-da!', 'so much frill', 'very theatrical'],
      svg: '<g class="neck-ruff"><g clip-path="url(#bodyClip)">' +
        (function () {
          var lumps = '', folds = '';
          for (var i = 0; i <= 12; i++) {
            var q = neckAt(i / 12), x = q[0], y = q[1] + 3.4;
            lumps += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7.2"/>';
            folds += 'M' + x.toFixed(1) + ' ' + (y + .6).toFixed(1) + ' v4 ';
          }
          return '<g class="ruff-edge">' + lumps + '</g><g class="ruff-fill">' + lumps + '</g><path class="ruff-fold" d="' + folds + '"/>';
        })() +
        '<path class="ruff-band-o" d="M10 104.4 Q80 132.4 150 104.4"/><path class="ruff-band" d="M10 104.4 Q80 132.4 150 104.4"/>' +
        '</g></g>'
    },
    {
      id: 'neckerchief', slot: 'neck', label: 'Neckerchief', icon: '22 98 116 46',
      lines: ['good boy look', 'scout’s honour!', 'tied it myself'],
      // a bandana worn like a dog's: a rolled band round the neck and a wide cloth with soft sides draped over the tummy
      svg: '<g class="neck-kerchief"><g clip-path="url(#bodyClip)">' +
        '<path class="kerchief" d="M29 110 Q80 127 131 110 C123 123 104 134 84.6 138.4 Q80 139.8 75.4 138.4 C56 134 37 123 29 110 Z"/>' +
        '<path class="kerchief-shade" d="M36 114.6 Q80 128.6 124 114.6 Q80 136 36 114.6 Z"/>' +
        '<path class="kerchief-edge" d="M40.6 119.6 C50 127.4 64 132.6 76.6 135 Q80 135.8 83.4 135 C96 132.6 110 127.4 119.4 119.6"/>' +
        '<path class="kerchief-dot" d="M55 122.4 h.1 M67 126.6 h.1 M80 128.4 h.1 M93 126.6 h.1 M105 122.4 h.1 M73.4 131.4 h.1 M86.6 131.4 h.1"/>' +
        '<path class="kerchief kerchief-roll" d="M8 103 Q80 124.6 152 103 L152 110 Q80 131.6 8 110 Z"/>' +
        '<path class="kerchief-crease" d="M34 113.2 q1.4 2.6 .4 5.6 M57 118.6 q1.2 2.6 .2 5.4 M80 120.6 v5.4 M103 118.6 q-1.2 2.6 -.2 5.4 M126 113.2 q-1.4 2.6 -.4 5.6"/>' +
        '<path class="kerchief-shine" d="M44 113.4 Q58 117.6 72 119.4"/>' +
        '</g></g>'
    },
    {
      id: 'locket', slot: 'neck', label: 'Heart locket', icon: '44 106 72 36',
      lines: ['a secret inside', 'close to my heart', 'who’s in it? you!'],
      svg: '<g class="neck-locket">' +
        '<path class="locket-chain" clip-path="url(#bodyClip)" d="M16 107 Q80 133 144 107"/>' +
        '<circle class="locket-ring" cx="80" cy="119.6" r="1.9"/>' +
        '<path class="locket-heart" d="' + heartPath(80, 127, 8.4) + '"/>' +
        '<path class="locket-shine" d="M74 124.6 Q74.4 121.6 77 121"/>' +
        '</g>'
    },
    {
      id: 'mustache', slot: 'mouth', label: 'Fake mustache', icon: '44 90 72 26',
      lines: ['ahem, good day!', 'very distinguished', 'is it on straight?'],
      svg: '<g class="neck-mustache">' +
        '<path class="stache" d="M80 102.4 C86 100.4 95 100 101 102 C106 103.6 109.6 101 112.4 96.8 C113.6 102.4 111.6 108.6 104.6 110 C97.4 111.4 88.6 109.6 80 109.6 C71.4 109.6 62.6 111.4 55.4 110 C48.4 108.6 46.4 102.4 47.6 96.8 C50.4 101 54 103.6 59 102 C65 100 74 100.4 80 102.4 Z"/>' +
        '<path class="stache-line" d="M80 103.4 V108.4 M72 104 Q66 106 60 107.4 M88 104 Q94 106 100 107.4 M64 102.4 Q57 104.6 52 104.2 M96 102.4 Q103 104.6 108 104.2"/>' +
        '</g>'
    },
    {
      id: 'lollipop', slot: 'hand', label: 'Lollipop', icon: '110.8 83.8 52.1 52.1',
      lines: ['sweet tooth!', 'mmm, strawberry', 'one lick at a time'],
      // a big swirly lollipop held by the stick
      svg: '<g class="hand-lollipop" transform="translate(133.4 123.6) rotate(14)">' +
        '<path class="lolly-stick-o" d="M0 8 V-16"/><path class="lolly-stick" d="M0 8 V-16"/>' +
        '<circle class="lolly-candy" cx="0" cy="-26" r="10.4"/>' +
        '<path class="lolly-swirl" transform="translate(0 -26) scale(1.3)" d="M0 0 c1.2 -1.4 3.2 -.4 2.8 1.4 c-.4 2.3 -3.4 3 -5.2 1.2 c-2.1 -2.1 -1.2 -5.9 1.8 -6.8 c3.4 -1.1 6.6 1.8 6.2 5.4"/>' +
        '<path class="lolly-shine" d="M-6.6 -30.4 Q-5.2 -33.2 -2.4 -34.2"/>' +
        '</g>'
    },
    {
      id: 'rose', slot: 'mouth', label: 'Rose in mouth', icon: '48 90 68 30',
      lines: ['shall we dance?', 'olé!', 'so romantic'],
      svg: '<g class="mouth-rose">' +
        '<path class="rose-stem-o" d="M56 109.6 Q78 104 99 104.6"/><path class="rose-stem" d="M56 109.6 Q78 104 99 104.6"/>' +
        '<path class="rose-leaf" d="M66 107.4 C62 101 55.6 100 52.6 102.4 C54.6 107.6 60 109.6 66 107.4 Z"/>' +
        '<path class="rose-leaf-vein" d="M64 106.6 Q59.6 103.6 55 103"/>' +
        '<path class="rose-sepal" d="M97.6 104.4 l-3.6 -4.2 l5 1.6 Z M97.6 104.8 l-3.4 4.4 l5 -1.8 Z"/>' +
        '<path class="rose-bloom" d="M98 104.6 C96.6 99 100.6 95.4 105.6 96 C110.6 95.4 114.6 99.6 113.6 104.6 C114.6 109.6 110.6 113.4 105.6 112.8 C100.6 113.6 96.8 109.8 98 104.6 Z"/>' +
        '<path class="rose-petal" d="M105.8 104.4 c1 -1.4 3 -.4 2.6 1.4 c-.4 2 -3.2 2.6 -4.8 1 c-2 -2 -1 -5.4 1.8 -6.2 c3 -.9 5.8 1.4 5.6 4.6 M101.4 108.6 Q99.6 105 101.4 101"/>' +
        '</g>'
    },
    {
      id: 'boots', slot: 'feet', label: 'Boots', icon: '40 126 80 24',
      lines: ['puddle time!', 'stomp stomp!', 'ready for a walk!'],
      svg: '<g class="feet-boots">' + [58, 102].map(function (x) {
        // a round little booty with a fluffy cloud cuff
        var l = x - 10, cuff = 'M' + l + ' 133.6';
        for (var i = 0; i < 5; i++) cuff += ' a2.2 2.2 0 0 1 4 0';
        cuff += ' a2.2 2.2 0 0 1 0 4.2';
        for (var j = 0; j < 5; j++) cuff += ' a2.2 2.2 0 0 1 -4 0';
        cuff += ' a2.2 2.2 0 0 1 0 -4.2 Z';
        return '<path class="boot" d="M' + (x - 9) + ' 135 H' + (x + 9) + ' V140.6 C' + (x + 9.4) + ' 145.6 ' + (x + 5) + ' 146.6 ' + x + ' 146.6 C' + (x - 5) + ' 146.6 ' + (x - 9.4) + ' 145.6 ' + (x - 9) + ' 140.6 Z"/>' +
          '<path class="boot-sole" d="M' + (x - 8.6) + ' 143.4 Q' + x + ' 146.2 ' + (x + 8.6) + ' 143.4"/>' +
          '<path class="boot-shine" d="M' + (x - 5.4) + ' 139.6 V141.6"/>' +
          '<path class="boot-cuff" d="' + cuff + '"/>';
      }).join('') + '</g>'
    },
    {
      id: 'featherslides', slot: 'feet', label: 'Feather slides', icon: '40 126 80 26',
      lines: ['dahling, I have arrived', 'fabulous toes!', 'only the fluffiest'],
      svg: '<g class="feet-slides">' + [58, 102].map(function (x) {
        // a gold sole with a big pink feather puff across the toes and a little gem in the middle
        var puff = '';
        [[-7, 0, 3.4], [-3.6, -2.6, 3.6], [0, -3.4, 3.8], [3.6, -2.6, 3.6], [7, 0, 3.4], [-4, 1.4, 3.2], [0, 1, 3.4], [4, 1.4, 3.2]].forEach(function (c) {
          puff += '<circle cx="' + (x + c[0]) + '" cy="' + (139.6 + c[1]) + '" r="' + c[2] + '"/>';
        });
        return '<ellipse class="slide-sole" cx="' + x + '" cy="144" rx="12.6" ry="3.2"/>' +
          '<g class="boa-edge">' + puff + '</g><g class="boa-puff">' + puff + '</g>' +
          '<path class="boa-wisp-in" d="M' + (x - 5) + ' 137.6 q1.6 -1.4 3 0 M' + (x + 2) + ' 136.8 q1.6 -1.4 3 0"/>' +
          '<path class="slide-gem" d="M' + x + ' 137.4 l2.4 2.4 l-2.4 2.6 l-2.4 -2.6 Z"/>';
      }).join('') + '</g>'
    },
    {
      id: 'bunnyslippers', slot: 'feet', label: 'Bunny slippers', icon: '40 124 80 26',
      lines: ['so fuzzy!', 'cozy toes!', 'hop hop hop!'],
      svg: '<g class="feet-bunny">' + [58, 102].map(function (x) {
        // a fluffy slipper with two floppy ears and a tiny face
        var fluff = '';
        for (var i = 0; i < 9; i++) {
          var a = Math.PI + i * Math.PI / 8;
          fluff += '<circle cx="' + (x + Math.cos(a) * 8.6).toFixed(1) + '" cy="' + (140.6 + Math.sin(a) * 4.4).toFixed(1) + '" r="2.5"/>';
        }
        for (var j = 0; j < 7; j++) {
          var b = j * Math.PI / 6;
          fluff += '<circle cx="' + (x + Math.cos(b) * 8.6).toFixed(1) + '" cy="' + (140.6 + Math.sin(b) * 4.2).toFixed(1) + '" r="2.5"/>';
        }
        return '<path class="bunny-ear" d="M' + (x - 6.4) + ' 137 C' + (x - 9.4) + ' 130 ' + (x - 5.4) + ' 127.5 ' + (x - 3.6) + ' 130 C' + (x - 2.6) + ' 132 ' + (x - 2.4) + ' 135 ' + (x - 2.4) + ' 137 Z"/>' +
          '<path class="bunny-ear" d="M' + (x + 6.4) + ' 137 C' + (x + 9.4) + ' 130 ' + (x + 5.4) + ' 127.5 ' + (x + 3.6) + ' 130 C' + (x + 2.6) + ' 132 ' + (x + 2.4) + ' 135 ' + (x + 2.4) + ' 137 Z"/>' +
          '<g class="bunny-fluff-edge">' + fluff + '</g>' +
          '<ellipse class="bunny-fluff" cx="' + x + '" cy="140.6" rx="8.6" ry="4.4"/>' +
          '<g class="bunny-fluff">' + fluff + '</g>' +
          '<circle class="bunny-eye" cx="' + (x - 3) + '" cy="140" r="0.9"/><circle class="bunny-eye" cx="' + (x + 3) + '" cy="140" r="0.9"/>' +
          '<ellipse class="bunny-nose" cx="' + x + '" cy="141.6" rx="1.3" ry="0.9"/>';
      }).join('') + '</g>'
    },
    {
      id: 'cowboyboots', slot: 'feet', label: 'Cowboy boots', icon: '38 120 84 28',
      lines: ['boot scootin!', 'yeehaw!', 'line dance time!'],
      svg: '<g class="feet-cowboy"><path class="cb-heel" d="M66.6 141.4 L66.2 144 H62 L61.6 142.4 Z"/><path class="cb-shaft" d="M50.4 133.4 Q58 135.4 65.6 133.4 L65 137.4 H51 Z"/><path class="cb-foot" d="M67 139.6 C67 135.6 53 135.2 46 140.2 C53 143.2 67 143.4 67 139.6 Z"/><path class="cb-stitch" d="M56.4 134.8 q1.6 1.6 3.2 0"/><path class="cb-heel" d="M93.4 141.4 L93.8 144 H98 L98.4 142.4 Z"/><path class="cb-shaft" d="M94.4 133.4 Q102 135.4 109.6 133.4 L109 137.4 H95 Z"/><path class="cb-foot" d="M93 139.6 C93 135.6 107 135.2 114 140.2 C107 143.2 93 143.4 93 139.6 Z"/><path class="cb-stitch" d="M100.4 134.8 q1.6 1.6 3.2 0"/>' +
        // spurs on the outer side of each boot, at the ankle
        spur(50.6, -1) + spur(109.4, 1) + '</g>'
    },
    {
      id: 'clogs', slot: 'feet', label: 'Wooden clogs', icon: '40 124 80 26',
      lines: ['clip clop!', 'very dutch!', 'tulip time!'],
      svg: '<g class="feet-clogs"><path class="clog-sole" d="M48 140.4 C51 143.4 65 143.4 68 140.4 L67.6 142.6 C64.4 145.4 51.6 145.4 48.4 142.6 Z"/><path class="clog" d="M48 140.4 C47.4 134.6 52.6 132 58 132 C63.4 132 68.6 134.6 68 140.4 C65 143.4 51 143.4 48 140.4 Z"/><path class="clog-grain" d="M51.4 135.2 q2.6 -1.2 5.2 0 M59.4 139 q2.4 -1.1 4.8 0"/><g class="clog-tulip"><path class="clog-stem" d="M58 137.4 V140.6 M58 139.6 q1.6 -.4 2.2 -1.8"/><path class="clog-flower" d="M56.9 134.2 l1.1 1.3 l1.1 -1.3 q.7 1.8 .3 2.8 q-.5 1 -1.4 1 q-.9 0 -1.4 -1 q-.4 -1 .3 -2.8 z"/></g><path class="clog-sole" d="M92 140.4 C95 143.4 109 143.4 112 140.4 L111.6 142.6 C108.4 145.4 95.6 145.4 92.4 142.6 Z"/><path class="clog" d="M92 140.4 C91.4 134.6 96.6 132 102 132 C107.4 132 112.6 134.6 112 140.4 C109 143.4 95 143.4 92 140.4 Z"/><path class="clog-grain" d="M95.4 135.2 q2.6 -1.2 5.2 0 M103.4 139 q2.4 -1.1 4.8 0"/><g class="clog-tulip"><path class="clog-stem" d="M102 137.4 V140.6 M102 139.6 q1.6 -.4 2.2 -1.8"/><path class="clog-flower" d="M100.9 134.2 l1.1 1.3 l1.1 -1.3 q.7 1.8 .3 2.8 q-.5 1 -1.4 1 q-.9 0 -1.4 -1 q-.4 -1 .3 -2.8 z"/></g></g>'
    },
    {
      id: 'clownshoes', slot: 'feet', label: 'Clown shoes', icon: '36 126 88 24',
      lines: ['flap flap flap!', 'honk honk!', 'tripping on purpose!'],
      svg: '<g class="feet-clown">' + [58, 102].map(function (x) {
        // a long round shoe with the toe pointing out, a pale sole, big dots and a pom on top
        var c = x + (x < 80 ? -4 : 4), out = x < 80 ? -1 : 1;
        return '<ellipse class="clown-sole" cx="' + c + '" cy="140.4" rx="15" ry="6"/>' +
          '<ellipse class="clown-shoe" cx="' + c + '" cy="138.6" rx="15" ry="6.2"/>' +
          '<circle class="clown-dot" cx="' + (c + out * 7) + '" cy="138.4" r="1.9"/>' +
          '<circle class="clown-dot" cx="' + c + '" cy="140.4" r="1.6"/>' +
          '<circle class="clown-dot" cx="' + (c - out * 8) + '" cy="137.6" r="1.5"/>' +
          '<path class="clown-shine" d="M' + (c - 9) + ' 135.8 Q' + (c - 4) + ' 133.8 ' + (c + 2) + ' 134.4"/>' +
          '<circle class="clown-pom" cx="' + (c - out * 2) + '" cy="133" r="2.5"/>';
      }).join('') + '</g>'
    },
    // ---- build 762: more shoes; each one has its underside in SOLES below ----
    {
      id: 'sneakers', slot: 'feet', label: 'Sneakers', icon: '40 126 80 24',
      lines: ['gotta go fast!', 'fresh kicks!', 'laces tied… mostly'],
      svg: '<g class="feet-sneakers">' + [58, 102].map(function (x) {
        // a red canvas shoe: white rubber toe cap, a thick white sole and two laces
        return '<path class="sn-upper" d="M' + (x - 8.4) + ' 134.8 Q' + x + ' 133.4 ' + (x + 8.4) + ' 134.8 L' + (x + 9) + ' 143.4 H' + (x - 9) + ' Z"/>' +
          '<path class="sn-cap" d="M' + (x - 6.8) + ' 143.4 C' + (x - 6.8) + ' 137.6 ' + (x + 6.8) + ' 137.6 ' + (x + 6.8) + ' 143.4 Z"/>' +
          '<path class="sn-bump" d="M' + (x - 3.6) + ' 141.4 Q' + x + ' 139.8 ' + (x + 3.6) + ' 141.4"/>' +
          '<path class="sn-sole" d="M' + (x - 9.6) + ' 142.6 H' + (x + 9.6) + ' V144.6 C' + (x + 9.6) + ' 146.5 ' + (x + 7) + ' 147 ' + x + ' 147 C' + (x - 7) + ' 147 ' + (x - 9.6) + ' 146.5 ' + (x - 9.6) + ' 144.6 Z"/>' +
          '<path class="sn-stripe" d="M' + (x - 8.4) + ' 144.8 H' + (x + 8.4) + '"/>' +
          '<path class="sn-lace" d="M' + (x - 3) + ' 135.2 h6 M' + (x - 2.6) + ' 137 h5.2"/>';
      }).join('') + '</g>'
    },
    {
      id: 'wellies', slot: 'feet', label: 'Rain boots', icon: '40 124 80 26',
      lines: ['splish splash!', 'biggest puddle wins', 'dry toes, happy me'],
      svg: '<g class="feet-wellies">' + [58, 102].map(function (x) {
        // a yellow rubber boot: a straight shaft with a rolled rim, a round foot wider than the shaft, a pale toe line and a dark sole
        return '<path class="wl-boot" d="M' + (x - 7.2) + ' 132 H' + (x + 7.2) + ' V138.2 C' + (x + 10.4) + ' 139.6 ' + (x + 10.6) + ' 147 ' + x + ' 147 C' + (x - 10.6) + ' 147 ' + (x - 10.4) + ' 139.6 ' + (x - 7.2) + ' 138.2 Z"/>' +
          '<path class="wl-sole" d="M' + (x - 7.4) + ' 144.6 Q' + x + ' 146.8 ' + (x + 7.4) + ' 144.6"/>' +
          '<path class="wl-toe" d="M' + (x - 5.6) + ' 141.6 Q' + x + ' 139.6 ' + (x + 5.6) + ' 141.6"/>' +
          '<path class="wl-shine" d="M' + (x - 4.4) + ' 135.4 V137.6"/>' +
          '<path class="wl-rim" d="M' + (x - 8) + ' 130.8 H' + (x + 8) + ' Q' + (x + 8.9) + ' 132.1 ' + (x + 8) + ' 133.4 H' + (x - 8) + ' Q' + (x - 8.9) + ' 132.1 ' + (x - 8) + ' 130.8 Z"/>';
      }).join('') + '</g>'
    },
    {
      id: 'maryjanes', slot: 'feet', label: 'Mary Janes', icon: '40 124 80 26',
      lines: ['shiny shiny!', 'tap tap tap', 'best shoes for sundays'],
      svg: '<g class="feet-maryjanes">' + [58, 102].map(function (x) {
        // a frilly white sock in a glossy black shoe with a strap and a gold button
        var out = x < 80 ? -1 : 1;
        return '<path class="mj-sock" d="M' + (x - 8) + ' 133.4 a2 2 0 0 1 4 0 a2 2 0 0 1 4 0 a2 2 0 0 1 4 0 a2 2 0 0 1 4 0 V141 H' + (x - 8) + ' Z"/>' +
          '<path class="mj-shoe" d="M' + (x - 9.2) + ' 142 C' + (x - 9.2) + ' 138.2 ' + (x + 9.2) + ' 138.2 ' + (x + 9.2) + ' 142 C' + (x + 9.4) + ' 145.8 ' + (x + 5) + ' 146.8 ' + x + ' 146.8 C' + (x - 5) + ' 146.8 ' + (x - 9.4) + ' 145.8 ' + (x - 9.2) + ' 142 Z"/>' +
          '<path class="mj-strap" d="M' + (x - 7.8) + ' 136.8 Q' + x + ' 138.2 ' + (x + 7.8) + ' 136.8"/>' +
          '<circle class="mj-button" cx="' + (x + out * 5.6) + '" cy="137.2" r="1.3"/>' +
          '<path class="mj-shine" d="M' + (x - 5) + ' 142 Q' + (x - 3.6) + ' 140.6 ' + (x - 1) + ' 140.4"/>';
      }).join('') + '</g>'
    },
    {
      id: 'rollerskates', slot: 'feet', label: 'Roller skates', icon: '40 124 80 26',
      lines: ['wheee!', 'how do I stop?!', 'rolling to the shops'],
      svg: '<g class="feet-skates">' + [58, 102].map(function (x) {
        // a white boot with pink laces on a plate with two yellow wheels and a pink toe stop
        return '<ellipse class="rs-wheel" cx="' + (x - 5.6) + '" cy="145" rx="3.2" ry="2.5"/>' +
          '<ellipse class="rs-wheel" cx="' + (x + 5.6) + '" cy="145" rx="3.2" ry="2.5"/>' +
          '<circle class="rs-hub" cx="' + (x - 5.6) + '" cy="145" r=".9"/><circle class="rs-hub" cx="' + (x + 5.6) + '" cy="145" r=".9"/>' +
          '<circle class="rs-stop" cx="' + x + '" cy="145" r="2"/>' +
          '<path class="rs-boot" d="M' + (x - 8.4) + ' 132.6 H' + (x + 8.4) + ' V139.6 C' + (x + 8.8) + ' 142.4 ' + (x + 6) + ' 143 ' + x + ' 143 C' + (x - 6) + ' 143 ' + (x - 8.8) + ' 142.4 ' + (x - 8.4) + ' 139.6 Z"/>' +
          '<path class="rs-band" d="M' + (x - 8.4) + ' 132.6 H' + (x + 8.4) + ' V135 H' + (x - 8.4) + ' Z"/>' +
          '<path class="rs-lace" d="M' + (x - 2.8) + ' 137 h5.6 M' + (x - 2.8) + ' 139.2 h5.6"/>';
      }).join('') + '</g>'
    },
    {
      id: 'socks', slot: 'feet', label: 'Stripy socks', icon: '40 124 80 26',
      lines: ['sock slide!', 'toasty toes', 'one always goes missing'],
      svg: '<g class="feet-socks">' + [58, 102].map(function (x) {
        // a cream sock with mint stripes, a pink toe and a ribbed mint cuff
        var body = 'M' + (x - 8) + ' 133 H' + (x + 8) + ' V141 C' + (x + 8.6) + ' 145.6 ' + (x + 5) + ' 146.4 ' + x + ' 146.4 C' + (x - 5) + ' 146.4 ' + (x - 8.6) + ' 145.6 ' + (x - 8) + ' 141 Z';
        return '<path class="sk-sock" d="' + body + '"/>' +
          '<path class="sk-stripe" d="M' + (x - 7.4) + ' 137.4 H' + (x + 7.4) + ' M' + (x - 7.4) + ' 140 H' + (x + 7.4) + '"/>' +
          '<path class="sk-toe" d="M' + (x - 8.2) + ' 142.6 Q' + x + ' 141 ' + (x + 8.2) + ' 142.6 C' + (x + 7.6) + ' 145.8 ' + (x + 5) + ' 146.4 ' + x + ' 146.4 C' + (x - 5) + ' 146.4 ' + (x - 7.6) + ' 145.8 ' + (x - 8.2) + ' 142.6 Z"/>' +
          '<path class="sk-edge" d="' + body + '"/>' +
          '<path class="sk-cuff" d="M' + (x - 8.8) + ' 131.6 H' + (x + 8.8) + ' Q' + (x + 9.6) + ' 133.2 ' + (x + 8.8) + ' 134.8 H' + (x - 8.8) + ' Q' + (x - 9.6) + ' 133.2 ' + (x - 8.8) + ' 131.6 Z"/>' +
          '<path class="sk-rib" d="M' + (x - 5) + ' 132.4 v1.6 M' + (x - 1.7) + ' 132.4 v1.6 M' + (x + 1.7) + ' 132.4 v1.6 M' + (x + 5) + ' 132.4 v1.6"/>';
      }).join('') + '</g>'
    },
    {
      id: 'flippers', slot: 'feet', label: 'Flippers', icon: '32 126 96 26',
      lines: ['flap flap splash!', 'last one in is a crumb', 'is this the deep end?'],
      svg: '<g class="feet-flippers">' + [58, 102].map(function (x) {
        // an aqua swim fin lying flat, pointing at you and a little outwards: straight sides widening to a scalloped tip,
        // three pale ribs, and a darker cuff with its opening where the foot goes in
        var c = x + (x < 80 ? -2.4 : 2.4);
        return '<path class="fl-blade" d="M' + (x - 5.6) + ' 136.6 L' + (c - 13.2) + ' 144.8 Q' + (c - 13.8) + ' 148.6 ' + (c - 9.8) + ' 148.4 Q' + (c - 6.6) + ' 148.8 ' + (c - 4.8) + ' 147 Q' + c + ' 150 ' + (c + 4.8) + ' 147 Q' + (c + 6.6) + ' 148.8 ' + (c + 9.8) + ' 148.4 Q' + (c + 13.8) + ' 148.6 ' + (c + 13.2) + ' 144.8 L' + (x + 5.6) + ' 136.6 Z"/>' +
          '<path class="fl-rib" d="M' + (x - 3) + ' 140.4 L' + (c - 9) + ' 145.6 M' + x + ' 140.8 L' + c + ' 146.6 M' + (x + 3) + ' 140.4 L' + (c + 9) + ' 145.6"/>' +
          '<path class="fl-pocket" d="M' + (x - 6.4) + ' 133 Q' + x + ' 131.2 ' + (x + 6.4) + ' 133 L' + (x + 7) + ' 138.2 Q' + x + ' 140.8 ' + (x - 7) + ' 138.2 Z"/>' +
          '<path class="fl-hole" d="M' + (x - 4.2) + ' 133.8 Q' + x + ' 132.4 ' + (x + 4.2) + ' 133.8 Q' + x + ' 135.8 ' + (x - 4.2) + ' 133.8 Z"/>' +
          '<path class="fl-shine" d="M' + (x - 4) + ' 137.4 Q' + (x - 1.6) + ' 138.4 ' + (x + 1) + ' 138.3"/>';
      }).join('') + '</g>'
    },
    {
      id: 'pacifier', slot: 'mouth', label: 'Dummy', icon: '62 94 36 30',
      lines: ['goo goo', 'baby mode', 'so soothing…'],
      svg: '<g class="mouth-paci">' +
        '<ellipse class="paci-shield" cx="80" cy="106" rx="10.6" ry="6.6"/>' +
        '<path class="paci-shine" d="M72.4 104.6 Q73.6 102 76.6 101.4"/>' +
        '<circle class="paci-ring-o" cx="80" cy="113" r="5"/><circle class="paci-ring" cx="80" cy="113" r="5"/>' +
        '<circle class="paci-knob" cx="80" cy="106.6" r="2.8"/>' +
        '</g>'
    },
    {
      id: 'bubblegum', slot: 'mouth', label: 'Bubble gum', icon: '62 96 36 32',
      lines: ['don’t pop it!', 'biggest bubble yet', 'pop!'],
      svg: '<g class="mouth-gum">' +
        '<circle class="gum-bubble" cx="80" cy="112" r="10.6"/>' +
        '<path class="gum-shine" d="M73 108.4 Q74.4 105.2 78 104.2"/>' +
        '<circle class="gum-glint" cx="85.4" cy="117.4" r="1.3"/>' +
        '</g>'
    },
    {
      id: 'fish', slot: 'mouth', label: 'Fish', icon: '50 92 60 34',
      lines: ['caught it myself!', 'fresh catch!', 'not sharing'],
      svg: '<g class="mouth-fish mouth-wide"><g transform="rotate(-6 80 108)">' +
        '<path class="fish-fin" d="M66.6 108.6 L56 101 Q59.6 108.6 56 116.2 Z M75 102.4 Q80.6 95.6 88.6 101.4 Z"/>' +
        '<path class="fish-body" d="M64.6 108.6 C69 98.6 91 97.8 102 107.4 C103.4 108.4 103.4 109.4 102 110.4 C91 119.6 69 118.6 64.6 108.6 Z"/>' +
        '<path class="fish-belly" d="M69 112.6 C76 117.4 90 117.6 99.6 111.4 C90 114.6 78 114.8 69 112.6 Z"/>' +
        '<path class="fish-scale" d="M72 105.6 q2 2.4 0 5 M78.4 104.4 q2.2 2.8 0 5.8 M84.8 104.6 q2 2.6 0 5.4"/>' +
        '<path class="fish-gill" d="M91.6 102.6 Q88.6 108.4 91.6 114"/>' +
        '<path class="fish-eye" d="M95 105 l2.8 2.8 M97.8 105 l-2.8 2.8"/>' +
        '<path class="fish-shine" d="M73 102.6 Q79 100.4 85 101"/>' +
        '</g></g>'
    },
    {
      id: 'bone', slot: 'mouth', label: 'Bone', icon: '54 94 52 28',
      lines: ['mine!', 'best stick ever', 'chew chew chew'],
      svg: (function () {
        var parts = '<rect x="65" y="105.4" width="30" height="6.4" rx="1"/>' +
          '<circle cx="64" cy="105.2" r="4"/><circle cx="64" cy="112" r="4"/><circle cx="96" cy="105.2" r="4"/><circle cx="96" cy="112" r="4"/>';
        return '<g class="mouth-bone mouth-wide"><g transform="rotate(-7 80 108)"><g class="bone-edge">' + parts + '</g><g class="bone-fill">' + parts + '</g>' +
          '<path class="bone-shade" d="M66 111.4 H94"/><path class="bone-shine" d="M69 106.8 H83"/></g></g>';
      })()
    },
    {
      id: 'letter', slot: 'hand', label: 'Love letter', icon: '125.5 94.1 33.4 33.4',
      lines: ['special delivery!', 'you’ve got mail', 'sealed with a kiss'],
      // an envelope held up by its corner, the heart seal facing out
      svg: '<g class="hand-letter" transform="translate(133.4 123.6) rotate(-8)">' +
        '<rect class="letter-paper" x="-3" y="-21" width="27" height="19" rx="2"/>' +
        '<path class="letter-flap" d="M-2.2 -20 L10.5 -10.2 L23.2 -20"/>' +
        '<path class="letter-heart" d="' + heartPath(10.5, -10.6, 3.8) + '"/>' +
        '</g>'
    },
    {
      id: 'shades', slot: 'face', label: 'Heart shades', icon: '28 74 104 36',
      lines: ['too cool for school!', 'the future is bright!', 'no paparazzi, please!'],
      svg: '<g class="face-shades">' +
        '<path class="shades-arm" d="M45.5 87 L31 84 M114.5 87 L129 84"/>' +
        '<path class="shades-bridge" d="M70 87 Q80 82 90 87"/>' +
        '<path class="shades-lens" d="M58 104 C44 95 42 86 49 81.5 C53.5 79 57 81 58 84.5 C59 81 62.5 79 67 81.5 C74 86 72 95 58 104 Z"/>' +
        '<path class="shades-lens" d="M102 104 C88 95 86 86 93 81.5 C97.5 79 101 81 102 84.5 C103 81 106.5 79 111 81.5 C118 86 116 95 102 104 Z"/>' +
        '<path class="shades-shine" d="M50 86 Q51 83.5 53.5 83.5 M94 86 Q95 83.5 97.5 83.5"/>' +
        '</g>'
    },
    {
      id: 'redspecs', slot: 'face', label: 'Red specs', icon: '28 74 104 36',
      lines: ['very studious!', 'peering over my glasses…', 'sharp eyes, sharp mind.'],
      svg: '<g class="face-redspecs">' +
        // half-rim reading glasses: a thin red frame under clear lenses, worn a little low
        '<path class="specs-lens" d="M45 93 H71 C71 101 66 104 58 104 C50 104 45 101 45 93 Z"/>' +
        '<path class="specs-lens" d="M89 93 H115 C115 101 110 104 102 104 C94 104 89 101 89 93 Z"/>' +
        '<path class="specs-top" d="M45 93 H71 M89 93 H115"/>' +
        '<path class="specs-rim" d="M45 93 C45 101 50 104 58 104 C66 104 71 101 71 93 M89 93 C89 101 94 104 102 104 C110 104 115 101 115 93"/>' +
        '<path class="specs-rim" d="M71 94 Q80 89 89 94 M45 93.5 L31 89 M115 93.5 L129 89"/>' +
        '<path class="specs-shine" d="M49 96 Q50 99.5 53 101"/>' +
        '</g>'
    },
    {
      id: 'eyepatch', slot: 'face', label: 'Eye patch', icon: '18 66 132 40',
      lines: ['arr, matey!', 'yo ho, snacks ho!', 'I see half the treats!'],
      svg: '<g class="face-patch">' +
        '<path class="patch-strap" clip-path="url(#bodyClip)" d="M93 85 Q58 72 22 77 M112.5 90.5 L140 92"/>' +
        '<path class="patch" d="M91.5 89 C91.5 82 97 80 103 80.5 C110 81 114 85 113.5 91.5 C113 98.5 108 102 101.5 101.5 C95 101 91.5 96 91.5 89 Z"/>' +
        '<path class="patch-heart" d="M102.5 89 c-1.1 -1.8 -3.8 -.7 -2.7 1.1 l2.7 2.7 l2.7 -2.7 c1.1 -1.8 -1.6 -2.9 -2.7 -1.1z"/>' +
        '<path class="patch-shine" d="M95.5 86 Q96.5 83.6 99 83"/>' +
        '</g>'
    },
    {
      id: 'nerdspecs', slot: 'face', label: 'Taped specs', icon: '26 74 108 34',
      lines: ['well, actually…', 'I read the label!', 'these have seen things.'],
      svg: '<g class="face-nerd">' +
        '<path class="nerd-arm" d="M44 88 L30 85 M116 88 L130 85"/>' +
        '<rect class="nerd-lens" x="44" y="80.5" width="28" height="23" rx="7"/>' +
        '<rect class="nerd-lens" x="88" y="80.5" width="28" height="23" rx="7"/>' +
        '<path class="nerd-bridge" d="M72 88.5 Q80 85 88 88.5"/>' +
        '<rect class="nerd-tape" x="76.2" y="83" width="7.6" height="8.6" rx="1.6" transform="rotate(-8 80 87.3)"/>' +
        '<path class="nerd-tape-line" d="M78.4 84 L78.9 90.6 M81.4 83.6 L81.9 90.2" transform="rotate(-8 80 87.3)"/>' +
        '<path class="nerd-shine" d="M48.5 86 Q49 83.6 51.5 83 M92.5 86 Q93 83.6 95.5 83"/>' +
        '</g>'
    },
    {
      id: 'roundshades', slot: 'face', label: 'Round tints', icon: '28 74 104 36',
      lines: ['rose-tinted world!', 'very mysterious', 'groovy, baby!'],
      svg: '<g class="face-round">' +
        '<path class="round-arm" d="M46.5 88 L31 85 M113.5 88 L129 85"/>' +
        '<circle class="round-lens" cx="58" cy="92" r="12.6"/>' +
        '<circle class="round-lens" cx="102" cy="92" r="12.6"/>' +
        '<path class="round-bridge" d="M70.4 90 Q80 85.6 89.6 90"/>' +
        '<path class="round-shine" d="M49.6 87.4 Q51.4 83.6 55.4 82.6 M93.6 87.4 Q95.4 83.6 99.4 82.6"/>' +
        '<path class="round-shine" d="M52.4 99 Q55 101.6 58.8 101.8 M96.4 99 Q99 101.6 102.8 101.8" style="opacity:.35"/>' +
        '</g>'
    },
    {
      id: 'bandage', slot: 'face', label: 'Face bandage', icon: '92 88 40 32',
      lines: ['tough cookie!', "it doesn't even hurt", 'battle scar!'],
      // a little sticking plaster across one cheek
      svg: '<g class="face-bandage" transform="translate(116 101) rotate(-32)">' +
        '<rect class="band-strip" x="-12.5" y="-4.6" width="25" height="9.2" rx="4.6"/>' +
        '<rect class="band-pad" x="-4.6" y="-3.4" width="9.2" height="6.8" rx="1.4"/>' +
        '<path class="band-holes" d="M-9 -1.4 h.1 M-9 1.4 h.1 M9 -1.4 h.1 M9 1.4 h.1 M-2 -1 h.1 M2 1 h.1"/>' +
        '</g>'
    },
    {
      id: 'clownnose', slot: 'face', label: 'Clown nose', icon: '66 86 28 26',
      lines: ['honk honk!', 'squeeze my nose!', 'send in the clown!'],
      svg: '<g class="face-clownnose">' +
        '<circle class="cnose" cx="80" cy="98.4" r="5.4"/>' +
        '<ellipse class="cnose-shine" cx="78" cy="96.2" rx="1.7" ry="1.2"/>' +
        '</g>'
    },
    {
      id: 'monocle', slot: 'face', label: 'Monocle', icon: '80 74 52 58',
      lines: ['indubitably!', 'I say, old bean', 'most curious…'],
      svg: '<g class="face-monocle">' +
        '<path class="mono-chain" d="M111.6 100 C118 105 119.6 114 115.6 126"/>' +
        '<circle class="mono-lens" cx="102" cy="93.4" r="11.6"/>' +
        '<circle class="mono-rim" cx="102" cy="93.4" r="11.6"/>' +
        '<path class="mono-shine" d="M94.6 89.4 Q96.4 85.8 100.4 84.8"/>' +
        '</g>'
    },
    {
      id: 'starshades', slot: 'face', label: 'Star shades', icon: '28 72 104 38',
      lines: ['a star is born!', 'autographs later', 'superstar shopper!'],
      svg: '<g class="face-stars">' +
        '<path class="stars-arm" d="M46 89 L31 85.6 M114 89 L129 85.6 M70 91 Q80 87 90 91"/>' +
        '<path class="stars-lens" d="' + starPath(58, 92.6, 14.6, 8) + '"/>' +
        '<path class="stars-lens" d="' + starPath(102, 92.6, 14.6, 8) + '"/>' +
        '<path class="stars-shine" d="M52 89.6 Q53.4 87 56 86.4 M96 89.6 Q97.4 87 100 86.4"/>' +
        '</g>'
    },
    {
      id: 'heartshades', slot: 'face', label: 'Heart shades', icon: '28 74 104 36',
      lines: ['love is in the air', 'heart eyes!', 'smitten with snacks'],
      svg: '<g class="face-hearts">' +
        '<path class="stars-arm" d="M46 88 L31 85.6 M114 88 L129 85.6 M70 90 Q80 86 90 90"/>' +
        '<path class="hearts-lens" d="' + heartPath(58, 92.4, 12.4) + '"/>' +
        '<path class="hearts-lens" d="' + heartPath(102, 92.4, 12.4) + '"/>' +
        '<path class="hearts-shine" d="M48.6 88.6 Q49.6 85.4 52.6 84.6 M92.6 88.6 Q93.6 85.4 96.6 84.6"/>' +
        '</g>'
    },
    {
      id: 'sleepmask', slot: 'face', label: 'Sleep mask', icon: '30 72 100 40',
      lines: ['five more minutes…', 'do not disturb', 'beauty sleep'],
      svg: '<g class="face-smask">' +
        '<path class="smask-strap" clip-path="url(#bodyClip)" d="M27 87.4 Q33 85.6 41 87 M119 87 Q127 85.6 133 87.4"/>' +
        '<path class="smask" d="M40 87 C40 80.6 46 79.6 58 79.6 C68 79.6 74 82.4 80 82.4 C86 82.4 92 79.6 102 79.6 C114 79.6 120 80.6 120 87 L120 95 C120 102 114 105 104 105 C94 105 88 101 80 99.6 C72 101 66 105 56 105 C46 105 40 102 40 95 Z"/>' +
        '<path class="smask-lid" d="M51 91.6 Q58 97.6 65 91.6 M95 91.6 Q102 97.6 109 91.6"/>' +
        '<path class="smask-lash" d="M52.8 94.6 l-1.6 2 M58 96 v2.6 M63.2 94.6 l1.6 2 M96.8 94.6 l-1.6 2 M102 96 v2.6 M107.2 94.6 l1.6 2"/>' +
        '<path class="smask-shine" d="M45 85.6 Q46.6 83.2 50 82.8"/>' +
        '</g>'
    },
    {
      id: 'glasses3d', slot: 'face', label: '3D glasses', icon: '24 76 112 32',
      lines: ['it’s coming at me!', 'popcorn, please', 'whoa, so deep'],
      svg: '<g class="face-3d">' +
        '<path class="stars-arm" d="M38 88 L29 85.6 M122 88 L131 85.6"/>' +
        '<path class="g3d-card" d="M41 81.6 H119 Q123 81.6 123 85.6 V98 Q123 102.4 119 102.4 H93 Q88.6 102.4 86.6 98 Q80 93 73.4 98 Q71.4 102.4 67 102.4 H41 Q37 102.4 37 98 V85.6 Q37 81.6 41 81.6 Z"/>' +
        '<rect class="g3d-lens r" x="43" y="85.4" width="26" height="13.2" rx="3.4"/>' +
        '<rect class="g3d-lens c" x="91" y="85.4" width="26" height="13.2" rx="3.4"/>' +
        '<path class="g3d-shine" d="M47 91 Q47.6 88.6 50 88 M95 91 Q95.6 88.6 98 88"/>' +
        '</g>'
    },
    {
      id: 'cheekstickers', slot: 'face', label: 'Cheek stickers', icon: '32 93 96 20',
      lines: ['sparkly!', 'stuck on you', 'festival face'],
      svg: '<g class="face-stickers">' +
        '<path class="csticker star" transform="rotate(-10 44 102)" d="' + starPath(44, 102, 6.8, 3.4) + '"/>' +
        '<path class="csticker heart" transform="rotate(12 116 102)" d="' + heartPath(116, 102, 5.8) + '"/>' +
        '</g>'
    },
    {
      id: 'snorkel', slot: 'face', label: 'Snorkel mask', icon: '30 52 120 58',
      lines: ['blub blub', 'diving for snacks', 'I see fishies!'],
      svg: '<g class="face-snorkel">' +
        '<path class="snork-strap" clip-path="url(#bodyClip)" d="M25 90 Q31 88.4 39 90 M121 90 Q129 88.4 135 90"/>' +
        '<path class="snork-tube-o" d="M121 98 C132 98 136 93 136 84 V60"/><path class="snork-tube" d="M121 98 C132 98 136 93 136 84 V60"/>' +
        '<path class="snork-tip" d="M136 66 V60"/>' +
        '<path class="snork-lens" d="M48 79 H112 Q122 79 122 89 V95 Q122 105 112 105 H97 Q90 105 86 99.6 Q80 95 74 99.6 Q70 105 63 105 H48 Q38 105 38 95 V89 Q38 79 48 79 Z"/>' +
        '<path class="snork-rim" d="M48 79 H112 Q122 79 122 89 V95 Q122 105 112 105 H97 Q90 105 86 99.6 Q80 95 74 99.6 Q70 105 63 105 H48 Q38 105 38 95 V89 Q38 79 48 79 Z"/>' +
        '<path class="snork-shine" d="M45 90 Q45.6 85.6 50 84.4 M54 84 h3"/>' +
        '</g>'
    },
    // ---- build 774: three packs (WardrobePacks below). Drawn with the fr-* outline classes; fills are set on the shapes ----
    {
      id: 'bathrobe', slot: 'body', label: 'Fluffy robe', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['fresh from the bath', 'so fluffy!', 'spa day!'],
      // a pink towelling robe with a cream shawl collar that tapers away, a rose belt tied in a bow and a few soft loops of towelling
      svg: frock('bathrobe', FR_V, '#f7c3cc', frHem('#f2a7b5', 4, 1.02),
        '<path class="fr-mark" stroke="#fbdde2" stroke-width="2" d="M24 114 h.1 M33 121 h.1 M46 118 h.1 M57 126 h.1 M103 126 h.1 M114 118 h.1 M127 121 h.1 M136 114 h.1 M68 131 h.1 M92 131 h.1"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="6.4" d="M6 112 Q80 142 154 112"/><path class="fr-mark" stroke="#ee8fa6" stroke-width="3.8" d="M6 112 Q80 142 154 112"/>',
        frBoth('<path class="fr-part" fill="#fff6ea" d="M33 106.8 Q51 108.4 66 111.4 L80 121 L77 126.8 L61 116.6 Q47 112.6 33 106.8 Z"/>') +
        '<path class="fr-part" fill="#ee8fa6" d="M77.6 128 C75.4 131.6 74.6 134.6 74.6 138.6 L78.6 137.4 L79.6 129 Z M82.4 128 C84.6 131.6 85.4 134.6 85.4 138.6 L81.4 137.4 L80.4 129 Z"/>' + frBow(80, 127.4, '#ee8fa6'))
    },
    {
      id: 'teddyfriend', slot: 'hat', label: 'Teddy friend', icon: '54 -2 52 48',
      lines: ['my teddy comes too', 'bear hug!', 'he keeps watch at night'],
      // a small teddy sitting on his head: round ears, a cream snout and paw pads, a pink bow
      svg: '<g class="hat-teddy">' +
        '<ellipse class="fr-part" fill="#c9905e" cx="80" cy="32" rx="11.4" ry="9.4"/>' +
        '<ellipse class="fr-part" fill="#c9905e" cx="68.4" cy="30" rx="4" ry="5.6" transform="rotate(24 68.4 30)"/><ellipse class="fr-part" fill="#c9905e" cx="91.6" cy="30" rx="4" ry="5.6" transform="rotate(-24 91.6 30)"/>' +
        '<ellipse class="fr-part" fill="#c9905e" cx="70.6" cy="39.4" rx="5.6" ry="4.4"/><ellipse class="fr-part" fill="#c9905e" cx="89.4" cy="39.4" rx="5.6" ry="4.4"/>' +
        '<ellipse fill="#f3d2a8" cx="70.4" cy="39.8" rx="2.9" ry="2.2"/><ellipse fill="#f3d2a8" cx="89.6" cy="39.8" rx="2.9" ry="2.2"/>' +
        '<circle class="fr-part" fill="#c9905e" cx="70.4" cy="7.6" r="4.8"/><circle class="fr-part" fill="#c9905e" cx="89.6" cy="7.6" r="4.8"/>' +
        '<circle fill="#f3d2a8" cx="70.6" cy="7.8" r="2.2"/><circle fill="#f3d2a8" cx="89.4" cy="7.8" r="2.2"/>' +
        '<ellipse class="fr-part" fill="#c9905e" cx="80" cy="16.4" rx="12.6" ry="11.2"/>' +
        '<ellipse class="fr-thin" fill="#f3d2a8" cx="80" cy="20.2" rx="5.2" ry="3.9"/>' +
        '<ellipse fill="var(--pet-ink)" cx="80" cy="18.7" rx="1.7" ry="1.2"/><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1" d="M80 19.6 v1.5 M78.3 21.8 Q80 22.9 81.7 21.8"/>' +
        '<circle fill="var(--pet-ink)" cx="74.6" cy="15.4" r="1.35"/><circle fill="var(--pet-ink)" cx="85.4" cy="15.4" r="1.35"/>' +
        '<ellipse fill="#f6a3a8" opacity=".75" cx="71.6" cy="19.6" rx="2" ry="1.3"/><ellipse fill="#f6a3a8" opacity=".75" cx="88.4" cy="19.6" rx="2" ry="1.3"/>' +
        frBow(80, 27.6, '#f47f95') +
        '</g>'
    },
    {
      id: 'fairylights', slot: 'neck', label: 'Fairy lights', icon: '10 100 140 40', mini: '44 112 72 26',
      lines: ['cosy glow', 'my own night light', 'do not unplug me'],
      // a string of fairy lights draped round his neck: a dark green wire with seven little bulbs hanging from it, warm yellow, pink and
      // blue in turn, each with a soft glow and a tiny cap
      svg: '<g class="neck-fairylights"><g clip-path="url(#bodyClip)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="2.6" d="M14 107 Q80 135 146 107"/>' +
        '<path class="fr-mark" stroke="#5f8f6e" stroke-width="1.2" d="M14 107 Q80 135 146 107"/>' +
        [.14, .26, .38, .5, .62, .74, .86].map(function (t, i) {
          var p = neckAt(t), x = p[0].toFixed(1), y = p[1], tone = ['#ffe08a', '#ffb3cf', '#a9d8f5'][i % 3], lean = ((t - .5) * -36).toFixed(0);
          return '<circle fill="' + tone + '" opacity=".45" cx="' + x + '" cy="' + (y + 6).toFixed(1) + '" r="6.4"/>' +
            '<g transform="rotate(' + lean + ' ' + x + ' ' + y.toFixed(1) + ') translate(' + x + ' ' + y.toFixed(1) + ') scale(1.35) translate(' + (-p[0]).toFixed(1) + ' ' + (-y).toFixed(1) + ')"><rect class="fr-thin" fill="#5f8f6e" x="' + (p[0] - 1.5).toFixed(1) + '" y="' + (y + .4).toFixed(1) + '" width="3" height="2.4" rx=".6"/>' +
            '<path class="fr-thin" fill="' + tone + '" d="M' + (p[0] - 1.7).toFixed(1) + ' ' + (y + 2.8).toFixed(1) + ' h3.4 q1.6 2.4 0 4.6 q-1.7 1.7 -3.4 0 q-1.6 -2.2 0 -4.6 Z"/>' +
            '<path class="fr-mark" stroke="#fffaf2" stroke-width=".9" d="M' + (p[0] - .9).toFixed(1) + ' ' + (y + 4.2).toFixed(1) + ' v1.6"/></g>';
        }).join('') +
        '</g></g>'
    },
    {
      id: 'toothbrush', slot: 'mouth', label: 'Toothbrush', icon: '66 94 48 30', mini: '70 98 38 22',
      lines: ['brush brush brush', 'minty fresh!', 'two whole minutes'],
      svg: '<g class="mouth-brush">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="5.6" d="M82 106.4 L103 114.4"/><path class="fr-mark" stroke="#7fd3c0" stroke-width="3" d="M82 106.4 L103 114.4"/>' +
        '<path class="fr-mark" stroke="#fffaf2" stroke-width="3" d="M95 111.4 L98.4 112.7"/>' +
        '<circle class="fr-thin" fill="#fff" cx="77" cy="107.4" r="2.9"/><circle class="fr-thin" fill="#fff" cx="82" cy="109" r="2.3"/><circle class="fr-thin" fill="#fff" cx="73.4" cy="104.6" r="1.6"/>' +
        '<circle fill="#fff" cx="79.4" cy="107.6" r="2.4"/>' +
        '</g>'
    },
    {
      id: 'bearslippers', slot: 'feet', label: 'Bear slippers', icon: '40 124 80 26', mini: '46 130 24 20',
      lines: ['grr! cosy grr', 'bear feet', 'pad pad pad'],
      svg: '<g class="feet-bear">' + [58, 102].map(function (x) {
        // a round brown slipper with two ears and a sleepy bear face
        return '<circle class="fr-part" fill="#c9905e" cx="' + (x - 6) + '" cy="136.4" r="3"/><circle class="fr-part" fill="#c9905e" cx="' + (x + 6) + '" cy="136.4" r="3"/>' +
          '<circle fill="#f3d2a8" cx="' + (x - 6) + '" cy="136.6" r="1.3"/><circle fill="#f3d2a8" cx="' + (x + 6) + '" cy="136.6" r="1.3"/>' +
          '<ellipse class="fr-part" fill="#c9905e" cx="' + x + '" cy="141.6" rx="9.6" ry="5.4"/>' +
          '<ellipse class="fr-thin" fill="#f3d2a8" cx="' + x + '" cy="143.2" rx="3.2" ry="2.3"/>' +
          '<ellipse fill="var(--pet-ink)" cx="' + x + '" cy="142.5" rx="1.1" ry=".8"/>' +
          '<circle fill="var(--pet-ink)" cx="' + (x - 3.8) + '" cy="140.6" r=".9"/><circle fill="var(--pet-ink)" cx="' + (x + 3.8) + '" cy="140.6" r=".9"/>';
      }).join('') + '</g>'
    },
    {
      id: 'apron', slot: 'body', label: 'Tea apron', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['one lump or two?', 'tea is served!', 'mind the crumbs'],
      // a rose dress under a white pinafore with a frilled hem, stitched sides, two buttons and a heart pocket
      svg: frock('apron', FR_ROUND, '#ef9fb2', frRuffle('#fffaf2', '#e6d3bd'),
        '<path class="fr-part" fill="#fffaf2" d="M56 100 Q51 122 46 142 H114 Q109 122 104 100 Z"/>' +
        '<path class="fr-mark" stroke="#f2b3c2" stroke-width="1.1" stroke-dasharray="1.6 2.2" d="M59.6 104 Q55.4 122 51.6 139 M100.4 104 Q104.6 122 108.4 139"/>',
        '<path class="fr-mark" stroke="#fffaf2" stroke-width="2.2" d="M17.4 108.4 Q80 120.4 142.6 108.4"/>' +
        '<path class="fr-thin" fill="#ff8fb0" d="' + heartPath(80, 127.4, 4.4) + '"/>' +
        '<circle class="fr-thin" fill="#ff8fb0" cx="68.6" cy="119" r="1.5"/><circle class="fr-thin" fill="#ff8fb0" cx="91.4" cy="119" r="1.5"/>')
    },
    {
      id: 'teacup', slot: 'hat', label: 'Teacup', icon: '50 0 64 46',
      lines: ['do not spill!', 'steady… steady…', 'a cup of calm'],
      // a full cup on its saucer, balanced on his head, with a curl of steam
      svg: '<g class="hat-teacup" transform="rotate(-4 80 38)">' +
        '<path class="fr-mark" stroke="#c9a58f" stroke-width="3.6" opacity=".45" d="M75 13.4 q-2.6 -3 0 -6 q2.6 -3 0 -6 M85 13.4 q-2.6 -3 0 -6"/><path class="fr-mark" stroke="#fffaf2" stroke-width="2" d="M75 13.4 q-2.6 -3 0 -6 q2.6 -3 0 -6 M85 13.4 q-2.6 -3 0 -6"/>' +
        '<ellipse class="fr-part" fill="#fffaf2" cx="80" cy="38.4" rx="23" ry="5.2"/>' +
        '<path class="fr-mark" stroke="#f2a9bd" stroke-width="1.4" d="M61 39.6 Q80 44 99 39.6"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="5.6" d="M95 23.4 Q104.6 22.6 103.6 28.4 Q102.6 33.4 93 32.4"/><path class="fr-mark" stroke="#fffaf2" stroke-width="2.8" d="M95 23.4 Q104.6 22.6 103.6 28.4 Q102.6 33.4 93 32.4"/>' +
        '<path class="fr-part" fill="#fffaf2" d="M63.4 19.4 H96.6 Q97 38.6 80 38.6 Q63 38.6 63.4 19.4 Z"/>' +
        '<ellipse class="fr-part" fill="#d39a63" cx="80" cy="19.4" rx="16.6" ry="3.9"/>' +
        '<path class="fr-mark" stroke="#e8bd8e" stroke-width="1.3" d="M69 19 Q73 17.4 78 17.4"/>' +
        '<path class="fr-mark" stroke="#f2a9bd" stroke-width="1.5" d="M65 27 Q80 31.6 95 27"/>' +
        frFlower(80, 32.6, '#f58fae') +
        '</g>'
    },
    {
      id: 'biscuit', slot: 'mouth', label: 'Biscuit', icon: '64 98 36 28',
      lines: ['dunk it!', 'crunch crunch', 'just one more'],
      svg: '<g class="mouth-biscuit">' +
        '<path class="fr-part" fill="#e6b877" d="M82.4 102.6 a8.6 8.6 0 1 1 -8.8 6.4 a3 3 0 0 0 4.4 -2.4 a3 3 0 0 0 4.4 -4 Z"/>' +
        '<path class="fr-mark" stroke="#f4d5a4" stroke-width="1.4" d="M88.6 108 Q90.4 110.6 89.6 113.6"/>' +
        '<path class="fr-mark" stroke="#7a4f38" stroke-width="2.3" d="M84.6 107.4 h.1 M80 112.4 h.1 M85.6 114.6 h.1 M79.4 117.2 h.1 M87.6 110.8 h.1"/>' +
        '</g>'
    },
    {
      id: 'lacecollar', slot: 'neck', label: 'Lace collar', icon: '10 100 140 40', mini: '44 110 72 28',
      lines: ['prim and proper', 'so neat!', 'sunday best'],
      // a round white collar in two halves with a scalloped lace edge and a small bow where they meet
      svg: '<g class="neck-lace"><g clip-path="url(#bodyClip)">' +
        (function () {
          // scallops along the lower edge: outlined under the collar, filled again on top so the collar's own lower line is hidden
          var pts = [[16, 111.6], [22.4, 116.4], [29.6, 120.4], [37.4, 123.8], [45.6, 126.6], [54, 128.8], [62.4, 130.4], [70.4, 130.8]], edge = '', fill = '', holes = '';
          pts.forEach(function (p) {
            edge += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.2"/>'; fill += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5"/>';
            holes += 'M' + p[0] + ' ' + (p[1] + .8).toFixed(1) + ' h.1 ';
          });
          return frBoth('<g fill="var(--pet-ink)">' + edge + '</g>' +
            '<path class="fr-part" fill="#fffaf5" d="M12 104 Q46 119.6 79.2 120.8 L77.6 130.4 Q70.6 132.4 61 130 Q36 125 19.4 114.6 Q12.6 110.6 12 104 Z"/>' +
            '<g fill="#fffaf5">' + fill + '</g>' +
            '<path class="fr-mark" stroke="#f2b3c2" stroke-width="1.7" d="' + holes + '"/>' +
            '<path class="fr-mark" stroke="#f3dbe3" stroke-width="1.1" d="M18 109.6 Q46 122.6 77.6 124.4"/>');
        })() +
        '</g>' + frBow(80, 123.2, '#f47f95') + '</g>'
    },
    {
      id: 'balletflats', slot: 'feet', label: 'Ribbon flats', icon: '40 128 80 22', mini: '47 134 22 16',
      lines: ['on my tippy toes', 'a little twirl', 'light as a feather'],
      svg: '<g class="feet-flats">' + [58, 102].map(function (x) {
        return '<path class="fr-part" fill="#f8a9c0" d="M' + (x - 9.2) + ' 142 C' + (x - 9.2) + ' 137.6 ' + (x + 9.2) + ' 137.6 ' + (x + 9.2) + ' 142 C' + (x + 9.4) + ' 145.8 ' + (x + 5) + ' 146.8 ' + x + ' 146.8 C' + (x - 5) + ' 146.8 ' + (x - 9.4) + ' 145.8 ' + (x - 9.2) + ' 142 Z"/>' +
          '<ellipse class="fr-thin" fill="#fde3ea" cx="' + x + '" cy="140" rx="5.4" ry="1.7"/>' +
          '<path class="fr-mark" stroke="#fde3ea" stroke-width="1.3" d="M' + (x - 6.6) + ' 143.6 Q' + (x - 5.8) + ' 145 ' + (x - 3.6) + ' 145.4"/>' +
          '<path class="fr-thin" fill="#fffaf2" d="M' + x + ' 142.6 c-2 -2.4 -5.2 -2.4 -4.8 -.4 c.2 1.5 2.9 1.5 4.8 .4 Z M' + x + ' 142.6 c2 -2.4 5.2 -2.4 4.8 -.4 c-.2 1.5 -2.9 1.5 -4.8 .4 Z"/>' +
          '<circle class="fr-thin" fill="#fffaf2" cx="' + x + '" cy="142.6" r="1.1"/>';
      }).join('') + '</g>'
    },
    {
      id: 'ballgown', slot: 'body', label: 'Ball gown', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['shall we dance?', 'home by midnight!', 'belle of the ball'],
      // a lilac gown with a pale ruffled hem, a gold neckline, swags of sparkle and a rose-pink bow
      svg: frock('ballgown', FR_V, '#c3acee', frRuffle('#e9defb', '#b39be0'),
        '<path class="fr-mark" stroke="#d9cbf6" stroke-width="5" d="M10 121 Q30 134 52 127 Q66 140 80 131 Q94 140 108 127 Q130 134 150 121"/>' +
        '<path fill="#fffaf2" d="' + [[25, 113], [40, 120], [57, 119], [103, 119], [120, 120], [135, 113], [68, 128], [92, 128]].map(function (p, i) { return starPath(p[0], p[1], i % 2 ? 1.7 : 2.3, i % 2 ? .7 : 1); }).join(' ') + '"/>',
        '<path class="fr-mark" stroke="#ffd87a" stroke-width="1.9" d="M17 107.8 Q46 109.4 65.4 113 L80 123.4 L94.6 113 Q114 109.4 143 107.8"/>' + frBow(80, 124, '#ff9fbd'))
    },
    {
      id: 'tiara', slot: 'hat', label: 'Tiara', icon: '52 6 56 40',
      lines: ['your highness!', 'princess of snacks', 'bow, everyone'],
      svg: '<g class="hat-tiara">' +
        '<path class="fr-part" fill="#eef2fa" d="M57.6 42 Q61.6 31 66.4 35 Q69.4 24.6 74.2 31 Q76.6 17 80 14.6 Q83.4 17 85.8 31 Q90.6 24.6 93.6 35 Q98.4 31 102.4 42 Q80 34.6 57.6 42 Z"/>' +
        '<path class="fr-mark" stroke="#c9d3e6" stroke-width="1.2" d="M62 39.6 Q80 33.4 98 39.6"/>' +
        '<path class="fr-thin" fill="#ff8fb0" d="' + heartPath(80, 26.6, 3.6) + '"/>' +
        '<circle class="fr-thin" fill="#9fd3ea" cx="70.4" cy="33.4" r="1.9"/><circle class="fr-thin" fill="#9fd3ea" cx="89.6" cy="33.4" r="1.9"/>' +
        '<circle class="fr-thin" fill="#fffaf2" cx="80" cy="13.4" r="2.3"/>' +
        '<path fill="#fffaf2" d="' + starPath(104, 17, 3.2, 1.2) + '"/>' +
        '</g>'
    },
    {
      id: 'pillbox', slot: 'hat', label: 'Feather hat', icon: '48 0 72 48',
      lines: ['off to the races!', 'ever so chic', 'mind the feather'],
      // a small lilac pillbox worn at a tilt, with a ribbon band, a bow and a curled white feather
      svg: '<g class="hat-pillbox" transform="rotate(-9 80 38) translate(-5 -1)">' +
        '<path class="fr-part" fill="#fffaf2" d="M95 25 C97 10 108 2 117 6.4 C120 9 116 12 113 11.4 C107 14 104 22 99.4 30 Z"/>' +
        '<path class="fr-mark" stroke="#e6d8cb" stroke-width="1.2" d="M98 26.4 C101 16 106 10.6 113 8.6 M102.6 19 l3.4 1 M105.6 14.6 l3 1.6"/>' +
        '<path class="fr-part" fill="#bfa6ec" d="M62 37 V25 Q62 20 80 20 Q98 20 98 25 V37 Q98 42 80 42 Q62 42 62 37 Z"/>' +
        '<ellipse class="fr-part" fill="#d6c6f5" cx="80" cy="25" rx="18" ry="4.8"/>' +
        '<path class="fr-mark" stroke="#f58fae" stroke-width="3.4" d="M62.8 35.6 Q80 41.2 97.2 35.6"/>' +
        '<path class="fr-mark" stroke="#e9defb" stroke-width="1.3" d="M67 23.8 Q72 22 78 21.8"/>' +
        '<g transform="translate(69 36.6) scale(1.15)">' + frBow(0, 0, '#f58fae') + '</g>' +
        '</g>'
    },
    {
      id: 'gemnecklace', slot: 'neck', label: 'Gem necklace', icon: '44 106 72 36', mini: '67 115 26 24',
      lines: ['it sparkles!', 'a family jewel', 'ooh, shiny'],
      svg: '<g class="neck-gem">' +
        '<path class="locket-chain" clip-path="url(#bodyClip)" d="M16 107 Q80 133 144 107"/>' +
        '<path class="fr-part" fill="#7fc4f0" d="M80 120.4 C86.4 126.6 87.6 130.4 85 133.4 C82.6 136 77.4 136 75 133.4 C72.4 130.4 73.6 126.6 80 120.4 Z"/>' +
        '<path class="fr-mark" stroke="#d6efff" stroke-width="1.1" d="M80 121.8 L76.6 128.4 L80 134.6 L83.4 128.4 Z M74.6 128.4 H85.4"/>' +
        '<circle class="locket-ring" cx="80" cy="119.6" r="2.1"/>' +
        '<path fill="#fffaf2" d="' + starPath(88.6, 123, 2.3, .9) + '"/>' +
        '</g>'
    },
    {
      id: 'masquerade', slot: 'face', label: 'Masquerade mask', icon: '28 54 104 56',
      lines: ['who could it be?', 'a mystery guest', 'you will never guess'],
      // a lilac half mask with gold round the eyes, a gem between them and a fan of three feathers above it
      svg: '<g class="face-masq" transform="translate(0 2)">' +
        '<g transform="rotate(-30 80 86)"><path class="fr-part" fill="#fffaf2" d="M80 86 C74.6 78 75 69 80 64 C85 69 85.4 78 80 86 Z"/><path class="fr-mark" stroke="#e6d8cb" stroke-width="1" d="M80 84 V68"/></g>' +
        '<g transform="rotate(30 80 86)"><path class="fr-part" fill="#fffaf2" d="M80 86 C74.6 78 75 69 80 64 C85 69 85.4 78 80 86 Z"/><path class="fr-mark" stroke="#e6d8cb" stroke-width="1" d="M80 84 V68"/></g>' +
        '<path class="fr-part" fill="#ff9fbd" d="M80 87 C73.4 77 74 65 80 58.6 C86 65 86.6 77 80 87 Z"/>' +
        '<path class="fr-mark" stroke="#ffd0de" stroke-width="1.1" d="M80 84 V63 M80 72 l-2.6 -2.4 M80 72 l2.6 -2.4 M80 78 l-2.8 -2.4 M80 78 l2.8 -2.4"/>' +
        '<path class="fr-part" fill="#b99be8" fill-rule="evenodd" d="M37 85 C42 76.4 60 76.6 70 81.6 Q80 85.6 90 81.6 C100 76.6 118 76.4 123 85 C127 93.6 118 104.6 104 104.6 C94 104.6 88 99 80 95.4 C72 99 66 104.6 56 104.6 C42 104.6 33 93.6 37 85 Z ' +
        'M49.4 91.4 a8.6 7 0 1 0 17.2 0 a8.6 7 0 1 0 -17.2 0 Z M93.4 91.4 a8.6 7 0 1 0 17.2 0 a8.6 7 0 1 0 -17.2 0 Z"/>' +
        '<ellipse class="fr-mark" stroke="#ffd87a" stroke-width="1.5" cx="58" cy="91.4" rx="10.6" ry="9"/><ellipse class="fr-mark" stroke="#ffd87a" stroke-width="1.5" cx="102" cy="91.4" rx="10.6" ry="9"/>' +
        '<path class="fr-thin" fill="#ffd87a" d="M80 84.4 l2.6 3.2 l-2.6 3.2 l-2.6 -3.2 Z"/>' +
        '<path class="fr-mark" stroke="#d9c8f7" stroke-width="1.5" d="M42 86 Q44.6 81.6 50 80.6"/>' +
        '</g>'
    },
    {
      id: 'glassslippers', slot: 'feet', label: 'Glass slippers', icon: '40 128 80 22', mini: '47 134 22 16',
      lines: ['a perfect fit!', 'do not lose one', 'clink clink'],
      svg: '<g class="feet-glass">' + [58, 102].map(function (x) {
        return '<path class="fr-glass" fill="#e2f3fd" d="M' + (x - 9.2) + ' 142 C' + (x - 9.2) + ' 137.4 ' + (x + 9.2) + ' 137.4 ' + (x + 9.2) + ' 142 C' + (x + 9.4) + ' 145.8 ' + (x + 5) + ' 146.8 ' + x + ' 146.8 C' + (x - 5) + ' 146.8 ' + (x - 9.4) + ' 145.8 ' + (x - 9.2) + ' 142 Z"/>' +
          '<ellipse class="fr-glass" fill="#f6fbff" cx="' + x + '" cy="140" rx="5.6" ry="1.7"/>' +
          '<path class="fr-mark" stroke="#a9d8f4" stroke-width="1.2" d="M' + (x - 4) + ' 145.2 Q' + x + ' 146.2 ' + (x + 4) + ' 145.2"/>' +
          '<path class="fr-mark" stroke="#fff" stroke-width="1.6" d="M' + (x - 7) + ' 142.6 Q' + (x - 6.4) + ' 144.4 ' + (x - 4.4) + ' 145"/>' +
          '<path class="fr-glass" fill="#fff" d="' + heartPath(x + 1.4, 143, 2) + '"/>';
      }).join('') + '</g>'
    },
    // ---- build 778: two duo packs, each with two themes (Knights & Wizards, Chocolate & Vanilla) ----
    {
      id: 'tabard', slot: 'body', label: 'Knight tabard', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['for the kingdom!', 'sir snacks-a-lot', 'clank clank'],
      // silver mail with a rose tabard (the colour of the knight helmet's plume) down the front, gold stitching and a gold heart for a crest
      svg: frock('tabard', FR_ROUND, '#cdd5e3', frHem('#aab4c8', 4, 1.02),
        '<path class="fr-mark" stroke="#a9b4c9" stroke-width="1.1" d="' + (function () {
          var d = '';
          [108, 114, 120, 126, 132].forEach(function (y, r) { for (var x = (r % 2 ? 12 : 16); x < 150; x += 8) d += 'M' + x + ' ' + y + ' q2 2.6 4 0 '; });
          return d;
        })() + '"/>' +
        '<path class="fr-part" fill="#ee6b86" d="M56 100 Q51 122 46 142 H114 Q109 122 104 100 Z"/>' +
        '<path class="fr-mark" stroke="#ffd36b" stroke-width="1.3" stroke-dasharray="2.4 2" d="M59.8 104 Q55.6 122 51.8 139 M100.2 104 Q104.4 122 108.2 139"/>',
        '<path class="fr-thin" fill="#ffd36b" d="' + heartPath(80, 124.6, 5.2) + '"/>' +
        '<path class="fr-mark" stroke="#fff3c2" stroke-width="1.1" d="M76.4 122.8 Q77 121 78.6 120.6"/>')
    },
    {
      id: 'scabbard', slot: 'neck', spot: 'hip', label: 'Scabbard', icon: '14 104 132 40', mini: '30 108 34 36',
      lines: ['none shall pass!', 'sheathed and snacky', 'my trusty blade'],
      // a brown sword belt with a gold buckle and a scabbard at his hip (his right), leaning back: gold throat and tip. His sword's hilt shows
      // in it, except while he holds the toy sword (styles.css, scab-hilt)
      svg: '<g class="neck-scabbard">' +
        '<path class="fr-mark" clip-path="url(#bodyClip)" stroke="var(--pet-ink)" stroke-width="5.2" d="M14 114 Q80 138 146 114"/>' +
        '<path class="fr-mark" clip-path="url(#bodyClip)" stroke="#8a5a3c" stroke-width="3" d="M14 114 Q80 138 146 114"/>' +
        '<rect class="fr-thin" fill="#ffd36b" x="76.4" y="122.6" width="7.2" height="6.8" rx="1.4"/><rect fill="#8a5a3c" x="78.4" y="124.6" width="3.2" height="2.8" rx=".5"/>' +
        '<g transform="translate(47 121.4) rotate(22)">' +
        '<g class="scab-hilt"><rect class="fr-thin" fill="#a8703f" x="-1.7" y="-10.4" width="3.4" height="7" rx="1"/><circle class="fr-thin" fill="#ffd36b" cx="0" cy="-11.4" r="2.2"/>' +
        '<rect class="fr-thin" fill="#ffd36b" x="-6" y="-5" width="12" height="3.2" rx="1.4"/></g>' +
        '<path class="fr-part" fill="#8a5a3c" d="M-3.3 -1 H3.3 L2.7 14.6 Q2.4 19.4 0 20.8 Q-2.4 19.4 -2.7 14.6 Z"/>' +
        '<path class="fr-mark" stroke="#b98560" stroke-width="1.1" d="M-.9 5 V12.6"/>' +
        '<path class="fr-thin" fill="#ffd36b" d="M-2.75 15 H2.75 Q2.4 19.4 0 20.8 Q-2.4 19.4 -2.75 15 Z"/>' +
        '<rect class="fr-thin" fill="#ffd36b" x="-4" y="-2" width="8" height="4.2" rx="1.2"/>' +
        '</g></g>'
    },
    {
      id: 'toysword', slot: 'hand', label: 'Toy sword', icon: '106.8 76.6 64.1 64.1',
      lines: ['en garde!', 'have at thee!', 'it is only foam'],
      // a foam sword held up by its grip: a wide blade, a gold guard and pommel
      svg: '<g class="hand-toysword" transform="translate(133.4 123.6) rotate(20)">' +
        '<path class="fr-part" fill="#e6ebf3" d="M-4 -9 V-38 L0 -44.4 L4 -38 V-9 Z"/>' +
        '<path class="fr-mark" stroke="#b7c2d6" stroke-width="1.4" d="M0 -12 V-38"/>' +
        '<path class="fr-mark" stroke="#fff" stroke-width="1.4" d="M-2 -13 V-26"/>' +
        '<rect class="fr-part" fill="#a8703f" x="-2.8" y="-6" width="5.6" height="13" rx="2"/>' +
        '<rect class="fr-part" fill="#ffd36b" x="-9.6" y="-10.4" width="19.2" height="5.2" rx="2.4"/>' +
        '<circle class="fr-part" fill="#ffd36b" cx="0" cy="9.4" r="3.2"/>' +
        '</g>'
    },
    {
      id: 'sabatons', slot: 'feet', label: 'Armour boots', icon: '40 126 80 24', mini: '47 131 22 18',
      lines: ['clank! clank!', 'stompy and shiny', 'mind your toes'],
      svg: '<g class="feet-sabaton">' + [58, 102].map(function (x) {
        return '<path class="fr-part" fill="#cdd5e3" d="M' + (x - 8.6) + ' 133.6 H' + (x + 8.6) + ' V140.6 C' + (x + 9.4) + ' 145.6 ' + (x + 5) + ' 146.8 ' + x + ' 146.8 C' + (x - 5) + ' 146.8 ' + (x - 9.4) + ' 145.6 ' + (x - 8.6) + ' 140.6 Z"/>' +
          '<path class="fr-part" fill="#ee6b86" d="M' + (x - 9.4) + ' 132.4 H' + (x + 9.4) + ' V136 H' + (x - 9.4) + ' Z"/>' +
          '<path class="fr-mark" stroke="#9eabc2" stroke-width="1.1" d="M' + (x - 7.6) + ' 139.6 Q' + x + ' 142.4 ' + (x + 7.6) + ' 139.6 M' + (x - 6.6) + ' 143 Q' + x + ' 145.4 ' + (x + 6.6) + ' 143"/>' +
          '<path class="fr-mark" stroke="#fff" stroke-width="1.3" d="M' + (x - 6.4) + ' 138 v2.4"/>' +
          '<circle class="fr-thin" fill="#ffd36b" cx="' + x + '" cy="134.2" r="1.3"/>';
      }).join('') + '</g>'
    },
    {
      id: 'wizardhat', slot: 'hat', label: 'Wizard hat', icon: '44 -16 76 66',
      lines: ['abracadabra!', 'a spell for snacks', 'hocus pocus'],
      // a tall blue hat with a bent tip, gold stars and a gold band
      svg: '<g class="hat-wizard" transform="translate(80 41) scale(1.16) translate(-80 -41) rotate(-4 80 38)">' +
        '<path class="fr-part" fill="#6f8fe0" d="M63 37 Q67 18 77 6 Q83 -2 97 -4 Q92 2 92.6 8 Q95.4 22 97 37 Z"/>' +
        '<path class="fr-mark" stroke="#9db5f0" stroke-width="1.6" d="M69.6 29 Q72.6 17.4 80.4 8.6"/>' +
        '<path class="fr-thin" fill="#ffe08a" d="' + starPath(84.6, 18.6, 3.6, 1.5) + '"/>' +
        '<path fill="#ffe9a6" d="' + starPath(76, 25.4, 1.9, .8) + ' ' + starPath(90.4, 27, 1.6, .7) + '"/>' +
        '<ellipse class="fr-part" fill="#5676cc" cx="80" cy="38" rx="25" ry="5.6"/>' +
        '<path class="fr-part" fill="#ffd36b" d="M64 31.4 Q80 36.4 96.4 31.4 L97 36 Q80 41 63.4 36 Z"/>' +
        '<path class="fr-mark" stroke="#7d9be6" stroke-width="1.2" d="M60 39.6 Q80 44.6 100 39.6"/>' +
        '</g>'
    },
    {
      id: 'wizardspecs', slot: 'face', label: 'Wizard specs', icon: '36 86 88 28',
      lines: ['now where was I?', 'let me read the runes', 'hmm, most curious'],
      // an old wizard's half-moon glasses in thin gold wire, worn low on the nose
      svg: '<g class="face-wizspecs">' +
        frBoth('<path fill="rgba(255,255,255,.45)" d="M49 98.4 H67 C67 103.8 63.6 106 58 106 C52.4 106 49 103.8 49 98.4 Z"/>' +
          '<path class="fr-mark" stroke="#8a6420" stroke-width="2.6" d="M49 98.4 H67 C67 103.8 63.6 106 58 106 C52.4 106 49 103.8 49 98.4 Z M49 98.6 L40 96.6"/>' +
          '<path class="fr-mark" stroke="#f2c14e" stroke-width="1.3" d="M49 98.4 H67 C67 103.8 63.6 106 58 106 C52.4 106 49 103.8 49 98.4 Z M49 98.6 L40 96.6"/>' +
          '<path class="fr-mark" stroke="#fff" stroke-width="1.1" d="M52 100.4 Q52.6 102.6 54.6 103.8"/>') +
        '<path class="fr-mark" stroke="#8a6420" stroke-width="2.6" d="M67 99.2 Q80 95.6 93 99.2"/><path class="fr-mark" stroke="#f2c14e" stroke-width="1.3" d="M67 99.2 Q80 95.6 93 99.2"/>' +
        '</g>'
    },
    {
      id: 'starrobe', slot: 'body', label: 'Star robe', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['swish, swish', 'woven from night sky', 'mind the hem'],
      // a blue robe with gold trim and hem, scattered with stars and little moons
      svg: frock('starrobe', FR_V, '#6f8fe0', frHem('#ffd36b', 4, 1.02),
        '<path fill="#ffe9a6" d="' + [[24, 114], [44, 122], [62, 126], [98, 126], [116, 122], [136, 114], [72, 132], [52, 115], [108, 115]].map(function (p, i) { return starPath(p[0], p[1], i % 2 ? 1.6 : 2.5, i % 2 ? .7 : 1.05); }).join(' ') + '"/>' +
        '<path fill="#fff6d6" d="M33 119 a3.6 3.6 0 1 0 2.6 5 a2.9 2.9 0 1 1 -2.6 -5 Z M126 119.6 a3.6 3.6 0 1 0 2.6 5 a2.9 2.9 0 1 1 -2.6 -5 Z M88 129 a3 3 0 1 0 2.2 4.2 a2.4 2.4 0 1 1 -2.2 -4.2 Z"/>',
        '<path class="fr-mark" stroke="#ffd36b" stroke-width="2.2" d="M17 107.8 Q46 109.4 65.4 113 L80 123.4 L94.6 113 Q114 109.4 143 107.8"/>' +
        '<path class="fr-thin" fill="#ffd36b" d="' + starPath(80, 126.4, 3.4, 1.4) + '"/>')
    },
    {
      id: 'beard', slot: 'mouth', label: 'Wizard beard', icon: '48 92 64 52',
      lines: ['wise beyond my years', 'it took ages to grow', 'you shall not snack!'],
      // the moustache sits over his mouth and the beard hangs from it
      svg: '<g class="mouth-beard" transform="translate(8 1) scale(.9 1)">' +
        '<path class="fr-part" fill="#fffaf2" d="M57 102 C62 97.6 73 99.6 80 103.4 C87 99.6 98 97.6 103 102 C107 110 102 117.6 98 120 C99 126 92.6 129 89.6 128.4 C88.6 134.6 83.6 137 80 141.6 C76.4 137 71.4 134.6 70.4 128.4 C67.4 129 61 126 62 120 C58 117.6 53 110 57 102 Z"/>' +
        '<path class="fr-mark" stroke="#ddd3c7" stroke-width="1.2" d="M80 112 V124 M71.6 109 Q70 115.6 72.6 121 M88.4 109 Q90 115.6 87.4 121 M76.6 127 Q77.4 131.6 80 134.4 M64.6 107.6 Q63.6 111.6 65.6 115 M95.4 107.6 Q96.4 111.6 94.4 115"/>' +
        '<path class="fr-part" fill="#fffaf2" d="M80 102.4 C74 99.4 65 100.6 60.4 105.4 C66 109 75 109 80 106.8 C85 109 94 109 99.6 105.4 C95 100.6 86 99.4 80 102.4 Z"/>' +
        '</g>'
    },
    {
      id: 'curlshoes', slot: 'feet', label: 'Curly-toe shoes', icon: '30 126 100 24', mini: '35 131 34 20',
      lines: ['jingle jingle', 'toes to the sky', 'a spell on my step'],
      svg: '<g class="feet-curl">' + [58, 102].map(function (x) {
        // a blue shoe whose toe curls up and round to the outside, with a gold bell on the tip
        var o = x < 80 ? -1 : 1;
        function p(dx, y) { return (x + o * dx).toFixed(1) + ' ' + y; }
        return '<path class="fr-part" fill="#6f8fe0" d="M' + p(-8.6, 141.6) + ' C' + p(-8.6, 137) + ' ' + p(1, 136.4) + ' ' + p(7, 139.6) + ' C' + p(11, 141.8) + ' ' + p(15, 142.4) + ' ' + p(17.6, 139.4) +
          ' C' + p(21.4, 143) + ' ' + p(16, 147) + ' ' + p(8, 146.8) + ' C' + p(1, 147.2) + ' ' + p(-8.6, 147.8) + ' ' + p(-8.6, 141.6) + ' Z"/>' +
          '<path class="fr-mark" stroke="#ffd36b" stroke-width="1.5" d="M' + p(-6.4, 139.8) + ' Q' + p(-1, 137.6) + ' ' + p(4.4, 140) + '"/>' +
          '<path class="fr-mark" stroke="#9db5f0" stroke-width="1.2" d="M' + p(-5.6, 143.8) + ' Q' + p(-4.6, 145.2) + ' ' + p(-2.4, 145.6) + '"/>' +
          '<circle class="fr-thin" fill="#ffd36b" cx="' + (x + o * 18.2) + '" cy="138.4" r="2.3"/>';
      }).join('') + '</g>'
    },
    {
      id: 'bonbon', slot: 'hat', label: 'Cocoa headdress', icon: '26 24 108 56', mini: '30 26 100 52',
      lines: ['laced up neat', 'bittersweet', 'tea at three?'],
      // a gothic lolita headdress: a cocoa band across the top of his head with a cream lace edge, a cream ribbon threaded through it,
      // a sugar heart in the middle and a bow with hanging tails at each end
      svg: '<g class="hat-headdress">' +
        (function () {
          var pts = [[40.7, 53.6], [46.2, 48.2], [53.3, 43.9], [61.5, 40.9], [70.6, 39.1], [80, 38.5], [89.4, 39.1], [98.5, 40.9], [106.7, 43.9], [113.8, 48.2], [119.3, 53.6]], edge = '', fill = '', holes = '';
          pts.forEach(function (p) {
            edge += '<circle cx="' + p[0] + '" cy="' + (p[1] - 1.6) + '" r="5.2"/>'; fill += '<circle cx="' + p[0] + '" cy="' + (p[1] - 1.6) + '" r="4.2"/>';
            holes += 'M' + p[0] + ' ' + (p[1] - 3.2).toFixed(1) + ' h.1 ';
          });
          return '<g fill="var(--pet-ink)">' + edge + '</g><g fill="#fff3df">' + fill + '</g><path class="fr-mark" stroke="#e3c9a8" stroke-width="1.5" d="' + holes + '"/>';
        })() +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="10.6" d="M41 61 C52 35 108 35 119 61"/>' +
        '<path class="fr-mark" stroke="#6f4330" stroke-width="7.8" d="M41 61 C52 35 108 35 119 61"/>' +
        '<path class="fr-mark" stroke="#fff3df" stroke-width="1.7" stroke-dasharray="3.4 3" d="M44 57 C54 36.4 106 36.4 116 57"/>' +
        frBoth('<g transform="translate(42.6 60) rotate(-32)"><path class="fr-thin" fill="#6f4330" d="M-1.6 1 L-5.4 13 L-1.6 11 L.6 14 L1.6 1 Z"/>' +
          '<g transform="scale(1.75)"><path class="fr-thin" fill="#8a5638" d="M0 0 c-3 -3.6 -8 -3.6 -7.4 -.6 c.4 2.2 4.4 2.2 7.4 .6 Z M0 0 c3 -3.6 8 -3.6 7.4 -.6 c-.4 2.2 -4.4 2.2 -7.4 .6 Z"/><circle class="fr-thin" fill="#fff3df" r="1.5"/></g></g>') +
        '<path class="fr-thin" fill="#ff8fb0" d="' + heartPath(80, 41.4, 3.2) + '"/>' +
        '</g>'
    },
    {
      id: 'chocsmudge', slot: 'face', label: 'Chocolate smudge', icon: '34 92 96 24',
      lines: ['what chocolate?', 'I did not eat it', 'saving some for later'],
      // caught out: finger-swipes of chocolate on one cheek and a little more by the mouth
      svg: '<g class="face-smudge">' +
        '<path class="fr-mark" stroke="#7d4c33" stroke-width="3.6" d="M109.6 103.4 Q114 99.6 120.4 100.2"/>' +
        '<path class="fr-mark" stroke="#7d4c33" stroke-width="2.6" d="M113.6 106.6 Q117 104.8 120.6 105"/>' +
        '<path class="fr-mark" stroke="#a87052" stroke-width="1.1" d="M112.6 101.6 Q115 100.2 117.6 100.2"/>' +
        '<path class="fr-mark" stroke="#7d4c33" stroke-width="3" d="M66.6 108.6 Q69 106.8 71.6 107.6"/>' +
        '<circle fill="#7d4c33" cx="62.6" cy="106" r="1.1"/><circle fill="#7d4c33" cx="124.4" cy="103.6" r="1"/>' +
        '</g>'
    },
    {
      id: 'cocoadress', slot: 'body', label: 'Cocoa dress', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['bittersweet', 'laced, not iced', 'sweet as a truffle'],
      // a gothic lolita dress in dark chocolate: a cream lace neckline, a cream ribbon round the skirt with little bows, a cream bib over it
      // laced up with pink ribbon, and a cream lace ruffle at the hem
      svg: frock('cocoadress', FR_ROUND, '#6f4330', frRuffle('#fff3df', '#e6d3bd'),
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3.6" d="M17 119 Q80 141 143 119"/><path class="fr-mark" stroke="#fff3df" stroke-width="1.9" d="M17 119 Q80 141 143 119"/>' +
        '<path fill="#fff3df" stroke="var(--pet-ink)" stroke-width="1" d="M67 108 H93 L89.6 137 H70.4 Z"/>' +
        '<path class="fr-mark" stroke="#e6d3bd" stroke-width="1" d="M70.6 114 V136 M89.4 114 V136"/>' +
        '<path class="fr-mark" stroke="#ff8fb0" stroke-width="1.3" d="M73.6 122.4 L86.4 126.4 L73.8 130.4 L86 134.4 M86.4 122.4 L73.6 126.4 L86.2 130.4 L74 134.4"/>' +
        (function () {
          var out = '', pts = [[20, 106.6], [29, 108.6], [38.4, 110.2], [48, 111.6], [58, 112.6], [69, 113.3], [80, 113.6]];
          pts.forEach(function (p, i) { out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.6"/>' + (i < 6 ? '<circle cx="' + (160 - p[0]) + '" cy="' + p[1] + '" r="3.6"/>' : ''); });
          return '<g fill="var(--pet-ink)" transform="translate(0 .9)">' + out + '</g><g fill="#fff3df">' + out + '</g>';
        })() +
        '<path class="fr-mark" stroke="#fff3df" stroke-width="5" d="M12 103 Q80 116 148 103"/>',
        frBow(80, 117.6, '#ff8fb0').replace('<g transform="translate(80 117.6)">', '<g transform="translate(80 117.6) scale(1.35)">') +
        frBow(40, 126.6, '#fff3df') + frBow(120, 126.6, '#fff3df'))
    },
    {
      id: 'chocbar', slot: 'hand', label: 'Chocolate bar', icon: '119.5 88.6 46.9 46.9',
      lines: ['just one square', 'mine! all mine', 'melting already'],
      // a bar held by its red wrapper: torn foil and four chocolate squares on top
      svg: '<g class="hand-chocbar" transform="translate(133.4 123.6) rotate(14)"><g transform="translate(6.4 0)">' +
        '<path class="fr-part" fill="#7d4c33" d="M-9 -16 V-31 Q-9 -33 -7 -33 H7 Q9 -33 9 -31 V-16 Z"/>' +
        '<path class="fr-mark" stroke="#5f3826" stroke-width="1.4" d="M0 -32 V-17 M-8 -24.6 H8"/>' +
        '<path class="fr-part" fill="#e9eef5" d="M-10.4 -16.6 l2.6 -2.4 l2.6 2.4 l2.6 -2.4 l2.6 2.4 l2.6 -2.4 l2.6 2.4 l2.6 -2.4 l2.6 2.4 V-12 H-10.4 Z"/>' +
        '<path class="fr-part" fill="#e8545f" d="M-10.4 -12.8 H10.4 V4 Q10.4 6 8.4 6 H-8.4 Q-10.4 6 -10.4 4 Z"/>' +
        '<rect fill="#fff3df" x="-6.6" y="-11" width="13.2" height="5" rx="1.6"/>' +
        '</g>' + '</g>'
    },
    {
      id: 'chocshoes', slot: 'feet', label: 'Cocoa boots', icon: '40 126 80 24', mini: '46 130 24 20',
      lines: ['laced to the top', 'click, click', 'a trail of cocoa'],
      svg: '<g class="feet-choc">' + [58, 102].map(function (x) {
        // a chocolate lace-up ankle boot: a cream lace cuff, cream laces, a pink bow and a darker sole
        return '<path class="fr-part" fill="#6f4330" d="M' + (x - 7.8) + ' 133.4 H' + (x + 7.8) + ' L' + (x + 9.2) + ' 142.4 H' + (x - 9.2) + ' Z"/>' +
          '<path class="fr-thin" fill="#8a5638" d="M' + (x - 7) + ' 142.4 C' + (x - 7) + ' 137.8 ' + (x + 7) + ' 137.8 ' + (x + 7) + ' 142.4 Z"/>' +
          '<path class="fr-mark" stroke="#fff3df" stroke-width="1" d="M' + (x - 2.6) + ' 136.6 l5.2 2 M' + (x + 2.6) + ' 136.6 l-5.2 2"/>' +
          '<path class="fr-part" fill="#4f2d1f" d="M' + (x - 9.8) + ' 142 H' + (x + 9.8) + ' V145.2 C' + (x + 9.8) + ' 146.9 ' + (x + 7) + ' 147.2 ' + x + ' 147.2 C' + (x - 7) + ' 147.2 ' + (x - 9.8) + ' 146.9 ' + (x - 9.8) + ' 145.2 Z"/>' +
          '<path class="fr-thin" fill="#fff3df" d="M' + (x - 8.6) + ' 132.2 H' + (x + 8.6) + ' V134 a2.15 2.15 0 0 1 -4.3 0 a2.15 2.15 0 0 1 -4.3 0 a2.15 2.15 0 0 1 -4.3 0 a2.15 2.15 0 0 1 -4.3 0 Z"/>' +
          shoeBow(x, 135.4, .66, '#ff8fb0');
      }).join('') + '</g>'
    },
    {
      id: 'conehat', slot: 'hat', label: 'Cream bonnet', icon: '26 8 108 62', mini: '30 10 100 58',
      lines: ['prim as a pudding', 'tied with a bow', 'one scoop of me'],
      // a sweet lolita bonnet seen from the front: a wide ivory brim standing up round the top of his head with a scalloped lace edge and
      // soft pleats, a custard ribbon along his head and a big custard bow with tails at one side
      svg: '<g class="hat-bonnet">' +
        (function () {
          function at(t, a) { var u = 1 - t; return [a[0] * u * u * u + 3 * a[1] * u * u * t + 3 * a[2] * u * t * t + a[3] * t * t * t, a[4] * u * u * u + 3 * a[5] * u * u * t + 3 * a[6] * u * t * t + a[7] * t * t * t]; }
          var O = [33, 38, 122, 127, 64, 10, 10, 64], I = [41, 52, 108, 119, 61, 35, 35, 61], edge = '', fill = '', pleats = '';
          for (var i = 0; i <= 12; i++) { var p = at(i / 12, O); edge += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5"/>'; fill += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4"/>'; }
          for (var j = 1; j < 12; j++) { var a = at(j / 12, I), b = at(j / 12, O); pleats += 'M' + (a[0] + (b[0] - a[0]) * .3).toFixed(1) + ' ' + (a[1] + (b[1] - a[1]) * .3).toFixed(1) + ' L' + (a[0] + (b[0] - a[0]) * .92).toFixed(1) + ' ' + (a[1] + (b[1] - a[1]) * .92).toFixed(1) + ' '; }
          return '<g fill="var(--pet-ink)">' + edge + '</g>' +
            '<path class="fr-part" fill="#fff8e6" d="M33 64 C38 10 122 10 127 64 L119 61 C108 35 52 35 41 61 Z"/>' +
            '<g fill="#fff8e6">' + fill + '</g>' +
            '<path class="fr-mark" stroke="#ead9b8" stroke-width="1.1" d="' + pleats + '"/>';
        })() +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="7.6" d="M41 61 C52 35 108 35 119 61"/>' +
        '<path class="fr-mark" stroke="#ffd98a" stroke-width="5" d="M41 61 C52 35 108 35 119 61"/>' +
        '<path class="fr-mark" stroke="#fff3c9" stroke-width="1.2" d="M44.6 56 C55 37.4 105 37.4 115.4 56"/>' +
        '<g transform="translate(108 47) rotate(32)"><path class="fr-thin" fill="#ffd98a" d="M-2 1 L-6 14.6 L-2 12.4 L.4 15.6 L1.6 1 Z M2 1 L7.6 13.6 L3.6 12.6 L2.2 15.8 L-.4 1 Z"/>' +
        '<g transform="scale(2.3)"><path class="fr-thin" fill="#ffd98a" d="M0 0 c-3 -3.6 -8 -3.6 -7.4 -.6 c.4 2.2 4.4 2.2 7.4 .6 Z M0 0 c3 -3.6 8 -3.6 7.4 -.6 c-.4 2.2 -4.4 2.2 -7.4 .6 Z"/><circle class="fr-thin" fill="#fff8e6" r="1.5"/></g></g>' +
        '</g>'
    },
    {
      id: 'sprinklefreckles', slot: 'face', label: 'Sprinkle freckles', icon: '32 90 96 22',
      lines: ['hundreds and thousands', 'sweet-faced', 'count them all!'],
      svg: '<g class="face-sprinkles">' +
        '<path class="fr-mark" stroke-width="2.3" stroke="#ff8fb0" d="M40 97.6 l2.6 1.2 M117.6 104 l2.4 -1.4 M72.6 97 l2 1.2"/>' +
        '<path class="fr-mark" stroke-width="2.3" stroke="#7fc4f0" d="M47.6 95.4 l1.4 2.4 M112 96 l2.6 .8 M86 97.6 l2 -1.2"/>' +
        '<path class="fr-mark" stroke-width="2.3" stroke="#ffc94d" d="M44.6 103.6 l2.6 -.8 M121 97 l1.2 2.4 M79 95.4 l2 .6"/>' +
        '<path class="fr-mark" stroke-width="2.3" stroke="#7fd3c0" d="M52 100.4 l2.2 1.4 M108 101.4 l1.6 2.2"/>' +
        '</g>'
    },
    {
      id: 'vanilladress', slot: 'body', label: 'Vanilla dress', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['one scoop of me', 'plain? never!', 'smells like custard'],
      // a sweet lolita dress in ivory: two tiers of white lace round the skirt, each under a custard ribbon, a white lace ruffle at the hem,
      // and a big custard bow at the neck
      svg: frock('vanilladress', FR_ROUND, '#fff3d6', frRuffle('#fffdf6', '#ead9b8'),
        [[113, 14, 16], [121, 14, 24]].map(function (r) {
          // a lace tier that follows the body's curve: a row of scallops hanging under a custard ribbon
          var edge = '', fill = '', n = Math.round((160 - 2 * r[2]) / 7.2), w = (160 - 2 * r[2]) / n;
          function y(x) { var t = (x - 80) / (80 - r[2]); return r[0] + r[1] * (1 - t * t); }
          for (var j = 0; j <= n; j++) { var x = r[2] + j * w; edge += '<circle cx="' + x.toFixed(1) + '" cy="' + (y(x) + 1.6).toFixed(1) + '" r="4"/>'; fill += '<circle cx="' + x.toFixed(1) + '" cy="' + (y(x) + 1.2).toFixed(1) + '" r="3.2"/>'; }
          var band = 'M' + r[2] + ' ' + r[0] + ' Q80 ' + (r[0] + 2 * r[1]) + ' ' + (160 - r[2]) + ' ' + r[0];
          return '<g fill="var(--pet-ink)">' + edge + '</g><g fill="#fffdf6">' + fill + '</g>' +
            '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3.8" d="' + band + '"/><path class="fr-mark" stroke="#ffd98a" stroke-width="2.2" d="' + band + '"/>';
        }).join('') +
        '<path class="fr-mark" stroke="#fffdf6" stroke-width="4.4" d="M12 103.4 Q80 116.4 148 103.4"/>',
        '<g transform="translate(80 116)">' +
        '<g transform="scale(1.7)"><path class="fr-thin" fill="#ffd98a" d="M0 0 c-3 -3.6 -8 -3.6 -7.4 -.6 c.4 2.2 4.4 2.2 7.4 .6 Z M0 0 c3 -3.6 8 -3.6 7.4 -.6 c-.4 2.2 -4.4 2.2 -7.4 .6 Z"/><circle class="fr-thin" fill="#fffdf6" r="1.5"/></g></g>')
    },
    {
      id: 'icepop', slot: 'hand', label: 'Vanilla pop', icon: '109.8 82 53.5 53.5',
      lines: ['drip, drip', 'lick it quick!', 'so cold, so good'],
      // a vanilla ice pop with a bite out of its corner, held by the stick
      svg: '<g class="hand-icepop" transform="translate(133.4 123.6) rotate(14)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="6.4" d="M0 8 V-12"/><path class="fr-mark" stroke="#e8c48f" stroke-width="3.8" d="M0 8 V-12"/>' +
        '<path class="fr-part" fill="#fff3d6" d="M-8.6 -13.4 V-31 Q-8.6 -38.4 -1.6 -38.4 H1.6 Q1.6 -34.4 5.2 -34.2 Q5.6 -30.6 8.6 -30.4 V-13.4 Q8.6 -10.4 5.6 -10.4 H-5.6 Q-8.6 -10.4 -8.6 -13.4 Z"/>' +
        '<path class="fr-mark" stroke="#fff" stroke-width="2.2" d="M-4.6 -15 V-30"/>' +
        '<path class="fr-thin" fill="#fff3d6" d="M-8.6 -17 q-2.4 3.8 0 5.2 q1.8 -.8 .8 -3.2 Z"/>' +
        '</g>'
    },
    {
      id: 'waffleshoes', slot: 'feet', label: 'Cream tea shoes', icon: '40 126 80 24', mini: '46 130 24 20',
      lines: ['tea party ready', 'tippy tap', 'not a single scuff'],
      svg: '<g class="feet-teaparty">' + [58, 102].map(function (x) {
        // a white lace-topped sock in an ivory tea party shoe: two straps, a custard bow and a soft shine
        return '<path class="fr-thin" fill="#fffdf6" d="M' + (x - 8) + ' 133.4 a2 2 0 0 1 4 0 a2 2 0 0 1 4 0 a2 2 0 0 1 4 0 a2 2 0 0 1 4 0 V141 H' + (x - 8) + ' Z"/>' +
          '<path class="fr-part" fill="#fff3d6" d="M' + (x - 9.2) + ' 142 C' + (x - 9.2) + ' 138.2 ' + (x + 9.2) + ' 138.2 ' + (x + 9.2) + ' 142 C' + (x + 9.4) + ' 145.8 ' + (x + 5) + ' 146.8 ' + x + ' 146.8 C' + (x - 5) + ' 146.8 ' + (x - 9.4) + ' 145.8 ' + (x - 9.2) + ' 142 Z"/>' +
          '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3.2" d="M' + (x - 7.6) + ' 136.4 Q' + x + ' 137.8 ' + (x + 7.6) + ' 136.4"/><path class="fr-mark" stroke="#fff3d6" stroke-width="1.6" d="M' + (x - 7.6) + ' 136.4 Q' + x + ' 137.8 ' + (x + 7.6) + ' 136.4"/>' +
          '<path class="fr-mark" stroke="#e3c9a8" stroke-width="1.2" d="M' + (x - 6) + ' 144.8 Q' + (x - 4.4) + ' 145.8 ' + (x - 2) + ' 145.8"/>' +
          shoeBow(x, 140.4, .72, '#ffd98a');
      }).join('') + '</g>'
    },
    // ---- build 782: the Gyaru pack and the Y2K pack ----
    {
      id: 'hibiscus', slot: 'hat', label: 'Hibiscus clips', icon: '80 16 54 46',
      lines: ['aloha, gal!', 'summer all year', 'the bigger the better'],
      // two big hibiscus flowers clipped to the side of his head, hot pink and orange, with a leaf
      svg: '<g class="hat-hibiscus">' + (function () {
        function flower(x, y, s, turn, fill, deep) {
          var petals = '';
          for (var i = 0; i < 5; i++) petals += '<ellipse class="fr-part" fill="' + fill + '" cx="0" cy="-6" rx="4.9" ry="6.2" transform="rotate(' + (i * 72) + ')"/>';
          for (i = 0; i < 5; i++) petals += '<path class="fr-mark" stroke="' + deep + '" stroke-width="1.1" d="M0 -2.6 V-7.6" transform="rotate(' + (i * 72) + ')"/>';
          return '<g transform="translate(' + x + ' ' + y + ') rotate(' + turn + ') scale(' + s + ')">' + petals +
            '<circle fill="' + deep + '" r="2.5"/>' +
            '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="2.6" d="M0 0 L5.4 -7.6"/><path class="fr-mark" stroke="#ffd84d" stroke-width="1.4" d="M0 0 L5.4 -7.6"/>' +
            '<circle class="fr-thin" fill="#ffd84d" cx="5.8" cy="-8.2" r="1.5"/></g>';
        }
        return '<path class="fr-part" fill="#7fcf8c" d="M118 52 C126 49 131 53 132 59 C125 61 120 58 118 52 Z"/><path class="fr-mark" stroke="#4fa566" stroke-width="1.1" d="M120.6 53.6 Q125.6 55 129.6 58"/>' +
          flower(96, 35, .78, -30, '#ffa64d', '#ef7a2e') + flower(111, 45, 1.12, 14, '#ff5fa2', '#d9367f');
      })() + '</g>'
    },
    {
      id: 'galmakeup', slot: 'face', label: 'Gal makeup', icon: '30 80 100 30',
      lines: ['lashes for days', 'white liner, always', 'cute is a full-time job'],
      // white liner under the eyes, big outer lashes, hot pink blush and a few face gems
      svg: '<g class="face-gal">' +
        frBoth('<ellipse fill="#ff6fae" opacity=".5" cx="45" cy="102.6" rx="6.4" ry="3.8"/>' +
          '<path class="fr-mark" stroke="#ffb7d5" stroke-width="3.8" d="M51.4 97.2 Q58 102 64.6 97.2"/>' +
          '<path class="fr-mark" stroke="#fff" stroke-width="2.2" d="M51.4 97.2 Q58 102 64.6 97.2"/>' +
          '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.5" d="M53.2 88.4 L49.6 85 M52 91 L47.4 89.4 M55.6 86.6 L53.6 82.6"/>') +
        '<path class="fr-thin" fill="#ff5fa2" d="' + heartPath(115, 102.4, 2.6) + '"/>' +
        '<circle class="fr-thin" fill="#8fe0f2" cx="120" cy="98" r="1.4"/><circle class="fr-thin" fill="#ffe08a" cx="109.8" cy="99.4" r="1.2"/>' +
        '<path fill="#fff" stroke="var(--pet-ink)" stroke-width=".8" stroke-linejoin="round" d="' + starPath(44.6, 102.4, 3, 1.3) + '"/>' +
        '</g>'
    },
    {
      id: 'leoparddress', slot: 'body', label: 'Leopard dress', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['rawr!', 'born to be wild', 'Shibuya, here I come'],
      // leopard print with hot pink trim at the neck, a hot pink frill and a gold heart
      svg: frock('leoparddress', FR_V, '#f2bf73', frRuffle('#ff5fa2', '#d9367f'),
        [[23, 113, 0], [35, 121, 40], [47, 113.6, 90], [51, 126, 10], [63, 119, 130], [67, 130.6, 60], [97, 119, 20], [93, 130.6, 100], [109, 126, 70], [113, 113.6, 150], [125, 121, 30], [137, 113, 110], [80, 131, 0], [30, 109, 80], [130, 109, 50]].map(function (p) {
          return '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')"><ellipse fill="#d2903e" rx="2.3" ry="1.9"/>' +
            '<path class="fr-mark" stroke="#5b3a24" stroke-width="1.5" d="M-3 -1.4 Q-2.2 -3.4 .4 -3.2 M3.2 -.6 Q3.4 2 1 3 M-1.6 3 Q-3.2 2.4 -3.3 .8"/></g>';
        }).join(''),
        '<path class="fr-mark" stroke="#ff5fa2" stroke-width="2.6" d="M17 107.8 Q46 109.4 65.4 113 L80 123.4 L94.6 113 Q114 109.4 143 107.8"/>' +
        '<path class="fr-thin" fill="#ffd36b" d="' + heartPath(80, 127, 3.6) + '"/>')
    },
    {
      id: 'decophone', slot: 'hand', label: 'Deco phone', icon: '115.7 84.7 51.1 51.1',
      lines: ['one sec, texting', 'covered in sparkles', 'charms on charms'],
      // a pink flip phone held up, a big heart and gems on the back, its aerial up and a star charm swinging from it
      svg: '<g class="hand-decophone" transform="translate(133.4 123.6) rotate(14)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3.4" d="M5.6 -30 V-36"/>' +
        '<rect class="fr-part" fill="#ff8fc0" x="-8" y="-31" width="16" height="28" rx="4"/>' +
        '<path class="fr-mark" stroke="#e06aa2" stroke-width="1.4" d="M-7.4 -17.4 H7.4"/>' +
        '<path class="fr-thin" fill="#fff" d="' + heartPath(0, -25, 4) + '"/>' +
        '<circle class="fr-thin" fill="#8fe0f2" cx="-4.4" cy="-12.6" r="1.5"/><circle class="fr-thin" fill="#ffe08a" cx="0" cy="-12.6" r="1.5"/><circle class="fr-thin" fill="#8fe0f2" cx="4.4" cy="-12.6" r="1.5"/>' +
        '<path class="fr-mark" stroke="#e0a93a" stroke-width="1.3" d="M8 -6 Q12.4 -5 12.6 -.6"/>' +
        '<path class="fr-thin" fill="#ffd84d" d="' + starPath(12.8, 3, 4.2, 1.9) + '"/>' +
        '</g>'
    },
    {
      id: 'photostrip', slot: 'hand', label: 'Photo strip', icon: '118.4 84 46.6 46.6',
      lines: ['we look so cute', 'one more round!', 'this one is for you'],
      // a strip from the photo booth held up by its corner: three little pictures with a heart, a star and a heart
      svg: '<g class="hand-photostrip" transform="translate(133.4 123.6) rotate(16)">' +
        '<rect class="fr-part" fill="#fffaf2" x="-4" y="-38" width="15" height="40" rx="1.6"/>' +
        '<rect fill="#ffb3d1" x="-1.6" y="-35.6" width="10.2" height="10" rx="1"/><rect fill="#aee3f5" x="-1.6" y="-23.4" width="10.2" height="10" rx="1"/><rect fill="#ffe08a" x="-1.6" y="-11.2" width="10.2" height="10" rx="1"/>' +
        '<path class="fr-thin" fill="#fff" d="' + heartPath(3.5, -30.6, 3) + ' ' + starPath(3.5, -18.4, 3.6, 1.6) + ' ' + heartPath(3.5, -6.2, 3) + '"/>' +
        '</g>'
    },
    {
      id: 'loosesocks', slot: 'feet', label: 'Loose socks', icon: '40 124 80 26', mini: '46 129 24 21',
      lines: ['slouchy on purpose', 'glued up, never down', 'after-school look'],
      svg: '<g class="feet-loose">' + [58, 102].map(function (x) {
        // a brown loafer under a baggy white sock that bunches in three rolls
        return '<path class="fr-part" fill="#8a5638" d="M' + (x - 9.2) + ' 142.6 C' + (x - 9.2) + ' 138.6 ' + (x + 9.2) + ' 138.6 ' + (x + 9.2) + ' 142.6 C' + (x + 9.4) + ' 146 ' + (x + 5) + ' 146.8 ' + x + ' 146.8 C' + (x - 5) + ' 146.8 ' + (x - 9.4) + ' 146 ' + (x - 9.2) + ' 142.6 Z"/>' +
          '<path class="fr-mark" stroke="#b07a58" stroke-width="1.2" d="M' + (x - 5.6) + ' 145 Q' + x + ' 146.2 ' + (x + 5.6) + ' 145"/>' +
          '<path class="fr-part" fill="#fffaf2" d="M' + (x - 8.4) + ' 131.4 Q' + x + ' 133 ' + (x + 8.4) + ' 131.4 L' + (x - 8.4) + ' 131.4 q-1.6 1.5 -.4 3 q-2.6 1.7 -.5 3.6 q-2.8 2 -.3 4 Q' + x + ' 143.8 ' + (x + 9.6) + ' 142 q2.5 -2 -.3 -4 q2.1 -1.9 -.5 -3.6 q1.2 -1.5 -.4 -3 Z"/>' +
          '<path class="fr-mark" stroke="#d8cdbf" stroke-width="1.1" d="M' + (x - 8) + ' 135 q2.6 1.4 5 .6 M' + (x + 8.6) + ' 138.4 q-3 1.6 -6 .8 M' + (x - 8.6) + ' 139.2 q2 1 4 .6 M' + (x + 1) + ' 134.6 q2.4 .8 4.6 0"/>';
      }).join('') + '</g>'
    },
    {
      id: 'fuzzybucket', slot: 'hat', label: 'Fuzzy bucket hat', icon: '44 8 72 46',
      lines: ['so fluffy!', 'straight out of 2001', 'pet the hat, not me'],
      // a lilac fur bucket hat: the outline is all tufts, with a pink star pin
      svg: '<g class="hat-fuzzy" transform="rotate(-4 80 38)">' + (function () {
        var crown = [[63.6, 31], [64.6, 26.4], [65.8, 21.8], [68, 18], [72, 16.6], [76, 16.2], [80, 16], [84, 16.2], [88, 16.6], [92, 18], [94.2, 21.8], [95.4, 26.4], [96.4, 31]];
        var brim = [[59.6, 33.6], [55, 37.6], [50.6, 42], [109.4, 42], [105, 37.6], [100.4, 33.6]];
        for (var i = 1; i < 12; i++) brim.push([50.6 + i * 4.9, 42 + Math.sin(i / 12 * Math.PI) * 5]);   // the brim's edge
        function puffs(pts) { return pts.map(function (p, n) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (n % 2 ? 2.4 : 2.9) + '"/>'; }).join(''); }
        return '<g fill="#cdb7f7" stroke="var(--pet-ink)" stroke-width="3">' + puffs(crown) + puffs(brim) + '</g>' +
          '<g fill="#bca2f0">' + puffs(brim) + '<path d="M61 32 L50.6 42 Q80 52 109.4 42 L99 32 Z"/></g>' +
          '<g fill="#cdb7f7">' + puffs(crown) + '<path d="M63.6 31 L66.6 19 Q80 13.6 93.4 19 L96.4 31 Q80 37.4 63.6 31 Z"/></g>' +
          '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.3" d="M62.4 32.4 Q80 38.6 97.6 32.4"/>' +
          '<path class="fr-mark" stroke="#e9dcff" stroke-width="1.3" d="M70 26 l-1.2 -2.4 M76 21.6 l-.6 -2.6 M83.6 21 l.6 -2.4 M73.6 30.6 l-1 -2 M81 28.6 l0 -2.4 M87.6 30 l1 -2.2"/>' +
          '<path class="fr-mark" stroke="#dccdfb" stroke-width="1.3" d="M58.6 40.6 l-1.6 -1.8 M67 44 l-1 -2.2 M76 46 l-.4 -2.4 M85 46 l.4 -2.4 M94 44 l1 -2.2 M102 40.6 l1.6 -1.8"/>' +
          '<path class="fr-thin" fill="#ff8fc0" d="' + starPath(90, 24.6, 3.8, 1.7) + '"/>';
      })() + '</g>'
    },
    {
      id: 'tinytints', slot: 'face', label: 'Tiny tints', icon: '28 80 104 26',
      lines: ['too cool to see', 'pop star on holiday', 'no pictures, please'],
      // small rimless oval sunglasses with a see-through pink tint and a silver wire
      svg: '<g class="face-tints">' +
        frBoth('<path class="fr-mark" stroke="#8f9bb3" stroke-width="1.5" d="M48.6 91.6 L45.4 91.1"/>' +
          '<ellipse fill="rgba(255,105,180,.5)" stroke="#e0508f" stroke-width="1.2" cx="58" cy="92" rx="9.8" ry="5.9"/>' +
          '<path class="fr-mark" stroke="#fff" stroke-width="1.3" d="M51.4 90.6 Q52.6 88.6 55 88"/>') +
        '<path class="fr-mark" stroke="#8f9bb3" stroke-width="1.5" d="M67.6 91 Q80 87.6 92.4 91"/>' +
        '</g>'
    },
    {
      id: 'velour', slot: 'body', label: 'Velour tracksuit', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['soft as a peach', 'off to the mall', 'zip it!'],
      // a sky blue velour zip-up: a soft sheen, a white zip with a silver pull, pockets and a heart of pink gems
      svg: frock('velour', FR_ROUND, '#8fd0f2', frHem('#fffaf2', 5, 1.03),
        '<path class="fr-mark" stroke="#bfe6fb" stroke-width="5" opacity=".7" d="M30 112 Q36 122 48 128 M122 124 Q130 119 134 111"/>' +
        '<path class="fr-mark" stroke="#63b4e0" stroke-width="1.4" d="M38 124 Q47 124.6 52 131 M122 124 Q113 124.6 108 131"/>' +
        '<path class="fr-mark" stroke="#63b4e0" stroke-width="1.1" d="M22 119.6 v4 M40 129.6 v4 M60 134 v4 M100 134 v4 M120 129.6 v4 M138 119.6 v4"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3.6" d="M80 112 V137"/><path class="fr-mark" stroke="#fffaf2" stroke-width="2.2" d="M80 112 V137"/>' +
        '<path class="fr-mark" stroke="#c9d3e0" stroke-width="1" stroke-dasharray=".2 2.2" d="M80 113 V136"/>',
        '<path class="fr-mark" stroke="#63b4e0" stroke-width="2.6" d="M17 108.4 Q80 120.4 143 108.4"/>' +
        '<rect class="fr-thin" fill="#dfe6f0" x="78.2" y="116.4" width="3.6" height="5.2" rx="1.4"/>' +
        '<path fill="#ff8fc0" d="' + [[58.1, 119.6], [60.9, 118.2], [63.5, 119.6], [66.1, 118.2], [68.9, 119.6], [68.1, 122.6], [65.7, 125], [63.5, 127], [61.3, 125], [58.9, 122.6]].map(function (p) { return 'M' + (p[0] - 1.1) + ' ' + p[1] + ' a1.1 1.1 0 1 0 2.2 0 a1.1 1.1 0 1 0 -2.2 0 Z'; }).join(' ') + '"/>')
    },
    {
      id: 'tattoochoker', slot: 'neck', label: 'Tattoo choker', icon: '40 108 80 30', mini: '58 113 44 24',
      lines: ['stretchy!', 'every cool kid had one', 'it came with a magazine'],
      // the stretchy black lace choker: two wavy threads crossing each other, with a pink star charm
      svg: '<g class="neck-choker">' + (function () {
        var a = '', b = '', n = 56;
        for (var i = 0; i <= n; i++) {
          var p = neckAt(.22 + i / n * .56), w = Math.sin(i * Math.PI / 2) * 2;
          a += (i ? ' L' : 'M') + p[0].toFixed(1) + ' ' + (p[1] + w).toFixed(1);
          b += (i ? ' L' : 'M') + p[0].toFixed(1) + ' ' + (p[1] - w).toFixed(1);
        }
        return '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.4" d="' + a + ' ' + b + '"/>';
      })() +
        '<circle class="locket-ring" style="stroke:#aab4c8" cx="80" cy="124.4" r="1.7"/>' +
        '<path class="fr-thin" fill="#ff8fc0" d="' + starPath(80, 130.6, 4.6, 2) + '"/>' +
        '<path class="fr-mark" stroke="#fff" stroke-width="1" d="M78.2 129.6 l1 -1.6"/>' +
        '</g>'
    },
    {
      id: 'candyring', slot: 'mouth', label: 'Candy ring', icon: '72 96 40 34',
      lines: ['a jewel you can lick', 'cherry flavour!', 'sticky fingers'],
      // a big pink sugar gem on a yellow plastic ring, the gem end in his mouth
      svg: '<g class="mouth-candyring" transform="translate(89.4 111.6) rotate(-56)">' +
        '<circle class="fr-mark" stroke="var(--pet-ink)" stroke-width="4.4" cx="0" cy="9.6" r="4"/><circle class="fr-mark" stroke="#ffd84d" stroke-width="2.2" cx="0" cy="9.6" r="4"/>' +
        '<rect class="fr-part" fill="#ffd84d" x="-4.4" y="2.6" width="8.8" height="3.6" rx="1.4"/>' +
        '<clipPath id="candyRingClip"><path d="M-6.6 3 L-7.4 -3.6 L-3.8 -8.6 H3.8 L7.4 -3.6 L6.6 3 Z"/></clipPath><path fill="#ff7fb2" d="M-6.6 3 L-7.4 -3.6 L-3.8 -8.6 H3.8 L7.4 -3.6 L6.6 3 Z"/>' +
        '<g clip-path="url(#candyRingClip)"><path fill="#ffa3c8" d="M-3.8 -8.6 H3.8 L2.4 -3.6 H-2.4 Z"/>' +
        '<path class="fr-mark" stroke="#ffc9df" stroke-width="1" d="M-8 -3.6 H8 M-3.8 -8.6 L-2.4 -3.6 L-3 3 M3.8 -8.6 L2.4 -3.6 L3 3"/>' +
        '<path class="fr-mark" stroke="#fff" stroke-width="1.3" d="M-5.2 -1.6 V.6"/></g>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.5" d="M-6.6 3 L-7.4 -3.6 L-3.8 -8.6 H3.8 L7.4 -3.6 L6.6 3 Z"/>' +
        '</g>'
    },
    {
      id: 'pocketpet', slot: 'neck', spot: 'hip', label: 'Pocket pet', icon: '98 104 30 36', mini: '101 107 24 30',
      lines: ['beep beep! feed me', 'a pet for your pet', 'it never sleeps'],
      // an egg-shaped pocket pet hanging at his hip by its ball chain (his left, the other side from the players): narrower at the top,
      // a screen with a little pixel face and three buttons
      svg: '<g class="neck-pocketpet" transform="translate(112.6 137) scale(.76) rotate(7)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3" d="M-2.8 -27 Q-4.4 -34.4 0 -35.6 Q4.4 -34.4 2.8 -27"/><path class="fr-mark" stroke="#dfe6f0" stroke-width="1.6" stroke-dasharray=".2 2.6" d="M-2.8 -27 Q-4.4 -34.4 0 -35.6 Q4.4 -34.4 2.8 -27"/>' +
        '<path class="fr-part" fill="#ffe08a" d="M0 -29 C6.4 -29 10.6 -21.4 10.6 -13.4 C10.6 -5.4 6 -1 0 -1 C-6 -1 -10.6 -5.4 -10.6 -13.4 C-10.6 -21.4 -6.4 -29 0 -29 Z"/>' +
        '<rect class="fr-thin" fill="#d3ecc9" x="-6.2" y="-21.6" width="12.4" height="9.4" rx="2"/>' +
        '<path fill="var(--pet-ink)" d="M-3.4 -18.8 h2 v2 h-2 Z M1.4 -18.8 h2 v2 h-2 Z M-1.6 -15.8 h3.2 v1.2 h-3.2 Z"/>' +
        '<circle class="fr-thin" fill="#ff8fc0" cx="-4" cy="-7.4" r="1.7"/><circle class="fr-thin" fill="#8fd0f2" cx="0" cy="-6" r="1.7"/><circle class="fr-thin" fill="#ff8fc0" cx="4" cy="-7.4" r="1.7"/>' +
        '</g>'
    },
    {
      id: 'platforms', slot: 'feet', label: 'Platform sneakers', icon: '40 126 80 24', mini: '47 131 22 19',
      lines: ['two inches taller', 'stomp, stomp', 'do not trip!'],
      svg: '<g class="feet-platform">' + [58, 102].map(function (x) {
        // a lilac sneaker on a thick white sole with a pink and a blue stripe
        return '<path class="fr-part" fill="#cdb7f7" d="M' + (x - 8.4) + ' 133.6 Q' + x + ' 132.2 ' + (x + 8.4) + ' 133.6 L' + (x + 9) + ' 141 H' + (x - 9) + ' Z"/>' +
          '<path class="fr-thin" fill="#fffaf2" d="M' + (x - 6.6) + ' 141 C' + (x - 6.6) + ' 136.4 ' + (x + 6.6) + ' 136.4 ' + (x + 6.6) + ' 141 Z"/>' +
          '<path class="fr-mark" stroke="#fffaf2" stroke-width="1.2" d="M' + (x - 3) + ' 134.2 h6 M' + (x - 2.6) + ' 135.9 h5.2"/>' +
          '<path class="fr-part" fill="#fffaf2" d="M' + (x - 9.8) + ' 140.4 H' + (x + 9.8) + ' V145 C' + (x + 9.8) + ' 146.9 ' + (x + 7) + ' 147.3 ' + x + ' 147.3 C' + (x - 7) + ' 147.3 ' + (x - 9.8) + ' 146.9 ' + (x - 9.8) + ' 145 Z"/>' +
          '<path class="fr-mark" stroke="#ff8fc0" stroke-width="1.3" d="M' + (x - 8.6) + ' 142.6 H' + (x + 8.6) + '"/>' +
          '<path class="fr-mark" stroke="#8fd0f2" stroke-width="1.3" d="M' + (x - 8.4) + ' 144.8 H' + (x + 8.4) + '"/>';
      }).join('') + '</g>'
    },
    // ---- three decade packs: the 80s, the 90s and the 2010s ----
    {
      id: 'sweatband', slot: 'hat', label: 'Sweatband', snug: true, icon: '34 38 92 26', mini: '56 42 48 22',
      lines: ['feel the burn!', 'and one, and two…', 'let’s get physical'],
      // a neon terry band round his forehead (drawn in body coordinates, so it can be cut to his outline)
      svg: '<g class="hat-sweatband">' + onHead(
        '<g clip-path="url(#bodyClip)"><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="12.4" d="M10 54 Q80 68 150 54"/>' +
        '<path class="fr-mark" stroke="#ff6fae" stroke-width="9.6" d="M10 54 Q80 68 150 54"/>' +
        '<path class="fr-mark" stroke="#3fd0c9" stroke-width="2.6" d="M10 52.2 Q80 66.2 150 52.2"/>' +
        '<path class="fr-mark" stroke="#ffe14d" stroke-width="1.5" d="M10 56.4 Q80 70.4 150 56.4"/></g>' + headEdge(49.6, 65)) + '</g>'
    },
    {
      id: 'windbreaker', slot: 'body', label: 'Windbreaker', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['swish swish swish', 'totally radical', 'neon never sleeps'],
      // a shiny colour-block shell jacket: teal with a pink and a purple panel, a yellow flash, a zip and a white collar
      svg: frock('windbreaker', FR_V, '#37c6c0', frHem('#8a63e6', 4, 1.02),
        '<path fill="#ff6fae" d="M0 100 H52 L26 146 H0 Z"/><path fill="#ffe14d" d="M52 100 h8 L34 146 h-8 Z"/>' +
        '<path fill="#8a63e6" d="M160 100 H112 L128 146 H160 Z"/><path fill="#fffaf2" d="M112 100 h-6 L122 146 h6 Z"/>',
        frBoth('<path class="fr-part" fill="#fffaf2" d="M40 107.4 Q54 108.8 66 111.4 L80 121 L77.4 125.4 L62 115.6 Q50 112 40 107.4 Z"/>') +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.3" d="M80 123 V135.4"/>' +
        '<rect class="fr-thin" fill="#ffe14d" x="78.4" y="124.4" width="3.2" height="4.6" rx="1.2"/>')
    },
    {
      id: 'neonshades', slot: 'face', label: 'Neon shades', icon: '28 76 104 32',
      lines: ['the future’s so bright', 'too cool for the pool', 'radical!'],
      // square sunglasses with hot pink frames and dark lenses
      svg: '<g class="face-neon">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="4.4" d="M45 87 L31 84 M115 87 L129 84 M70 88.4 Q80 85 90 88.4"/>' +
        '<path class="fr-mark" stroke="#ff4fa3" stroke-width="2.4" d="M45 87 L31 84 M115 87 L129 84 M70 88.4 Q80 85 90 88.4"/>' +
        frBoth('<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="5.4" d="M46.4 84.6 H69.6 Q72 84.6 71.6 87.4 L70 97.4 Q69.2 100.8 65.6 100.8 H50.4 Q46.8 100.8 46 97.4 L44.4 87.4 Q44 84.6 46.4 84.6 Z"/>' +
          '<path fill="#3d3a86" stroke="#ff4fa3" stroke-width="2.8" stroke-linejoin="round" d="M46.4 84.6 H69.6 Q72 84.6 71.6 87.4 L70 97.4 Q69.2 100.8 65.6 100.8 H50.4 Q46.8 100.8 46 97.4 L44.4 87.4 Q44 84.6 46.4 84.6 Z"/>') +
        '<path class="fr-mark" stroke="#3fd0c9" stroke-width="1.6" d="M50 96 L56.4 88.4 M94 96 L100.4 88.4"/>' +
        '<path class="fr-mark" stroke="#fffaf2" stroke-width="1.3" opacity=".8" d="M54.6 96.4 L59.6 90.4 M98.6 96.4 L103.6 90.4"/>' +
        '</g>'
    },
    {
      id: 'mixtape', slot: 'neck', spot: 'hip', label: 'Cassette player', icon: '33 102 38 38', mini: '36 106 28 32',
      lines: ['side A is the best', 'be kind, rewind', 'pass me a pencil'],
      // a yellow cassette player worn at his hip (his right, clear of the held thing, the backpack and the toy): three keys on top, a dark
      // door with the tape behind it (pink label, two reels), two stripes, an orange volume wheel, and a foam earbud dangling on its wire
      svg: '<g class="neck-mixtape" transform="translate(1.5 0) rotate(-5 47 124)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.2" d="M55.4 113.4 C58 107.4 62.8 110.4 61.8 116 C61.2 119.4 62.8 121 62.2 124"/>' +
        '<circle class="fr-thin" fill="#ff8a5c" cx="62.2" cy="126" r="2.3"/>' +
        '<rect class="fr-thin" fill="#ff8a5c" x="40" y="109.8" width="4" height="4.6" rx="1"/><rect class="fr-thin" fill="#fffaf2" x="44.8" y="109.8" width="4" height="4.6" rx="1"/><rect class="fr-thin" fill="#fffaf2" x="49.6" y="109.8" width="4" height="4.6" rx="1"/>' +
        '<rect class="fr-part" fill="#ffd94d" x="37.2" y="112.4" width="19.6" height="24" rx="3"/>' +
        '<rect class="fr-thin" fill="#5b4a6b" x="39.4" y="115.2" width="15.2" height="11.8" rx="1.8"/>' +
        '<rect fill="#fffaf2" x="40.9" y="116.8" width="12.2" height="8.6" rx="1.1"/>' +
        '<path class="fr-mark" stroke="#ff6fae" stroke-width="1.5" d="M42.6 118.7 H51.4"/>' +
        '<rect fill="#5b4a6b" x="42.6" y="120.6" width="8.8" height="3.8" rx="1.9"/>' +
        '<circle fill="#fffaf2" cx="44.7" cy="122.5" r="1.15"/><circle fill="#fffaf2" cx="49.3" cy="122.5" r="1.15"/>' +
        '<path class="fr-mark" stroke="#8a63e6" stroke-width="1.6" d="M40.6 130.2 H49"/><path class="fr-mark" stroke="#3fd0c9" stroke-width="1.6" d="M40.6 133.2 H46.4"/>' +
        '<circle class="fr-thin" fill="#ff8a5c" cx="52.6" cy="131.8" r="2"/><circle fill="var(--pet-ink)" cx="52.6" cy="131.8" r=".6"/>' +
        '</g>'
    },
    {
      id: 'legwarmers', slot: 'feet', label: 'Leg warmers', icon: '40 126 80 24', mini: '46 130 24 20',
      lines: ['warm ankles!', 'ready for aerobics', 'scrunch scrunch'],
      svg: '<g class="feet-legwarm">' + [58, 102].map(function (x) {
        // a white trainer under a scrunched pink warmer with a teal and a yellow stripe
        return '<path class="fr-part" fill="#fffaf2" d="M' + (x - 9.2) + ' 142.4 C' + (x - 9.2) + ' 139 ' + (x + 9.2) + ' 139 ' + (x + 9.2) + ' 142.4 C' + (x + 9.4) + ' 146 ' + (x + 5) + ' 147 ' + x + ' 147 C' + (x - 5) + ' 147 ' + (x - 9.4) + ' 146 ' + (x - 9.2) + ' 142.4 Z"/>' +
          '<path class="fr-part" fill="#ff6fae" d="M' + (x - 7.6) + ' 132.6 H' + (x + 7.6) + ' q1.8 1.7 0 3.4 q1.8 1.7 0 3.4 q1.8 1.7 0 3.4 H' + (x - 7.6) + ' q-1.8 -1.7 0 -3.4 q-1.8 -1.7 0 -3.4 q-1.8 -1.7 0 -3.4 Z"/>' +
          '<path class="fr-mark" stroke="#3fd0c9" stroke-width="1.5" d="M' + (x - 7.4) + ' 136 Q' + x + ' 137.2 ' + (x + 7.4) + ' 136"/>' +
          '<path class="fr-mark" stroke="#ffe14d" stroke-width="1.5" d="M' + (x - 7.4) + ' 139.4 Q' + x + ' 140.6 ' + (x + 7.4) + ' 139.4"/>';
      }).join('') + '</g>'
    },
    {
      id: 'flannel', slot: 'body', label: 'Flannel shirt', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['smells like snacks', 'whatever', 'so grunge'],
      // a red checked flannel shirt with mustard lines, a collar and buttons, worn open over a dark tee
      svg: frock('flannel', FR_V, '#d9534f', '<path class="fr-part" fill="#4d4152" d="M64 110.4 Q80 114.6 96 110.4 L80 122.4 Z"/>' + frHem('#4d4152', 4, 1.02),
        frStripes(6, 160, 18, 7, '#4a2323', .38) + frBands([106, 118, 130], 5.4, '#4a2323', .38) +
        frStripes(15.5, 160, 18, 1.1, '#e8b84a', .8) + frBands([114, 126, 138], 1.1, '#e8b84a', .8),
        frBoth('<path class="fr-part" fill="#d9534f" d="M40 107.4 Q54 108.8 66 111.4 L80 121 L76.6 126 L62 116 Q50 112.2 40 107.4 Z"/>') +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.2" d="M80 123 V135.4"/>' +
        '<circle class="fr-thin" fill="#e8b84a" cx="83.4" cy="127" r="1.3"/><circle class="fr-thin" fill="#e8b84a" cx="83.4" cy="132.4" r="1.3"/>')
    },
    {
      id: 'slouchbeanie', slot: 'hat', label: 'Slouchy beanie', snug: true, icon: '40 10 80 50',
      lines: ['it’s not a phase', 'warm ears, cool head', 'here we are now'],
      // a mustard knitted beanie pulled down over his forehead: a ribbed dome that slouches to one side, a folded cuff and a little label
      svg: '<g class="hat-slouch" transform="rotate(-3 80 40)">' +
        '<path class="fr-part" fill="#e8b84a" d="M50 43 C49 26 64 16.6 82 16.6 C92 16.6 99 13 106 15.4 C112 17.6 110.6 25 108 29 C110 33 110.4 38 110 43 Q80 50 50 43 Z"/>' +
        '<path class="fr-mark" stroke="#cf9a2e" stroke-width="1.2" d="M62 40 Q61 27 70 20 M74 42.6 Q74 28 80 18.6 M87 42.6 Q89 28 90 18 M99 40.6 Q102 30 100.6 19.4"/>' +
        '<path class="fr-mark" stroke="#f6d684" stroke-width="1.4" d="M55.6 33 Q58 25.6 64 21.6"/>' +
        '<path class="fr-part" fill="#dba533" d="M48.4 41.4 Q80 49 111.6 41.4 L112.8 49.4 Q80 58 47.2 49.4 Z"/>' +
        '<path class="fr-mark" stroke="#b9831f" stroke-width="1.1" d="M54 44 l-.5 6.4 M61 45.6 l-.4 6.6 M68.4 46.8 l-.3 6.8 M76 47.4 l-.1 6.9 M84 47.4 l.1 6.9 M91.6 46.8 l.3 6.8 M106 44 l.5 6.4"/>' +
        '<rect class="fr-thin" fill="#fffaf2" x="95" y="45.2" width="7.4" height="5.6" rx="1" transform="rotate(-11 98.7 48)"/>' +
        '<path fill="#e8545f" d="' + starPath(98.7, 48, 2, .9) + '"/>' +
        '</g>'
    },
    {
      id: 'yoyo', slot: 'hand', label: 'Yo-yo', icon: '118.4 118.4 37.9 37.9',
      lines: ['walk the dog!', 'up… and down… and up', 'I can do one trick'],
      // a red yo-yo hanging from his paw on its string, bobbing slowly (styles.css, yoyo-string and yoyo-ball): a cream middle with a mustard star
      svg: '<g class="hand-yoyo" transform="translate(133.4 123.6) rotate(-16)">' +
        '<g class="yoyo-string"><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3" d="M0 -1 V14"/><path class="fr-mark" stroke="#fffaf2" stroke-width="1.4" d="M0 -1 V14"/></g>' +
        '<g class="yoyo-ball"><circle class="fr-part" fill="#d9534f" cx="0" cy="21.4" r="8.2"/>' +
        '<circle class="fr-thin" fill="#fff3d6" cx="0" cy="21.4" r="4.8"/>' +
        '<path class="fr-thin" fill="#e8b84a" d="' + starPath(0, 21.6, 3.6, 1.6) + '"/>' +
        '<path class="fr-mark" stroke="#f08a84" stroke-width="1.6" d="M-5.6 17.4 Q-4.4 15 -2 14.4"/></g>' +
        '</g>'
    },
    {
      id: 'discman', slot: 'neck', spot: 'hip', label: 'CD player', icon: '31 106 38 34', mini: '37 110 26 28',
      lines: ['do not jog, it skips', 'track three is the one', 'anti-shock, they said'],
      // a silver portable CD player clipped at his hip (the same place as the cassette player): a belt clip on top, a round window with a shiny disc and two buttons
      svg: '<g class="neck-discman">' +
        '<g transform="translate(8.5 -5.2) rotate(-5 40 129)">' +
        '<rect class="fr-thin" fill="#8f8799" x="36" y="117" width="8" height="5.4" rx="1.6"/>' +
        '<rect class="fr-part" fill="#cfd3dc" x="30.4" y="120.2" width="19.2" height="19.2" rx="6.4"/>' +
        '<circle class="fr-thin" fill="#eef4fb" cx="40" cy="128.8" r="6.8"/>' +
        '<path class="fr-mark" stroke="#e8b84a" stroke-width="2.2" d="M35.6 126.4 A5 5 0 0 1 39 123.9"/>' +
        '<path class="fr-mark" stroke="#f08a84" stroke-width="2.2" d="M44.4 131.2 A5 5 0 0 1 41 133.7"/>' +
        '<path class="fr-mark" stroke="#a9c8f0" stroke-width="2.2" d="M43.6 125.2 A5 5 0 0 1 45 128"/>' +
        '<circle class="fr-thin" fill="#fffaf2" cx="40" cy="128.8" r="1.7"/>' +
        '<circle fill="#e8b84a" stroke="var(--pet-ink)" stroke-width=".6" cx="35.4" cy="136.6" r="1"/><circle fill="#d9534f" stroke="var(--pet-ink)" stroke-width=".6" cx="44.6" cy="136.6" r="1"/>' +
        '</g></g>'
    },
    {
      id: 'combatboots', slot: 'feet', label: 'Stompy boots', icon: '40 126 80 24', mini: '46 130 24 20',
      lines: ['stomp stomp', 'laced all the way up', 'puddles fear me'],
      svg: '<g class="feet-combat">' + [58, 102].map(function (x) {
        // a dark lace-up boot with a rounded toe, white laces and yellow stitching round a thick sole
        return '<path class="fr-part" fill="#4d4152" d="M' + (x - 8) + ' 132.6 H' + (x + 8) + ' L' + (x + 9.2) + ' 142.4 H' + (x - 9.2) + ' Z"/>' +
          '<path class="fr-thin" fill="#62546a" d="M' + (x - 7) + ' 142.4 C' + (x - 7) + ' 137.4 ' + (x + 7) + ' 137.4 ' + (x + 7) + ' 142.4 Z"/>' +
          '<path class="fr-mark" stroke="#fffaf2" stroke-width="1.1" d="M' + (x - 3) + ' 134.2 h6 M' + (x - 2.8) + ' 136.2 h5.6"/>' +
          '<path class="fr-part" fill="#33293a" d="M' + (x - 9.8) + ' 142 H' + (x + 9.8) + ' V145.2 C' + (x + 9.8) + ' 146.9 ' + (x + 7) + ' 147.2 ' + x + ' 147.2 C' + (x - 7) + ' 147.2 ' + (x - 9.8) + ' 146.9 ' + (x - 9.8) + ' 145.2 Z"/>' +
          '<path class="fr-mark" stroke="#ffd94d" stroke-width="1" stroke-dasharray="1.3 1.3" d="M' + (x - 8.4) + ' 143.6 H' + (x + 8.4) + '"/>';
      }).join('') + '</g>'
    },
    {
      id: 'flowercrown', slot: 'hat', label: 'Flower crown', icon: '32 30 96 36', mini: '50 34 60 26',
      lines: ['festival season!', 'no filter needed', 'picked them myself'],
      // a full band of pastel flowers across his forehead: seven blooms, big in the middle and small at the sides where it goes
      // round his head, with pairs of leaves and little white buds between them
      svg: '<g class="hat-flowercrown">' + onHead((function () {
        function at(t) { var u = 1 - t; return [14 * u * u + 160 * t * u + 146 * t * t, 71 * u * u + 84 * t * u + 71 * t * t]; }
        function leaf(x, y, turn) { return '<ellipse class="fr-thin" fill="#8fcf8a" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="3.9" ry="1.9" transform="rotate(' + turn.toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>'; }
        var vine = 'M14 71 Q80 42 146 71', out = '<g clip-path="url(#bodyClip)"><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="4.8" d="' + vine + '"/><path class="fr-mark" stroke="#8fcf8a" stroke-width="2.4" d="' + vine + '"/></g>';
        [.165, .295, .43, .57, .705, .835].forEach(function (t, i) {
          var p = at(t), lean = (t - .5) * 46;
          out += leaf(p[0] - 1, p[1] - 3.6, lean - 58) + leaf(p[0] + 1, p[1] + 3.4, lean + 58);
          if (i % 2 === (t < .5 ? 1 : 0)) out += '<circle fill="#fffaf2" stroke="var(--pet-ink)" stroke-width=".8" cx="' + (p[0] + 2.6).toFixed(1) + '" cy="' + (p[1] - 5.6).toFixed(1) + '" r="1.5"/>';
        });
        [[.1, 4.8, '#bfe6ff', '#ffd34d'], [.9, 4.8, '#c9b3f5', '#fff3c2'], [.36, 5.8, '#c9b3f5', '#fff3c2'], [.64, 5.8, '#bfe6ff', '#ffd34d'],
          [.23, 6.8, '#ff9ec4', '#ffd34d'], [.77, 6.8, '#ff9ec4', '#ffd34d'], [.5, 8.4, '#fff3c2', '#ff9ec4']].forEach(function (f) {
          var p = at(f[0]);
          out += bloom(p[0], p[1], f[1], f[2], f[3]);
        });
        return out;
      })()) + '</g>'
    },
    {
      id: 'galaxyhoodie', slot: 'body', label: 'Galaxy hoodie', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['I contain galaxies', 'reblog if you agree', 'space is my aesthetic'],
      // a deep purple hoodie printed with soft pink, violet and blue clouds and stars: the hood lies rolled round his shoulders,
      // two white cords with pink tips hang from it, and it has a front pocket and a ribbed hem
      svg: frock('galaxyhoodie', FR_ROUND, '#3b2f7a', frHem('#2c2463', 5, 1.03) + '<path class="fr-mark" stroke="#4a3c96" stroke-width="1" d="M30 128.4 v4 M42 132.4 v4 M55 135 v4 M67.4 136.6 v4 M80 137 v4 M92.6 136.6 v4 M105 135 v4 M118 132.4 v4 M130 128.4 v4"/>',
        '<ellipse fill="#8a4fd0" opacity=".7" cx="40" cy="122" rx="26" ry="10" transform="rotate(-18 40 122)"/>' +
        '<ellipse fill="#e46fc4" opacity=".6" cx="52" cy="126" rx="15" ry="5.4" transform="rotate(-18 52 126)"/>' +
        '<ellipse fill="#3fa9e0" opacity=".55" cx="112" cy="120" rx="24" ry="8" transform="rotate(14 112 120)"/>' +
        '<ellipse fill="#8a4fd0" opacity=".6" cx="96" cy="130" rx="18" ry="5" transform="rotate(8 96 130)"/>' +
        '<ellipse fill="#ffc4e8" opacity=".5" cx="50" cy="125.4" rx="7" ry="2.4" transform="rotate(-18 50 125.4)"/>' +
        '<ellipse fill="#bfe6ff" opacity=".5" cx="116" cy="119.4" rx="8" ry="2.4" transform="rotate(14 116 119.4)"/>' +
        '<path fill="#fffaf2" d="' + starPath(58, 129.6, 3, 1.2) + starPath(127, 123, 2.6, 1) + starPath(30, 121.6, 2.2, .9) + starPath(106, 131, 2.4, 1) + starPath(80, 130.4, 2, .8) + '"/>' +
        '<path class="fr-mark" stroke="#fffaf2" stroke-width="1.3" d="M40 124 h.1 M48 131.6 h.1 M68 133.6 h.1 M94 133.4 h.1 M116 126.6 h.1 M137 119.6 h.1 M23 116 h.1 M66 124.6 h.1 M95 124.6 h.1 M120 132 h.1 M38 118.4 h.1 M140 114 h.1"/>',
        '<path class="fr-mark" stroke="#6a58c4" stroke-width="1.4" d="M59 134.6 Q60.6 127.6 65 125 H95 Q99.4 127.6 101 134.6"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="9.4" d="M22 108.6 Q80 121.6 138 108.6"/><path class="fr-mark" stroke="#4a3c96" stroke-width="6.6" d="M22 108.6 Q80 121.6 138 108.6"/>' +
        '<path class="fr-mark" stroke="#6a58c4" stroke-width="1.5" d="M27 107.6 Q80 119.4 133 107.6"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1" d="M80 112.4 V117.6"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="2.8" d="M72.6 117 Q71.4 122 73 126.6 M87.4 117 Q88.8 121 87.4 124.4"/><path class="fr-mark" stroke="#fffaf2" stroke-width="1.3" d="M72.6 117 Q71.4 122 73 126.6 M87.4 117 Q88.8 121 87.4 124.4"/>' +
        '<rect class="fr-thin" fill="#ff9ec4" x="71.6" y="126" width="2.8" height="4" rx="1"/><rect class="fr-thin" fill="#ff9ec4" x="86" y="123.8" width="2.8" height="4" rx="1"/>')
    },
    {
      id: 'bubbletea', slot: 'hand', label: 'Bubble tea', icon: '119.2 84.4 48.7 48.7',
      lines: ['slurp!', 'extra pearls please', 'boba run?'],
      // a cup of lilac taro milk tea with dark pearls, a lid and a fat pink straw
      svg: '<g class="hand-bubbletea" transform="translate(133.4 123.6) rotate(10)"><g transform="translate(7.4 -1)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="6" d="M2 -20 L6 -36"/><path class="fr-mark" stroke="#ff8fc7" stroke-width="3.4" d="M2 -20 L6 -36"/>' +
        '<path class="fr-part" fill="#d9c4f2" d="M-10 -19 H10 L7.6 4 Q0 6.4 -7.6 4 Z"/>' +
        '<circle fill="#4a2f25" cx="-4.4" cy="0" r="2"/><circle fill="#4a2f25" cx="0" cy="1.2" r="2"/><circle fill="#4a2f25" cx="4.4" cy="0" r="2"/><circle fill="#4a2f25" cx="-2.2" cy="-3.4" r="2"/><circle fill="#4a2f25" cx="2.4" cy="-3.4" r="2"/>' +
        '<rect class="fr-part" fill="#fffaf2" x="-12" y="-22" width="24" height="4.6" rx="2.3"/>' +
        '<path class="fr-mark" stroke="#fffaf2" stroke-width="1.6" opacity=".8" d="M-6.6 -14 L-5.6 -8"/>' +
        '</g>' + '</g>'
    },
    {
      id: 'spinner', slot: 'hand', label: 'Fidget spinner', icon: '117.8 100.5 34.1 34.1',
      lines: ['wheeee', 'it helps me think', 'everyone had one'],
      // a three-lobed fidget spinner held flat-on by its centre: the lobes spin up, run, slow down and rest (styles.css, spinner-spin) while the cap stays still
      svg: '<g class="hand-spinner" transform="translate(133.4 123.6)"><g transform="translate(1.4 -6)">' +
        '<g class="spin-lobes"><circle fill="none" r="15"/>' + (function () {
          var edge = '', fill = '', dots = '', arms = '';
          for (var i = 0; i < 3; i++) {
            var a = -Math.PI / 2 + i * Math.PI * 2 / 3, x = (Math.cos(a) * 9).toFixed(1), y = (Math.sin(a) * 9).toFixed(1);
            arms += 'M0 0 L' + x + ' ' + y + ' ';
            edge += '<circle fill="var(--pet-ink)" cx="' + x + '" cy="' + y + '" r="6.1"/>';
            fill += '<circle fill="#c9b3f5" cx="' + x + '" cy="' + y + '" r="5.1"/>';
            dots += '<circle class="fr-thin" fill="#ff9ec4" cx="' + x + '" cy="' + y + '" r="2.6"/>';
          }
          return '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="9.4" d="' + arms + '"/>' + edge +
            '<path class="fr-mark" stroke="#c9b3f5" stroke-width="7.4" d="' + arms + '"/>' + fill + dots;
        })() + '<circle class="spin-blur" fill="none" stroke="#c9b3f5" stroke-width="6" r="9" opacity="0"/></g>' +
        '<circle class="fr-part" fill="#fffaf2" r="4"/><circle fill="#ff9ec4" r="1.6"/>' +
        '</g></g>'
    },
    {
      id: 'checkershoes', slot: 'feet', label: 'Checker slip-ons', icon: '40 128 80 22', mini: '47 134 22 16',
      lines: ['no laces, no worries', 'back at it again', 'off the wall'],
      svg: '<g class="feet-checker">' + [58, 102].map(function (x) {
        // a white slip-on shoe with a purple and white checked top. The checks are cut to the round top here, in thin strips,
        // not with a clip path: a shoe is drawn in several pets at once and a clip's id would be shared
        var top = 'M' + (x - 9.2) + ' 144.6 C' + (x - 9.2) + ' 138.4 ' + (x + 9.2) + ' 138.4 ' + (x + 9.2) + ' 144.6 Z', sq = '';
        for (var i = 0; i < 28; i++) {
          var u = -8.4 + i * .6, lo = 0, hi = .5, t;
          for (var k = 0; k < 14; k++) { t = (lo + hi) / 2; if (9.2 * (2 * t * t * (3 - 2 * t) - 1) < -Math.abs(u + .3)) lo = t; else hi = t; }
          var edge = 144.6 - 18.6 * t * (1 - t);   // the top's height over this strip
          for (var r = 0; r < 3; r++) {
            var y0 = Math.max(138.2 + r * 2.2, edge), y1 = 140.4 + r * 2.2;
            if ((r + Math.floor(i / 5)) % 2 === 0 && y1 > y0) sq += 'M' + (x + u).toFixed(1) + ' ' + y0.toFixed(1) + ' h.65 V' + y1.toFixed(1) + ' h-.65 Z ';
          }
        }
        return '<path fill="#fffaf2" d="' + top + '"/><path fill="#3b2f7a" d="' + sq + '"/><path class="fr-edge" style="stroke-width:1.5" d="' + top + '"/>' +
          '<path class="fr-part" fill="#fffaf2" d="M' + (x - 9.8) + ' 144.4 H' + (x + 9.8) + ' V145.4 C' + (x + 9.8) + ' 146.9 ' + (x + 7) + ' 147.2 ' + x + ' 147.2 C' + (x - 7) + ' 147.2 ' + (x - 9.8) + ' 146.9 ' + (x - 9.8) + ' 145.4 Z"/>';
      }).join('') + '</g>'
    },
    // ---- build 791: the 70s, the other half of the 70s & 80s pack ----
    {
      id: 'floppyhat', slot: 'hat', label: 'Floppy hat', icon: '40 8 80 46',
      lines: ['far out!', 'sunshine all day', 'peace and snacks'],
      // a wide, droopy felt hat in burnt orange: a brown band and a big white daisy
      svg: '<g class="hat-floppy" transform="rotate(-5 80 38)">' +
        '<path class="fr-part" fill="#d9813a" d="M43 40 Q45 30.6 62 29.6 Q80 27.4 98 29.6 Q115 30.6 117 40 Q114 45.8 104.4 44.4 Q96 48 88 45.6 Q80 48.6 72 45.6 Q64 48 55.6 44.4 Q46 45.8 43 40 Z"/>' +
        '<path class="fr-part" fill="#e8964c" d="M64.4 33 Q63.6 18.2 80 16.6 Q96.4 18.2 95.6 33 Q80 36.4 64.4 33 Z"/>' +
        '<path class="fr-mark" stroke="#f4b878" stroke-width="1.6" d="M68.6 27 Q69 21.4 74 19.4"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="5.6" d="M64.6 29 Q80 32.8 95.4 29"/><path class="fr-mark" stroke="#7a4a2a" stroke-width="3.6" d="M64.6 29 Q80 32.8 95.4 29"/>' +
        '<path fill="#e48b42" d="M44.4 40.6 Q60 36.4 80 36.2 Q100 36.4 115.6 40.6 Q113.6 44.6 104.4 43.6 Q96 47 88 44.8 Q80 47.6 72 44.8 Q64 47 55.6 43.6 Q46.4 44.6 44.4 40.6 Z"/>' +
        '<path class="fr-mark" stroke="#f4b878" stroke-width="1.4" d="M52 41 Q60 39.2 68 38.8"/>' +
        '<g transform="translate(92.6 30.6)">' + (function () {
          var p = '';
          for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; p += '<circle cx="' + (Math.cos(a) * 3.6).toFixed(1) + '" cy="' + (Math.sin(a) * 3.6).toFixed(1) + '" r="2.2"/>'; }
          return '<g fill="var(--pet-ink)" transform="scale(1.12)">' + p + '</g><g fill="#fffaf2">' + p + '</g>';
        })() + '<circle class="fr-thin" fill="#ffd34d" r="2.3"/></g>' +
        '</g>'
    },
    {
      id: 'groovyshirt', slot: 'body', label: 'Groovy shirt', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['groovy, baby', 'feel the funk', 'boogie down!'],
      // a burnt orange shirt with mustard, cream and brown waves, a big pointed collar and buttons
      svg: frock('groovyshirt', FR_V, '#e8833a', frHem('#b9582a', 4, 1.02),
        [[110, '#f5c04a', 4.4], [117.4, '#fff0d6', 2.4], [124, '#7a4a2a', 3.6], [131, '#f5c04a', 4.4], [138, '#fff0d6', 2.4]].map(function (b) {
          return '<path class="fr-mark" stroke="' + b[1] + '" stroke-width="' + b[2] + '" d="M0 ' + b[0] + ' q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/>';
        }).join(''),
        frBoth('<path class="fr-part" fill="#fff0d6" d="M38 107.2 Q54 108.6 66 111.4 L80 121 L70.4 132 L61.4 117 Q49 112.6 38 107.2 Z"/>') +
        '<circle class="fr-thin" fill="#7a4a2a" cx="80" cy="126" r="1.4"/><circle class="fr-thin" fill="#7a4a2a" cx="80" cy="131.6" r="1.4"/>')
    },
    {
      id: 'peacecharm', slot: 'neck', label: 'Peace pendant', icon: '44 106 72 32', mini: '66 112 28 24',
      lines: ['peace, love, snacks', 'make snacks, not war', 'good vibes only'],
      // a leather cord with two wooden beads and a gold peace sign
      svg: '<g class="neck-peace">' +
        '<path class="fr-mark" clip-path="url(#bodyClip)" stroke="var(--pet-ink)" stroke-width="2.6" d="M16 107 Q80 133 144 107"/>' +
        '<path class="fr-mark" clip-path="url(#bodyClip)" stroke="#a8703f" stroke-width="1.3" d="M16 107 Q80 133 144 107"/>' +
        [.4, .6].map(function (t) { var p = neckAt(t); return '<circle class="fr-thin" fill="#c98a4f" cx="' + p[0].toFixed(1) + '" cy="' + (p[1] - .4).toFixed(1) + '" r="1.9"/>'; }).join('') +
        '<circle class="locket-ring" cx="80" cy="119.4" r="1.7"/>' +
        '<circle class="fr-part" fill="#ffd96a" cx="80" cy="126.6" r="6"/>' +
        '<circle class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.2" cx="80" cy="126.6" r="4.1"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.2" d="M80 122.5 V130.7 M80 126.8 L77.1 129.7 M80 126.8 L82.9 129.7"/>' +
        '<path class="fr-mark" stroke="#fff6cf" stroke-width="1.2" d="M75.8 124.4 Q76.6 122.4 78.4 121.8"/>' +
        '</g>'
    },
    {
      id: 'cane', slot: 'hand', label: 'Disco cane', icon: '103.3 84.8 63.1 63.1',
      lines: ['strut your stuff', 'tap, tap, boogie', 'a gentleman of the dance floor'],
      // a long slim dandy's cane held a third of the way down: the round gold knob up by his cheek, the shaft slanting down and out to a gold tip on the floor
      svg: '<g class="hand-cane hand-tall" transform="translate(133.4 123.6) rotate(11)">' +
        '<rect class="fr-part" fill="#8a5638" x="-1.8" y="-25" width="3.6" height="45" rx="1.6"/>' +
        '<path class="fr-mark" stroke="#e8c49a" stroke-width="1" d="M-.6 -22 V17"/>' +
        '<rect class="fr-part" fill="#f5c04a" x="-2.3" y="18.4" width="4.6" height="3.4" rx="1.2"/>' +
        '<rect class="fr-thin" fill="#f5c04a" x="-2.6" y="-27.6" width="5.2" height="2.6" rx="1"/>' +
        '<circle class="fr-part" fill="#f5c04a" cx="0" cy="-32" r="4.6"/>' +
        '<path class="fr-mark" stroke="#fff6cf" stroke-width="1.3" d="M-2.4 -33.4 Q-1.8 -35.4 .2 -35.8"/>' +
        '</g>'
    },
    {
      id: 'discoplatforms', slot: 'feet', label: 'Disco platforms', icon: '40 126 80 24', mini: '47 130 22 20',
      lines: ['taller and shinier', 'disco feet!', 'stayin’ upright'],
      svg: '<g class="feet-disco">' + [58, 102].map(function (x) {
        // a short pink shoe with an ankle strap on a tall gold glitter platform
        return '<path class="fr-part" fill="#f58fbd" d="M' + (x - 8) + ' 140 C' + (x - 8.4) + ' 134.4 ' + (x + 8.4) + ' 134.4 ' + (x + 8) + ' 140 Z"/>' +
          '<path class="fr-mark" stroke="#d9649c" stroke-width="1.6" d="M' + (x - 7.6) + ' 137.4 H' + (x + 7.6) + '"/>' +
          '<path class="fr-part" fill="#f0c14b" d="M' + (x - 9.6) + ' 139.4 H' + (x + 9.6) + ' V145.2 C' + (x + 9.6) + ' 147.2 ' + (x + 7) + ' 147.6 ' + x + ' 147.6 C' + (x - 7) + ' 147.6 ' + (x - 9.6) + ' 147.2 ' + (x - 9.6) + ' 145.2 Z"/>' +
          '<path class="fr-mark" stroke="#fff6cf" stroke-width="1.4" d="M' + (x - 6) + ' 141.8 h.1 M' + (x - 1.6) + ' 143.8 h.1 M' + (x + 3) + ' 141.6 h.1 M' + (x + 6.4) + ' 144.6 h.1 M' + (x - 4) + ' 145.6 h.1"/>' +
          '<path class="fr-mark" stroke="#b9852a" stroke-width="1" d="M' + (x - 8.8) + ' 140.8 H' + (x + 8.8) + '"/>';
      }).join('') + '</g>'
    },
    // ---- build 792: Preppy, the other half of the 90s pack (the neat, sunny opposite of grunge) ----
    {
      id: 'paddedband', slot: 'hat', label: 'Padded headband', snug: true, icon: '30 22 100 46', mini: '34 24 92 42',
      lines: ['neat as a pin', 'top of the class', 'headband on, ready'],
      // a fat padded navy headband across the top of his head, like the maid's hairband sits, with a yellow stripe and a navy bow at one side
      svg: '<g class="hat-padband">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="12.6" d="M41 61 C52 35 108 35 119 61"/>' +
        '<path class="fr-mark" stroke="#33457a" stroke-width="9.8" d="M41 61 C52 35 108 35 119 61"/>' +
        '<path class="fr-mark" stroke="#5a6ea8" stroke-width="2.6" d="M45 55.4 C56 35.4 104 35.4 115 55.4"/>' +
        '<path class="fr-mark" stroke="#f2c94c" stroke-width="1.8" d="M43.4 59.6 C54 36.2 106 36.2 116.6 59.6"/>' +
        '<g transform="translate(104.4 43.6) rotate(30) scale(2.3)"><path class="fr-thin" fill="#33457a" d="M0 0 c-3 -3.6 -8 -3.6 -7.4 -.6 c.4 2.2 4.4 2.2 7.4 .6 Z M0 0 c3 -3.6 8 -3.6 7.4 -.6 c-.4 2.2 -4.4 2.2 -7.4 .6 Z"/>' +
        '<circle class="fr-thin" fill="#f2c94c" r="1.6"/></g>' +
        '</g>'
    },
    {
      id: 'plaiddress', slot: 'body', label: 'Plaid blazer dress', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['totally buttoned up', 'so preppy', 'plaid is a lifestyle'],
      // a yellow plaid blazer dress: navy and white checks, navy lapels, two gold buttons and a little pocket
      svg: frock('plaiddress', FR_V, '#f2c94c', frHem('#33457a', 4, 1.02),
        frStripes(4, 160, 16, 4.6, '#33457a', .3) + frBands([108, 122, 136], 4.6, '#33457a', .3) +
        frStripes(11, 160, 16, 1, '#fffaf2', .75) + frBands([115.5, 129.5], 1, '#fffaf2', .75),
        frBoth('<path class="fr-part" fill="#33457a" d="M40 107.4 Q54 108.8 66 111.4 L80 121 L75.6 125.6 L62 116 Q50 112.2 40 107.4 Z"/>') +
        '<path class="fr-part" fill="#f2c94c" d="M100.4 120.6 H110.6 L110 127 H101 Z"/><path class="fr-mark" stroke="#33457a" stroke-width="1.2" d="M100.6 122.4 H110.4"/>' +
        '<circle class="fr-thin" fill="#ffe08a" cx="76" cy="127.6" r="1.5"/><circle class="fr-thin" fill="#ffe08a" cx="76" cy="132.4" r="1.5"/>' +
        '<circle class="fr-thin" fill="#ffe08a" cx="84" cy="127.6" r="1.5"/><circle class="fr-thin" fill="#ffe08a" cx="84" cy="132.4" r="1.5"/>')
    },
    {
      id: 'minibackpack', slot: 'neck', spot: 'hip', label: 'Sling backpack', icon: '12 96 140 46', mini: '90 108 34 32',
      lines: ['snacks inside', 'off to class!', 'tiny but roomy'],
      // a tiny sling backpack worn across him: the strap over one shoulder with a yellow buckle, running on under the bag round his side,
      // and the bag at the front of his right side (clear of the held thing and the toy), navy with a yellow pocket
      svg: '<g class="neck-backpack">' +
        '<path class="fr-mark" clip-path="url(#bodyClip)" stroke="var(--pet-ink)" stroke-width="5.4" d="M14 102 Q104 116.4 161.6 137.3"/>' +
        '<path class="fr-mark" clip-path="url(#bodyClip)" stroke="#33457a" stroke-width="3.2" d="M14 102 Q104 116.4 161.6 137.3"/>' +
        '<g transform="rotate(10 58 109.6)"><rect class="fr-part" fill="#f2c94c" x="54.6" y="106.4" width="7" height="6.4" rx="1.4"/>' +
        '<path class="fr-mark" stroke="#33457a" stroke-width="1" d="M58.1 107.8 V111.4"/></g>' +
        '<g transform="translate(70 -3) rotate(-8 37 129)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3.6" d="M32.6 119.6 Q37 113.4 41.4 119.6"/><path class="fr-mark" stroke="#33457a" stroke-width="1.8" d="M32.6 119.6 Q37 113.4 41.4 119.6"/>' +
        '<path class="fr-part" fill="#33457a" d="M27.4 125 Q27.4 118.6 37 118.6 Q46.6 118.6 46.6 125 V136.4 Q46.6 139.4 43.6 139.4 H30.4 Q27.4 139.4 27.4 136.4 Z"/>' +
        '<path class="fr-part" fill="#f2c94c" d="M30.4 129.4 H43.6 V135.6 Q43.6 137.2 42 137.2 H32 Q30.4 137.2 30.4 135.6 Z"/>' +
        '<path class="fr-mark" stroke="#33457a" stroke-width="1" d="M31.4 131.2 H42.6"/>' +
        '<path class="fr-mark" stroke="#8fa2d6" stroke-width="1.1" d="M30 123.4 Q37 121.6 44 123.4"/>' +
        '<circle class="fr-thin" fill="#ffe08a" cx="40.6" cy="123" r="1"/>' +
        '</g></g>'
    },
    {
      id: 'featherpen', slot: 'hand', label: 'Feather pen', icon: '108.9 84.5 55.5 55.5',
      lines: ['dear diary…', 'so fluffy to write with', 'signed with love'],
      // a lilac pen with a gold band and a nib, and a small pink pom of fluff on top
      svg: '<g class="hand-featherpen" transform="translate(133.4 123.6) rotate(16)">' +
        '<path class="fr-part" fill="#fffaf2" d="M-2.6 6 L0 13 L2.6 6 Z"/><path fill="var(--pet-ink)" d="M-.9 10.6 L0 13 L.9 10.6 Z"/>' +
        '<rect class="fr-part" fill="#c9b3f5" x="-2.8" y="-26" width="5.6" height="32.6" rx="2.2"/>' +
        '<path class="fr-mark" stroke="#ffe08a" stroke-width="3" d="M-2.2 -2 H2.2"/>' +
        '<path class="fr-mark" stroke="#e8deff" stroke-width="1.2" d="M-1 -23 V-6"/>' + (function () {
          var puffs = [[0, -30, 3.6], [-3.4, -28, 2.6], [3.4, -28.2, 2.6], [-2, -33, 2.4], [2.2, -33.2, 2.4]], e = '', f = '';
          puffs.forEach(function (p) { e += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] + 1) + '"/>'; f += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '"/>'; });
          return '<g fill="var(--pet-ink)">' + e + '</g><g fill="#ff9ec4">' + f + '</g>';
        })() +
        '</g>'
    },
    {
      id: 'kneesocks', slot: 'feet', label: 'Socks & loafers', icon: '40 124 80 26', mini: '46 128 24 22',
      lines: ['pulled up neat', 'shiny loafers!', 'tap tap tap'],
      svg: '<g class="feet-loafers">' + [58, 102].map(function (x) {
        // a white knee sock with a navy-striped cuff in a burgundy loafer with a strap across the top
        return '<path class="fr-part" fill="#fffaf2" d="M' + (x - 7.6) + ' 130.4 H' + (x + 7.6) + ' V141 H' + (x - 7.6) + ' Z"/>' +
          '<path class="fr-mark" stroke="#33457a" stroke-width="1.3" d="M' + (x - 7.2) + ' 132.4 H' + (x + 7.2) + ' M' + (x - 7.2) + ' 134.8 H' + (x + 7.2) + '"/>' +
          '<path class="fr-part" fill="#8a2f3a" d="M' + (x - 9.2) + ' 142.2 C' + (x - 9.2) + ' 138.4 ' + (x + 9.2) + ' 138.4 ' + (x + 9.2) + ' 142.2 C' + (x + 9.4) + ' 145.8 ' + (x + 5) + ' 146.8 ' + x + ' 146.8 C' + (x - 5) + ' 146.8 ' + (x - 9.4) + ' 145.8 ' + (x - 9.2) + ' 142.2 Z"/>' +
          '<path class="fr-part" fill="#a8434f" d="M' + (x - 6.6) + ' 140.4 H' + (x + 6.6) + ' V142.8 H' + (x - 6.6) + ' Z"/>' +
          '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1" d="M' + (x - 1.8) + ' 141.6 H' + (x + 1.8) + '"/>' +
          '<path class="fr-mark" stroke="#c46a75" stroke-width="1.2" d="M' + (x - 6) + ' 144.6 Q' + (x - 4.4) + ' 145.6 ' + (x - 2) + ' 145.6"/>';
      }).join('') + '</g>'
    },
    // ---- builds 800 and 803: Kogal, the 90s Shibuya schoolgirl look (the Gyaru pack's second theme), and gal sandals for the Tropical Gal theme ----
    {
      id: 'snapclips', slot: 'hat', label: 'Snap clips', icon: '30 36 104 44',
      lines: ['click, click, click', 'pastel and pinned back', 'a flower for good luck'],
      // where a fringe would be pinned back, up at the side of his head above his left eye: three plump glossy snap clips, spaced along an arc that follows his head and each turned with it, in baby pink, lilac and mint, each with a little
      // charm (a bunny head, a strawberry, a star); on his right one fluffy pink flower clip (body coordinates)
      svg: '<g class="hat-snapclips">' + onHead(
        [[103.8, 56.5, -58.6, '#ffb3cf', 'bunny'], [115.4, 65, -49.3, '#d4c2f7', 'berry'], [125.6, 75.3, -40, '#a8e6cf', 'star']].map(function (c) {
          // a plump glossy snap clip, wide end to the right with its little charm: a bunny head, a strawberry or a star
          var charm = c[4] === 'bunny' ? '<g transform="translate(3.6 0)"><path class="fr-thin" fill="#fffaf2" d="M-2 -1.6 Q-2.6 -6 -1 -6 Q0 -5.6 -.6 -1.8 Z M2 -1.6 Q2.6 -6 1 -6 Q0 -5.6 .6 -1.8 Z"/><circle class="fr-thin" fill="#fffaf2" r="2.6"/><circle fill="var(--pet-ink)" cx="-.9" cy="-.2" r=".45"/><circle fill="var(--pet-ink)" cx=".9" cy="-.2" r=".45"/></g>'
            : c[4] === 'berry' ? '<g transform="translate(3.6 .4)"><path class="fr-thin" fill="#ff6b7d" d="M0 2.8 C-3.2 1 -3 -2.4 0 -2 C3 -2.4 3.2 1 0 2.8 Z"/><path fill="#7fc97f" d="M-1.8 -2.2 L0 -3.4 L1.8 -2.2 L0 -1.4 Z"/><circle fill="#fff6cf" cx="-.9" cy="0" r=".35"/><circle fill="#fff6cf" cx=".9" cy=".3" r=".35"/><circle fill="#fff6cf" cx="0" cy="1.4" r=".35"/></g>'
            : '<path class="fr-thin" fill="#ffe08a" d="' + starPath(3.6, 0, 2.9, 1.3) + '"/>';
          return '<g transform="translate(' + c[0] + ' ' + c[1] + ') rotate(' + c[2] + ') scale(1.25)">' +
            // bent along a gentle arc, as if lying on his round head
            '<path class="fr-part" fill="' + c[3] + '" d="M4 -4.2 A4.2 4.2 0 0 1 4 4.2 Q-2.4 3.2 -8.2 .6 A2.5 2.5 0 0 1 -7.2 -4.2 Q-1.8 -5.6 4 -4.2 Z"/>' +
            '<path class="fr-mark" stroke="#fff" stroke-width=".9" opacity=".7" d="M3.4 -2.4 A2.4 2.4 0 0 1 3.4 2.4 Q-2 1.6 -7 -.4 A1.2 1.2 0 0 1 -6.6 -2.6 Q-1.6 -3.6 3.4 -2.4 Z"/>' +
            '<path class="fr-mark" stroke="#fff" stroke-width="1.2" d="M-5.8 -2.8 Q-3.8 -3.6 -1.6 -3.4"/>' + charm + '</g>';
        }).join('') +
        '<g transform="translate(48.6 60)">' + (function () {
          var outer = '', inner = '', i;
          for (i = 0; i < 9; i++) { var a = i * Math.PI * 2 / 9; outer += '<circle cx="' + (Math.cos(a) * 5.8).toFixed(1) + '" cy="' + (Math.sin(a) * 5.8).toFixed(1) + '" r="3.6"/>'; }
          for (i = 0; i < 6; i++) { var b2 = i * Math.PI / 3 + .3; inner += '<circle cx="' + (Math.cos(b2) * 2.9).toFixed(1) + '" cy="' + (Math.sin(b2) * 2.9).toFixed(1) + '" r="2.6"/>'; }
          return '<g fill="var(--pet-ink)" transform="scale(1.1)">' + outer + '</g><g fill="#ff9ec4">' + outer + '</g>' +
            '<g fill="var(--pet-ink)" opacity=".35">' + inner + '</g><g fill="#ffc4dc">' + inner + '</g><circle class="fr-thin" fill="#ffe14d" r="2"/>';
        })() + '</g>') + '</g>'
    },
    {
      id: 'kogalvest', slot: 'body', label: 'Knit vest & shirt', layer: 'body', sleeves: true, icon: '8 100 144 52',
      lines: ['school, but make it cute', 'the classic check!', 'after-school look'],
      // a camel V-neck knit vest over a white shirt (its sleeves are his arms), the shirt's open pointed collar lying over the deep V, and a short pleated skirt in the classic sand beige check (black, white and thin red lines) below the vest
      svg: (function () {
        var side = [[148.6, 113.8], [143, 119.4], [134.7, 123.4], [124, 126.4], [111.1, 128.6], [96.4, 129.8], [80, 130.2], [63.6, 129.8], [48.9, 128.6], [36, 126.4], [25.3, 123.4], [17, 119.4], [11.4, 113.8]];
        var vest = 'M15 106 Q46 107.6 60 109.6 L80 127.4 L100 109.6 Q114 107.6 145 106' + side.map(function (q) { return ' L' + q[0] + ' ' + q[1]; }).join('') + ' Z';
        // the skirt: a band from the vest's hem down past his own bottom edge, cut to his outline, with pleats and a plain sand beige check
        var hem = side.slice(1, -1), skirt = 'M' + hem.map(function (q) { return q[0] + ' ' + (q[1] - 1); }).join(' L') + ' L' + hem.slice().reverse().map(function (q) { return q[0] + ' ' + (q[1] + 9.6).toFixed(1); }).join(' L') + ' Z';
        var pleats = hem.map(function (q) { return 'M' + q[0] + ' ' + (q[1] + 1) + ' v8'; }).join(' ');
        return '<g class="cl fr-kogalvest"><clipPath id="kogalvestClip"><path d="' + vest + '"/></clipPath><clipPath id="kogalSkirtClip"><path d="' + skirt + '"/></clipPath>' +
          '<g clip-path="url(#bodyClip)"><path fill="#e6cfa3" d="' + skirt + '"/><g clip-path="url(#kogalSkirtClip)">' +
          '<path class="fr-mark" stroke="#2f2a33" stroke-width="1.3" d="M0 ' + 134.6 + ' Q80 ' + 146.2 + ' 160 ' + 134.6 + '"/>' +
          '<path class="fr-mark" stroke="#fffaf2" stroke-width="1" d="M0 ' + 136.8 + ' Q80 ' + 148.4 + ' 160 ' + 136.8 + '"/>' +
          '<path class="fr-mark" stroke="#2f2a33" stroke-width="1.2" d="' + hem.map(function (q) { return 'M' + (q[0] + 3.4) + ' ' + q[1] + ' v10'; }).join(' ') + '"/>' +
          '<path class="fr-mark" stroke="#fffaf2" stroke-width=".9" d="' + hem.map(function (q) { return 'M' + (q[0] + 5.4) + ' ' + q[1] + ' v10'; }).join(' ') + '"/>' +
          '<path class="fr-mark" stroke="#d93a4a" stroke-width=".7" d="' + hem.map(function (q) { return 'M' + (q[0] - 2.6) + ' ' + q[1] + ' v10'; }).join(' ') + '"/>' +
          '<path class="fr-mark" stroke="#b8996a" stroke-width="1.1" d="' + pleats + '"/></g>' +
          '<path class="fr-part" fill="none" d="' + skirt + '"/></g>' +
          '<path fill="#fffaf2" d="M56 108.4 Q80 113 104 108.4 L80 129.4 Z"/>' +
          '<path fill="#c9955a" d="' + vest + '"/><g clip-path="url(#kogalvestClip)">' +
          '<path class="fr-mark" stroke="#b5814a" stroke-width="1" d="M26 114 v12 M40 117 v12 M120 117 v12 M134 114 v12"/></g>' +
          '<path class="fr-edge" d="' + vest + '"/>' +
          '<path class="fr-mark" stroke="#9c6a36" stroke-width="2.2" d="M' + side.slice(1, -1).map(function (q) { return q[0] + ' ' + (q[1] - 1.4); }).join(' L') + '"/>' +
          '<path class="fr-mark" stroke="#a8743e" stroke-width="2.4" d="M61 110.6 L80 126.8 L99 110.6"/>' +
          frBoth('<path class="fr-part" fill="#fffaf2" d="M57.4 107.8 Q66 109 71.4 110.6 L80 118.4 L73.6 121.8 L66.4 113.6 Q61 111 57.4 107.8 Z"/>') +
          '</g>';
      })()
    },
    {
      id: 'schooltie', slot: 'neck', label: 'Loose school tie', icon: '64 110 32 36', mini: '66 112 28 32',
      lines: ['tied it myself!', 'loose is cooler', 'ready for class'],
      // a slack long tie in pink and black diamonds: the knot low in the V, the blade hanging down the front a little askew
      svg: '<g class="neck-schooltie" transform="rotate(5 80 121)"><clipPath id="schoolTieClip"><path d="M77.4 125.4 H82.6 L85.4 139.4 L80 143.6 L74.6 139.4 Z"/></clipPath>' +
        '<path fill="#ff8fc0" d="M77.4 125.4 H82.6 L85.4 139.4 L80 143.6 L74.6 139.4 Z"/>' +
        '<path fill="#2f2a33" clip-path="url(#schoolTieClip)" d="M80 126.6 l2.6 3.4 l-2.6 3.4 l-2.6 -3.4 Z M80 133.6 l2.8 3.6 l-2.8 3.6 l-2.8 -3.6 Z"/>' +
        '<path class="fr-mark" stroke="#fffaf2" stroke-width=".7" clip-path="url(#schoolTieClip)" d="M74 125 L86 141 M86 125 L74 141"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.4" d="M77.4 125.4 H82.6 L85.4 139.4 L80 143.6 L74.6 139.4 Z"/>' +
        '<path class="fr-part" fill="#ff6fae" d="M76.6 120.6 H83.4 L82.2 126 H77.8 Z"/>' +
        '<path class="fr-mark" stroke="#2f2a33" stroke-width="1" d="M78.4 122.4 l3.2 2"/>' +
        '</g>'
    },
    {
      id: 'schoolbag', slot: 'hand', label: 'School bag', icon: '120.5 110.4 38.2 38.2',
      lines: ['homework? never heard of it', 'charms on charms', 'off to the station'],
      // a navy satchel hanging from his paw by its handles, clear of the floor: one lighter flap line, a gold clasp, and a big pink plush bunny charm and a star on the outer side
      svg: '<g class="hand-schoolbag" transform="translate(133.4 123.6) rotate(-16)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3.2" d="M-5 4.4 Q-5 -2.4 0 -2.4 Q5 -2.4 5 4.4"/><path class="fr-mark" stroke="#2f3f6e" stroke-width="1.6" d="M-5 4.4 Q-5 -2.4 0 -2.4 Q5 -2.4 5 4.4"/>' +
        '<rect class="fr-part" fill="#2f3f6e" x="-10.6" y="3.6" width="21.2" height="13.6" rx="2.4"/>' +
        '<path class="fr-mark" stroke="#5a6ea8" stroke-width="1.3" d="M-10 9.6 H10"/>' +
        '<rect class="fr-thin" fill="#f5c04a" x="-2" y="8.2" width="4" height="3.6" rx="1"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1" d="M4.6 2.6 Q10 4 12.6 6.6 M4.6 2.6 Q6 6 6.4 8"/>' +
        '<path class="fr-thin" fill="#ffe14d" d="' + starPath(6.4, 10.4, 2.8, 1.2) + '"/>' +
        '<g transform="translate(14.4 11)"><path class="fr-thin" fill="#ffb3d1" d="M-3.8 -3.4 Q-4.6 -11 -2 -11 Q0 -10.6 -1.4 -4 Z M3.8 -3.4 Q4.6 -11 2 -11 Q0 -10.6 1.4 -4 Z"/>' +
        '<path fill="#ff8fc0" d="M-2.8 -4.4 Q-3.2 -9 -2.2 -9.4 Q-1.4 -9 -2 -4.4 Z M2.8 -4.4 Q3.2 -9 2.2 -9.4 Q1.4 -9 2 -4.4 Z"/>' +
        '<circle class="fr-thin" fill="#ffb3d1" cx="0" cy="0" r="5"/>' +
        '<circle fill="var(--pet-ink)" cx="-1.8" cy="-.4" r=".75"/><circle fill="var(--pet-ink)" cx="1.8" cy="-.4" r=".75"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width=".8" d="M-.8 1.4 Q0 2.2 .8 1.4"/><circle fill="#ff8fc0" cx="-3" cy="1.2" r=".9"/><circle fill="#ff8fc0" cx="3" cy="1.2" r=".9"/></g>' +
        '</g>'
    },
    {
      id: 'galsandals', slot: 'feet', label: 'Gal platform sandals', icon: '40 124 80 26', mini: '46 128 24 22',
      lines: ['taller by a mile', 'beach to Shibuya', 'clomp clomp'],
      svg: '<g class="feet-galsandals">' + [58, 102].map(function (x) {
        // a chunky white platform with a pink stripe, two thin white straps over his foot and a little red hibiscus on the top strap
        var o = x < 80 ? -1 : 1, petals = '';
        for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * Math.PI * 2 / 5; petals += '<circle fill="#e8343f" cx="' + (x + o * 4 + Math.cos(a) * 1.7).toFixed(1) + '" cy="' + (134.6 + Math.sin(a) * 1.7).toFixed(1) + '" r="1.5"/>'; }
        return '<path class="fr-part" fill="#fffaf2" d="M' + (x - 9.8) + ' 139.4 H' + (x + 9.8) + ' V145.2 C' + (x + 9.8) + ' 147.2 ' + (x + 7) + ' 147.6 ' + x + ' 147.6 C' + (x - 7) + ' 147.6 ' + (x - 9.8) + ' 147.2 ' + (x - 9.8) + ' 145.2 Z"/>' +
          '<path class="fr-mark" stroke="#ff8fc0" stroke-width="1.5" d="M' + (x - 9) + ' 143.4 H' + (x + 9) + '"/>' +
          '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3.4" d="M' + (x - 7.4) + ' 135.4 Q' + x + ' 133 ' + (x + 7.4) + ' 135.4 M' + (x - 8) + ' 139 Q' + x + ' 136.8 ' + (x + 8) + ' 139"/>' +
          '<path class="fr-mark" stroke="#fffaf2" stroke-width="1.8" d="M' + (x - 7.4) + ' 135.4 Q' + x + ' 133 ' + (x + 7.4) + ' 135.4 M' + (x - 8) + ' 139 Q' + x + ' 136.8 ' + (x + 8) + ' 139"/>' +
          petals + '<circle fill="#ffe14d" cx="' + (x + o * 4) + '" cy="134.6" r=".9"/>';
      }).join('') + '</g>'
    },
    // ---- build 798: a stand-alone outfit (in no pack) ----
    {
      id: 'pinkjumpsuit', slot: 'body', label: 'Pink denim jumpsuit', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['pretty in pink denim', 'one piece, zero fuss', 'zip up and go'],
      // bubblegum-pink denim all in one: white topstitching, a small collar, a zip down the middle and one chest pocket; darker pink at the hem and seams
      svg: frock('pinkjumpsuit', FR_V, '#ff9ec7', frHem('#e46ea6', 4, 1.02),
        '<path class="fr-mark" stroke="#e46ea6" stroke-width="1.3" d="M38 128 Q48 133 56 134 M122 128 Q112 133 104 134"/>' +
        '<path class="fr-mark" stroke="#fffaf2" stroke-width="1" stroke-dasharray="1.6 1.6" d="M20 112 Q50 126 80 129 Q110 126 140 112 M84 122 V135"/>',
        frBoth('<path class="fr-part" fill="#ff9ec7" d="M44 107.8 Q56 109.2 66 111.4 L80 121 L77 125 L63 115.8 Q53 112.4 44 107.8 Z"/>') +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.3" d="M80 123 V135.6"/>' +
        '<rect class="fr-thin" fill="#fffaf2" x="78.4" y="124" width="3.2" height="4.6" rx="1.2"/>' +
        '<path class="fr-part" fill="#ff9ec7" d="M100 117.4 H112 L111.4 126 Q106 127.4 100.6 126 Z"/>' +
        '<path class="fr-mark" stroke="#fffaf2" stroke-width=".9" stroke-dasharray="1.2 1.2" d="M101.4 119.4 H110.6"/>')
    },
    // ---- build 810: the Lost Kingdom duo pack (a green-cloaked maiden, a wandering knight in dark steel) ----
    {
      id: 'maidencloak', slot: 'body', label: 'Maiden cloak', layer: 'body', hood: true, sleeves: true, icon: '4 14 152 130',
      lines: ['safe travels, little one', 'the road is long', 'rest by the fire a while'],
      // a moss green travelling cloak: a hood with a floppy pointed tip and a face opening, a darker lining, gold stitching, gold leaf sprigs and a leaf brooch on the brow, and two gold-tipped cords
      svg: '<g class="cloak-maiden">' +
        '<path class="fr-part" fill="#7fb58a" fill-rule="evenodd" d="M80 34 C86 30 92 22 106 20 C103 27 105 34 110 40 C132 50 149 76 149 102 C149 130 120 140 80 140 C40 140 11 130 11 102 C11 69 34 34 80 34 Z M80 69 C51 69 27 82 27 99 C27 117 51 130 80 130 C109 130 133 117 133 99 C133 82 109 69 80 69 Z"/>' +
        '<path class="fr-mark" stroke="#a9d4ae" stroke-width="2.2" d="M27 80 C31 64 43 51 58 45"/>' +
        '<path class="fr-mark" stroke="#5f9670" stroke-width="1.4" d="M92 36 Q98 30 102 24 M118 50 Q126 58 131 68"/>' +
        '<ellipse fill="none" stroke="#5f9670" stroke-width="5" cx="80" cy="99.5" rx="56.5" ry="33.5"/>' +
        '<ellipse fill="none" stroke="#f6d98a" stroke-width="1.3" stroke-dasharray="2.6 2.8" stroke-linecap="round" cx="80" cy="99.5" rx="61.4" ry="38"/>' +
        frBoth('<path class="fr-mark" stroke="#f6d98a" stroke-width="1.3" d="M31 72 Q38 58 54 50"/>' +
          '<path fill="#f6d98a" d="M33.6 67 C28.6 66 26.4 62 27.4 57.6 C31.6 59 34.2 62.4 33.6 67 Z M39.6 59.4 C41.2 63.6 45.2 65.2 49.4 63.6 C47.6 59.6 44 58 39.6 59.4 Z M46 54 C42.6 50.6 43 46 46.4 43 C49.4 46.4 49.4 50.6 46 54 Z"/>') +
        '<path class="fr-thin" fill="#f2c14e" d="M80 52 C84.6 54.4 85 60 80 64 C75 60 75.4 54.4 80 52 Z"/><path class="fr-mark" stroke="#b9832a" stroke-width="1" d="M80 55 V62"/>' +
        '<path class="fr-mark" stroke="#f2c14e" stroke-width="1.8" d="M69 131.6 C68 134 67 136 67 138 M91 131.6 C92 134 93 136 93 138"/>' +
        '<circle class="fr-thin" fill="#f2c14e" cx="67" cy="139.6" r="2.2"/><circle class="fr-thin" fill="#f2c14e" cx="93" cy="139.6" r="2.2"/>' +
        '</g>'
    },
    {
      id: 'emeraldcharm', slot: 'neck', label: 'Emerald charm', icon: '44 106 72 36', mini: '66 114 28 26',
      lines: ['green as spring moss', 'it glows when I am brave', 'a keepsake from far away'],
      svg: '<g class="neck-emerald">' +
        '<path class="locket-chain" clip-path="url(#bodyClip)" d="M16 107 Q80 133 144 107"/>' +
        '<circle class="locket-ring" cx="80" cy="119.6" r="1.9"/>' +
        '<path class="fr-part" fill="#4fc28a" d="M80 121.6 C84.4 126.4 86 129.4 86 131.8 A6 6 0 0 1 74 131.8 C74 129.4 75.6 126.4 80 121.6 Z"/>' +
        '<path fill="#2f9d6c" d="M80 137.8 A6 6 0 0 0 86 131.8 C86 130.8 85.7 129.7 85.1 128.4 C84.6 132 82.6 135.4 78.4 137.6 C78.9 137.7 79.4 137.8 80 137.8 Z"/>' +
        '<path class="fr-mark" stroke="#d6f7e4" stroke-width="1.3" d="M77 131.6 Q77 128.6 79 126.2"/>' +
        '</g>'
    },
    {
      id: 'homefeather', slot: 'hand', label: 'Homeward feather', icon: '106 72 66 66',
      lines: ['it knows the way home', 'light as a wish', 'tickle, tickle'],
      // a soft white feather with a mint tip, held by its quill
      svg: '<g class="hand-homefeather" transform="translate(133.4 123.6) rotate(14)"><g transform="scale(1.18)">' +
        '<path fill="#fdfaf2" d="M0 -38 C7.6 -32 9 -18 4.6 -8 L1.2 -4 H-1.2 L-4.6 -8 C-9 -18 -7.6 -32 0 -38 Z"/>' +
        '<path fill="#bfe6c8" d="M0 -38 C4.6 -34.4 7 -29 7.6 -23.4 Q0 -28.4 -7.6 -23.4 C-7 -29 -4.6 -34.4 0 -38 Z"/>' +
        '<path class="fr-mark" stroke="#d9cfbf" stroke-width="1" d="M0 -21 L5.4 -24 M0 -15 L5.6 -18 M0 -9.6 L3.6 -11.6 M0 -21 L-5.4 -24 M0 -15 L-5.6 -18 M0 -9.6 L-3.6 -11.6"/>' +
        '<path class="fr-part" fill="none" d="M0 -38 C7.6 -32 9 -18 4.6 -8 L1.2 -4 H-1.2 L-4.6 -8 C-9 -18 -7.6 -32 0 -38 Z"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.2" d="M7.4 -20.4 L4.4 -19.4 M-7.6 -14.4 L-4.6 -13.6"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3.4" d="M0 -4 V9"/><path class="fr-mark" stroke="#f3e3c2" stroke-width="1.6" d="M0 -33 V9"/>' +
        '</g></g>'
    },
    {
      id: 'emberflask', slot: 'hand', label: 'Ember flask', icon: '106 76 62 62',
      lines: ['warm all the way down', 'one sip, good as new', 'do not shake it'],
      // a round green glass bottle with a cork, half full of something that glows like embers
      svg: '<g class="hand-emberflask" transform="translate(133.4 123.6) rotate(10)"><g transform="scale(1.2)">' +
        '<path fill="#cdeed5" d="M-3.2 -27 V-21 C-9.6 -18 -11 -8 -8 -2.6 C-6 .8 6 .8 8 -2.6 C11 -8 9.6 -18 3.2 -21 V-27 Z"/>' +
        '<path fill="#ffa94d" d="M-9.4 -12.4 Q0 -15.4 9.4 -12.4 C9.6 -8.4 9.2 -5 8 -2.6 C6 .8 -6 .8 -8 -2.6 C-9.2 -5 -9.6 -8.4 -9.4 -12.4 Z"/>' +
        '<path fill="#ffdf85" d="M-4.6 -8.6 Q0 -11.6 4.6 -8.6 Q4 -3.2 0 -2.4 Q-4 -3.2 -4.6 -8.6 Z"/>' +
        '<path class="fr-part" fill="none" d="M-3.2 -27 V-21 C-9.6 -18 -11 -8 -8 -2.6 C-6 .8 6 .8 8 -2.6 C11 -8 9.6 -18 3.2 -21 V-27 Z"/>' +
        '<path class="fr-mark" stroke="#fff" stroke-width="1.4" d="M-6.6 -8.4 Q-7.4 -14 -4 -17.6"/>' +
        '<path class="fr-mark" stroke="#f2c14e" stroke-width="1.7" d="M-2.6 -22.4 H2.6"/>' +
        '<rect class="fr-part" fill="#b9825a" x="-3.7" y="-31.4" width="7.4" height="4.8" rx="1.5"/>' +
        '<path fill="#ffdf85" d="' + starPath(9.6, -25.6, 2.6, 1) + ' ' + starPath(-9, -22, 1.7, .7) + '"/>' +
        '</g></g>'
    },
    {
      id: 'travelboots', slot: 'feet', label: 'Traveller boots', icon: '40 126 80 24', mini: '47 131 22 18',
      lines: ['many roads walked', 'soft steps', 'onward!'],
      // soft brown leather boots with a folded cream cuff and a small gold buckle
      svg: '<g class="feet-travel">' + [58, 102].map(function (x) {
        return '<path class="fr-part" fill="#b9825a" d="M' + (x - 8.4) + ' 134 H' + (x + 8.4) + ' V140.6 C' + (x + 9.4) + ' 145.6 ' + (x + 5) + ' 146.8 ' + x + ' 146.8 C' + (x - 5) + ' 146.8 ' + (x - 9.4) + ' 145.6 ' + (x - 8.4) + ' 140.6 Z"/>' +
          '<path class="fr-part" fill="#ecd3ad" d="M' + (x - 9.6) + ' 132.2 H' + (x + 9.6) + ' L' + (x + 8.8) + ' 137.4 Q' + x + ' 139 ' + (x - 8.8) + ' 137.4 Z"/>' +
          '<path class="fr-mark" stroke="#8f6040" stroke-width="1.1" d="M' + (x - 6.6) + ' 143.4 Q' + x + ' 145.6 ' + (x + 6.6) + ' 143.4"/>' +
          '<path class="fr-mark" stroke="#dcae85" stroke-width="1.3" d="M' + (x - 6.2) + ' 140 v1.8"/>' +
          '<rect class="fr-thin" fill="#f2c14e" x="' + (x - 1.7) + '" y="139" width="3.4" height="3" rx=".8"/>';
      }).join('') + '</g>'
    },
    {
      id: 'losthelm', slot: 'hat', snug: true, label: 'Lost knight helm', icon: '24 0 116 70',
      lines: ['who was I again?', 'I forgot the way', 'clonk'],
      // a dark steel helm with a brass comb and brow band, its pointed visor lifted, and a teal horsehair tail falling down one side
      svg: '<g class="hat-losthelm">' +
        '<path class="fr-part" fill="#4fb3a6" d="M78 31 C80 14 100 6 116 16 C130 25 138 42 136 58 C131 50 127 46 122 44 C124 36 114 24 102 24 C94 24 88 28 86 31 Z"/>' +
        '<path class="fr-mark" stroke="#8ad6cb" stroke-width="1.5" d="M87 25 C95 16 108 14 116 21 M121 27 C127 33 131 42 132 50"/>' +
        '<path class="fr-part" fill="#7d8799" d="M30 62 C30 40 52 29 80 29 C108 29 130 40 130 62 Z"/>' +
        '<path class="fr-mark" stroke="#b4bdcc" stroke-width="2.4" d="M42 47 C46 40 53 35.5 61 33.5"/>' +
        '<path class="fr-part" fill="#d9a441" d="M77.4 29.2 H82.6 V52 H77.4 Z"/>' +
        '<path class="fr-part" fill="#d9a441" d="M31 58 Q80 49 129 58 Q132.5 61.6 129.5 65.6 Q80 56.6 30.5 65.6 Q27.5 61.6 31 58 Z"/>' +
        '<path class="fr-part" fill="#99a3b5" d="M57 46 C61 37.6 99 37.6 103 46 L80 57.6 Z"/>' +
        '<path class="fr-mark" stroke="#5c6577" stroke-width="1.3" d="M64 42.4 V46.4 M68.6 41.8 V47.6 M73.2 41.6 V49.2 M86.8 41.6 V49.2 M91.4 41.8 V47.6 M96 42.4 V46.4"/>' +
        '<path class="fr-mark" stroke="#c9d1de" stroke-width="1.4" d="M80 40.6 V55"/>' +
        '<circle class="fr-thin" fill="#f6d98a" cx="57.6" cy="46.4" r="2"/><circle class="fr-thin" fill="#f6d98a" cx="102.4" cy="46.4" r="2"/>' +
        '<circle fill="#fff3c2" cx="40" cy="60.2" r="1.3"/><circle fill="#fff3c2" cx="120" cy="60.2" r="1.3"/>' +
        '</g>'
    },
    {
      id: 'lostplate', slot: 'body', label: 'Lost knight plate', layer: 'body', sleeves: true, icon: '8 100 144 46',
      lines: ['dented but dashing', 'heavy… so heavy', 'I rolled all the way here'],
      // a dark steel breastplate: banded plates with brass rivets, a brass collar line and ring crest, a teal cloth skirt under it
      svg: frock('lostplate', FR_ROUND, '#7d8799', frHem('#4fb3a6', 5, 1.03),
        '<path class="fr-mark" stroke="#5c6577" stroke-width="1.3" d="M8 107 Q80 141 152 107 M12 114.6 Q80 146.6 148 114.6"/>' +
        '<path class="fr-mark" stroke="#b4bdcc" stroke-width="1.6" d="M26 112 q1.6 4 6 7 M80 116 V119.4"/>' +
        '<path fill="#f6d98a" d="' + [[40, 119.4], [60, 124], [100, 124], [120, 119.4], [47, 126.4], [113, 126.4]].map(function (p) { return 'M' + (p[0] - 1.1) + ' ' + p[1] + ' a1.1 1.1 0 1 0 2.2 0 a1.1 1.1 0 1 0 -2.2 0 Z'; }).join(' ') + '"/>',
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="4.6" d="M17.4 108.4 Q80 120.4 142.6 108.4"/><path class="fr-mark" stroke="#d9a441" stroke-width="2.4" d="M17.4 108.4 Q80 120.4 142.6 108.4"/>' +
        '<circle fill="none" stroke="var(--pet-ink)" stroke-width="4.2" cx="80" cy="126.4" r="3.6"/><circle fill="none" stroke="#f2c14e" stroke-width="2" cx="80" cy="126.4" r="3.6"/>')
    },
    {
      id: 'furmantle', slot: 'neck', label: 'Fur mantle', icon: '8 100 144 40', mini: '40 106 80 30',
      lines: ['so regal, so itchy', 'warm by the bonfire', 'fluff of legends'],
      // thick cream fur over both shoulders, joined across the chest by a brass chain between two round clasps
      svg: '<g class="neck-fur">' + (function () {
        var e = '', f = '', s = '';
        for (var i = 0; i <= 12; i++) {
          if (i > 3 && i < 9) continue;
          var t = i / 12, x = (1 - t) * (1 - t) * 17 + 2 * t * (1 - t) * 80 + t * t * 143, y = (1 - t) * (1 - t) * 107 + 2 * t * (1 - t) * 132 + t * t * 107, r = i % 2 ? 6.6 : 5.6;
          e += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r + 1.3) + '"/>';
          f += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '"/>';
          if (i % 2) s += 'M' + (x - 2.4).toFixed(1) + ' ' + (y + 2.4).toFixed(1) + ' q2.4 2 4.8 0 ';
        }
        return '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="4.6" stroke-dasharray=".1 5.2" d="M57 118.6 Q80 124 103 118.6"/><path class="fr-mark" stroke="#f2c14e" stroke-width="2.6" stroke-dasharray=".1 5.2" d="M57 118.6 Q80 124 103 118.6"/>' +
          '<g fill="var(--pet-ink)">' + e + '</g><g fill="#f1e4cc">' + f + '</g><path class="fr-mark" stroke="#cdb893" stroke-width="1.2" d="' + s + '"/>' +
          '<circle class="fr-part" fill="#f2c14e" cx="53" cy="117.6" r="3"/><circle class="fr-part" fill="#f2c14e" cx="107" cy="117.6" r="3"/>';
      })() + '</g>'
    },
    {
      id: 'greatsword', slot: 'hand', label: 'Greatsword', icon: '100 64 78 78',
      lines: ['too big? never', 'one swing, then a nap', 'it was this size when I found it'],
      // a broad dark steel blade with a groove down the middle and a nick or two, a brass guard with turned-up ends, a teal grip
      svg: '<g class="hand-greatsword hand-tall" transform="translate(133.4 123.6) rotate(18)">' +
        '<path class="fr-part" fill="#99a3b5" d="M-5.6 -10 V-44 L0 -53 L5.6 -44 V-10 Z"/>' +
        '<path class="fr-mark" stroke="#5c6577" stroke-width="1.7" d="M0 -13 V-42"/>' +
        '<path class="fr-mark" stroke="#e3e8f0" stroke-width="1.4" d="M-3.2 -14 V-32"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.2" d="M5.6 -31 l-2 1.2 M-5.6 -22 l2 1.2"/>' +
        '<rect class="fr-part" fill="#4fb3a6" x="-2.9" y="-7" width="5.8" height="15" rx="2"/>' +
        '<path class="fr-mark" stroke="#2f8f83" stroke-width="1.1" d="M-2.4 -1.6 L2.4 .2 M-2.4 2.4 L2.4 4.2"/>' +
        '<path class="fr-part" fill="#d9a441" d="M-12.4 -14 Q-12.6 -7.6 -8.6 -6.6 H8.6 Q12.6 -7.6 12.4 -14 Q8.6 -11.4 0 -11.4 Q-8.6 -11.4 -12.4 -14 Z"/>' +
        '<circle class="fr-part" fill="#d9a441" cx="0" cy="10.6" r="3.4"/>' +
        '</g>'
    },
    {
      id: 'lostgreaves', slot: 'feet', label: 'Plated greaves', icon: '40 126 80 24', mini: '47 131 22 18',
      lines: ['clank, clank', 'one step at a time', 'mind the treasure chest'],
      svg: '<g class="feet-greaves">' + [58, 102].map(function (x) {
        return '<path class="fr-part" fill="#7d8799" d="M' + (x - 8.6) + ' 133.6 H' + (x + 8.6) + ' V140.6 C' + (x + 9.4) + ' 145.6 ' + (x + 5) + ' 146.8 ' + x + ' 146.8 C' + (x - 5) + ' 146.8 ' + (x - 9.4) + ' 145.6 ' + (x - 8.6) + ' 140.6 Z"/>' +
          '<path class="fr-part" fill="#d9a441" d="M' + (x - 9.4) + ' 132.4 H' + (x + 9.4) + ' V136 H' + (x - 9.4) + ' Z"/>' +
          '<path class="fr-mark" stroke="#5c6577" stroke-width="1.1" d="M' + (x - 7.6) + ' 139.6 Q' + x + ' 142.4 ' + (x + 7.6) + ' 139.6 M' + (x - 6.6) + ' 143 Q' + x + ' 145.4 ' + (x + 6.6) + ' 143"/>' +
          '<path class="fr-mark" stroke="#b4bdcc" stroke-width="1.3" d="M' + (x - 6.4) + ' 138 v2.4"/>' +
          '<circle fill="#fff3c2" cx="' + x + '" cy="134.2" r="1"/>';
      }).join('') + '</g>'
    },
    // ---- build 840: the Dutch Classics duo pack (the Volendam costume, and all in orange) ----
    {
      id: 'volendamcap', slot: 'hat', snug: true, label: 'Volendam lace cap', icon: '18 -2 124 74', mini: '20 -2 120 72',
      lines: ['starched to the tip', 'mind the wings', 'cheese, please!'],
      // the pointed white lace cap of Volendam (the hul): a tall peak, two wings that curl out by his cheeks, a spray of lace flowers and a scalloped lace edge along his forehead
      svg: '<g class="hat-volendam">' + (function () {
        var edge = '', fill = '', holes = '';
        for (var i = 1; i < 14; i++) {   // the lace edge: scallops along the curve over his forehead
          var t = i / 14, u = 1 - t, x = (43.8 * u * u * u + 156 * u * u * t + 324 * u * t * t + 116.2 * t * t * t).toFixed(1), y = 64 * u * u * u + 124.5 * u * u * t + 124.5 * u * t * t + 64 * t * t * t;
          edge += '<circle cx="' + x + '" cy="' + (y + 1).toFixed(1) + '" r="4.3"/>'; fill += '<circle cx="' + x + '" cy="' + (y + 1).toFixed(1) + '" r="3.1"/>';
          holes += 'M' + x + ' ' + (y + 1.2).toFixed(1) + ' h.1 ';
        }
        return '<g fill="var(--pet-ink)">' + edge + '</g>' +
          '<path fill="#fffdf6" d="M80 3 C83.4 19 98 24 108 36.4 C115.4 45.6 121.6 52 134.6 43 C137 56.6 129.6 67 116.2 64 C108 41.5 52 41.5 43.8 64 C30.4 67 23 56.6 25.4 43 C38.4 52 44.6 45.6 52 36.4 C62 24 76.6 19 80 3 Z"/>' +
          '<g fill="#fffdf6">' + fill + '</g>' +
          '<path fill="#dfe9f7" d="M133.6 45.4 C134.4 56.4 127.6 64.6 117 62.6 C115 58.6 112.4 55.6 109.4 53.2 C118 57.6 128.6 55.6 133.6 45.4 Z M26.4 45.4 C25.6 56.4 32.4 64.6 43 62.6 C45 58.6 47.6 55.6 50.6 53.2 C42 57.6 31.4 55.6 26.4 45.4 Z"/>' +
          '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.5" d="M116.2 64 C129.6 67 137 56.6 134.6 43 C121.6 52 115.4 45.6 108 36.4 C98 24 83.4 19 80 3 C76.6 19 62 24 52 36.4 C44.6 45.6 38.4 52 25.4 43 C23 56.6 30.4 67 43.8 64"/>' +
          '<path class="fr-mark" stroke="#b4c9e8" stroke-width="1.5" d="' + holes + '"/>' +
          '<path class="fr-mark" stroke="#b4c9e8" stroke-width="1.1" d="M51.6 51.2 C62 43 98 43 108.4 51.2 M80 11 V16.6"/>' +
          frBoth('<path class="fr-mark" stroke="#b4c9e8" stroke-width="1.2" d="M75 33.4 C71 31.4 67 33.6 63.4 39 M71.6 32.2 C71.6 29.4 73.4 27.4 75.6 26.4"/>' +
            '<path fill="#c6d7ef" d="M67.8 34.2 c-1.2 -2.6 -.6 -4.6 1.2 -5.8 c1.4 2 1 4.2 -1.2 5.8 Z M66.8 36.4 c.8 2.4 2.6 3.2 4.8 2.6 c-.6 -2.2 -2.4 -3.2 -4.8 -2.6 Z"/>' + frFlower(61.4, 40.4, '#9db8e0', '#fffdf6')) +
          '<path fill="#c6d7ef" d="M80 27.4 c-2 -2.4 -2 -4.6 0 -6.8 c2 2.2 2 4.4 0 6.8 Z"/><g transform="translate(80 33.4) scale(1.5)">' + frFlower(0, 0, '#9db8e0', '#fffdf6') + '</g>';
      })() + '</g>'
    },
    {
      id: 'coralbeads', slot: 'neck', label: 'Coral beads', icon: '30 100 100 34', mini: '58 102 44 26',
      lines: ['from grandma', 'gold clasp and all', 'red goes with everything'],
      // two strings of red coral, biggest in the middle, hanging from his shoulders with a round gold clasp in front
      svg: '<g class="neck-coral">' + (function () {
        var edge = '', fill = '', shine = '';
        [[132.4, 23], [119, 21]].forEach(function (row) {   // the lower string first: how far down it is pulled, and how many beads
          for (var i = 0; i < row[1]; i++) {
            var t = i / (row[1] - 1), u = 1 - t, x = 40 * u * u + 160 * u * t + 120 * t * t, y = 110.2 * u * u + 2 * row[0] * u * t + 110.2 * t * t, r = 1.4 + Math.sin(t * Math.PI) * .8;
            edge += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r + .9).toFixed(1) + '"/>';
            fill += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '"/>';
            shine += 'M' + (x - r * .3).toFixed(1) + ' ' + (y - r * .35).toFixed(1) + ' h.1 ';
          }
        });
        return '<g fill="var(--pet-ink)">' + edge + '</g><g fill="#e2534a">' + fill + '</g><path class="fr-mark" stroke="#ffb3a6" stroke-width="1" d="' + shine + '"/>';
      })() +
        '<circle class="fr-thin" fill="#f2c14e" cx="80" cy="117.6" r="4.4"/><path class="fr-mark" stroke="#b9832a" stroke-width="1.1" stroke-dasharray=".1 2.02" d="M83 117.6 a3 3 0 1 1 -6 0 a3 3 0 1 1 6 0"/><circle fill="#fff3c2" cx="80" cy="117.6" r="1.3"/>' +
        '</g>'
    },
    {
      id: 'volendamdress', slot: 'body', label: 'Volendam dress', layer: 'body', sleeves: true, icon: '8 100 144 46', mini: '46 100 68 44',
      lines: ['seventeen stripes!', 'say cheese', 'market day best'],
      // the festive costume: a dark bodice with cream piping, a skirt in many colours whose stripes fan out, and a dark pleated apron with a flowered band along its top
      svg: frock('volendamdress', FR_ROUND, '#fff3d6', frHem('#e2534a', 4.6, 1.03),
        (function () {
          var c = ['#e2534a', '#fff3d6', '#4f7fc9', '#ffd36b', '#5fae7b', '#fff3d6', '#f28aa8', '#4f7fc9', '#fff3d6'], out = '';
          function at(x) { return (80 + (x - 80) * .74).toFixed(1); }   // (narrower at the waist)
          for (var i = 0; i < 40; i++) out += '<path fill="' + c[i % c.length] + '" d="M' + at(-20 + i * 5) + ' 106 H' + at(-14.6 + i * 5) + ' L' + (-14.6 + i * 5).toFixed(1) + ' 142 H' + (-20 + i * 5) + ' Z"/>';
          return out;
        })() +
        '<path fill="#3d4468" stroke="var(--pet-ink)" stroke-width="1.4" d="M6 98 H154 V106 Q80 141 6 106 Z"/>' +
        '<path class="fr-mark" stroke="#fff3d6" stroke-width="1.2" d="M6 103.6 Q80 138.6 154 103.6"/>' +
        '<path fill="#3d4468" stroke="var(--pet-ink)" stroke-width="1.3" d="M57 122 H103 L108.6 142 H51.4 Z"/>' +
        '<path class="fr-mark" stroke="#5b649a" stroke-width="1.3" d="M62 131.4 L59.6 140 M71 132.6 L70 140 M80 133 V140 M89 132.6 L90 140 M98 131.4 L100.4 140"/>' +
        '<path fill="#fff3d6" stroke="var(--pet-ink)" stroke-width="1.1" d="M56.4 121 Q80 125.4 103.6 121 L105.2 128.4 Q80 133.4 54.8 128.4 Z"/>' +
        '<path class="fr-mark" stroke="#5fae7b" stroke-width="1.1" d="M58.6 126.4 Q80 130.6 101.4 126.4"/>' +
        [[61.4, 125.4, '#e2534a'], [70.7, 127, '#4f7fc9'], [80, 127.6, '#e2534a'], [89.3, 127, '#4f7fc9'], [98.6, 125.4, '#e2534a']].map(function (f) { return frFlower(f[0], f[1], f[2]); }).join(''),
        '')
    },
    {
      id: 'tulips', slot: 'hand', label: 'Bunch of tulips', icon: '104 66 74 74',
      lines: ['fresh from the field', 'for you ♡', 'ten for a fiver'],
      // three plump tulips, yellow, pink and red, with long leaves, wrapped in kraft paper with a ribbon
      svg: '<g class="hand-tulips" transform="translate(133.4 123.6) rotate(14)"><g transform="scale(.94)">' +
        '<path class="fr-part" fill="#7fc48a" d="M-4 -8 C-15 -14 -18 -24 -16 -33 C-8 -29 -3 -20 -1 -9 Z M4 -8 C15 -14 18 -24 16 -33 C8 -29 3 -20 1 -9 Z"/>' +
        '<path class="fr-mark" stroke="#4fa566" stroke-width="1.1" d="M-13.6 -28 Q-10 -18 -4 -12 M13.6 -28 Q10 -18 4 -12"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="4.2" d="M0 -8 L-8 -30 M0 -8 L8 -30 M0 -8 V-36"/><path class="fr-mark" stroke="#7fc48a" stroke-width="2.2" d="M0 -8 L-8 -30 M0 -8 L8 -30 M0 -8 V-36"/>' +
        [[-9.6, -34, -18, '#ffd34d', '#e9ae1f'], [9.6, -34, 18, '#f28aa8', '#d9618a'], [0, -41, 0, '#e8545f', '#bf3644']].map(function (f) {
          return '<g transform="translate(' + f[0] + ' ' + f[1] + ') rotate(' + f[2] + ')"><path class="fr-part" fill="' + f[3] + '" d="M-6 -6.6 L-2.8 -3.4 L0 -8 L2.8 -3.4 L6 -6.6 C7.8 .6 5.6 6.6 0 6.6 C-5.6 6.6 -7.8 .6 -6 -6.6 Z"/>' +
            '<path class="fr-mark" stroke="' + f[4] + '" stroke-width="1.2" d="M-2.6 -2.6 Q-3.6 2 -1.6 4.6 M2.6 -2.6 Q3.6 2 1.6 4.6"/><path class="fr-mark" stroke="#fff" stroke-width="1.3" opacity=".75" d="M-5 -3 Q-5.4 0 -4.4 2.4"/></g>';
        }).join('') +
        '<path class="fr-part" fill="#e8c79a" d="M-11.6 -17 L-5.6 -14.6 L0 -17.6 L5.6 -14.6 L11.6 -17 L4.6 7 H-4.6 Z"/>' +
        '<path class="fr-mark" stroke="#c79a6b" stroke-width="1.1" d="M-5.4 -13 L-1.6 5 M5.4 -13 L1.6 5"/>' +
        '<path class="fr-part" fill="#4f7fc9" d="M-7.6 -5.4 Q0 -3 7.6 -5.4 L6.6 -2 Q0 .2 -6.6 -2 Z"/><g transform="translate(0 -2.6) scale(.95)">' + frBow(0, 0, '#6f9be0') + '</g>' +
        '</g></g>'
    },
    {
      id: 'delftclogs', slot: 'feet', label: 'Delft blue clogs', icon: '40 124 80 26', mini: '45 128 26 22',
      lines: ['hand-painted, honest', 'clip clop, very posh', 'do not chip them'],
      svg: '<g class="feet-delft">' + [58, 102].map(function (x) {
        // a white clog, wide and low: a narrow opening at the back, a blue rim, a painted Delft blue flower with two leaves on the toe and a flat carved sole
        return '<path class="fr-part" fill="#4a5a8c" d="M' + (x - 6.6) + ' 135 C' + (x - 5) + ' 132.2 ' + (x + 5) + ' 132.2 ' + (x + 6.6) + ' 135 L' + x + ' 138 Z"/>' +
          '<path class="fr-part" fill="#fffdf6" d="M' + (x - 6.8) + ' 134.6 Q' + x + ' 137.2 ' + (x + 6.8) + ' 134.6 C' + (x + 9.6) + ' 136 ' + (x + 12.2) + ' 140.4 ' + (x + 11.2) + ' 143.6 H' + (x - 11.2) + ' C' + (x - 12.2) + ' 140.4 ' + (x - 9.6) + ' 136 ' + (x - 6.8) + ' 134.6 Z"/>' +
          '<path class="fr-part" fill="#dfe9f7" d="M' + (x - 11.2) + ' 143.4 Q' + x + ' 145.4 ' + (x + 11.2) + ' 143.4 L' + (x + 9.8) + ' 146.2 Q' + x + ' 147.8 ' + (x - 9.8) + ' 146.2 Z"/>' +
          '<path class="fr-mark" stroke="#3f6fbf" stroke-width="1.1" d="M' + (x - 6.8) + ' 136.4 Q' + x + ' 139 ' + (x + 6.8) + ' 136.4"/>' +
          '<path fill="#3f6fbf" d="M' + (x - 2.8) + ' 141.4 q-3.4 -2.6 -5.4 -.2 q2.2 2.4 5.4 .2 Z M' + (x + 2.8) + ' 141.4 q3.4 -2.6 5.4 -.2 q-2.2 2.4 -5.4 .2 Z"/>' +
          [0, 1, 2, 3, 4].map(function (i) { var a = -Math.PI / 2 + i * Math.PI * 2 / 5; return '<circle fill="#5b8bd8" cx="' + (x + Math.cos(a) * 1.7).toFixed(1) + '" cy="' + (141.2 + Math.sin(a) * 1.7).toFixed(1) + '" r="1.4"/>'; }).join('') +
          '<circle fill="#fffdf6" cx="' + x + '" cy="141.2" r=".9"/>';
      }).join('') + '</g>'
    },
    {
      id: 'lionhat', slot: 'hat', snug: true, tuck: true, label: 'Orange lion hat', icon: '8 -6 144 92', mini: '12 -4 136 84',
      lines: ['rawr!', 'hup, Fumu, hup!', 'king of the couch'],
      // a plush supporter's hat: a two-tone orange mane round the top of his head, a soft cap and two round ears
      svg: '<g class="hat-lion">' + (function () {
        // a fluffy arch from cheek to cheek: round tufts along an ellipse, outlined underneath and filled on top so they read as one mane, each with a curl
        function arch(n, rx, ry, r, fill, curl, ends) {
          var edge = '', out = '', lock = '';
          for (var i = ends ? 0 : 1; i < (ends ? n : n - 1); i++) {
            var a = Math.PI * (1 - i / (n - 1)), x = 80 + Math.cos(a) * rx, y = 62 - Math.sin(a) * ry, turn = 90 - a * 180 / Math.PI;
            edge += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r + 1.3) + '"/>';
            out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '"/>';
            lock += '<path d="M-3.4 .6 C-3.6 -4.6 3 -5.4 3.2 -1" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + turn.toFixed(0) + ')"/>';
          }
          return '<g fill="var(--pet-ink)">' + edge + '</g><g fill="' + fill + '">' + out + '</g><g class="fr-mark" stroke="' + curl + '" stroke-width="1.4">' + lock + '</g>';
        }
        return arch(12, 49, 46, 8.2, '#e8741c', '#c95c0e', true) + arch(11, 42.6, 38, 7, '#ff9433', '#e8741c');
      })() +
        '<path fill="#ff9433" d="M38 60 C42 26 118 26 122 60 L117 58 C107 38.6 53 38.6 43 58 Z"/>' +
        '<path class="fr-part" fill="#ffbe70" d="M44 57 C48 33 61 24 80 24 C99 24 112 33 116 57 C106 39.4 54 39.4 44 57 Z"/>' +
        '<g fill="var(--pet-ink)"><circle cx="38.6" cy="61" r="8.1"/><circle cx="121.4" cy="61" r="8.1"/></g><g fill="#ff9433"><circle cx="38.6" cy="61" r="6.8"/><circle cx="121.4" cy="61" r="6.8"/></g>' +
        frBoth('<path class="fr-mark" stroke="#e8741c" stroke-width="1.4" d="M35.4 62 C34.8 56.8 42 56 42 60.6"/>' +
          '<circle class="fr-part" fill="#ffbe70" cx="56" cy="24.6" r="7.4"/><circle fill="#ffe3c0" cx="56.6" cy="25.4" r="4"/>' +
          '<ellipse fill="#ff9d7a" opacity=".7" cx="63.8" cy="37" rx="2.9" ry="1.7"/>' +
          '<circle fill="var(--pet-ink)" cx="70" cy="32.8" r="2"/><circle fill="#fff" cx="69.4" cy="32" r=".75"/>') +
        '<ellipse fill="#fff0da" cx="80" cy="37" rx="6.4" ry="4.2"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.2" d="M80 36 V37.6 M76.8 37.8 Q78.6 39.8 80 37.8 Q81.4 39.8 83.2 37.8"/>' +
        '<path fill="#8a4a2c" d="M77.4 33.6 Q80 32.6 82.6 33.6 Q82 36.2 80 36.6 Q78 36.2 77.4 33.6 Z"/>' +
        '</g>'
    },
    {
      id: 'flagcheeks', slot: 'face', label: 'Flag cheeks', icon: '32 92 96 20', mini: '104 91 24 22',
      lines: ['match day face', 'red, white and blue', 'do not smudge it'],
      // three strokes of face paint on each cheek: red, white and blue
      svg: '<g class="face-flag">' + frBoth('<g transform="rotate(-9 45 101)">' +
        '<path class="fr-mark" stroke="#e8545f" stroke-width="3.3" d="M39.6 97.6 Q43 96.2 46 97.2 T51 96.8"/><path class="fr-mark" stroke="#fffdf6" stroke-width="3.3" d="M39 101 Q42.6 99.6 45.8 100.6 T51.4 100.2"/><path class="fr-mark" stroke="#4f7fc9" stroke-width="3.3" d="M39.6 104.4 Q43 103 46 104 T51 103.6"/>' +
        '</g>') + '</g>'
    },
    {
      id: 'orangesuit', slot: 'body', label: 'Orange party suit', layer: 'body', sleeves: true, icon: '8 100 144 46', mini: '46 100 68 44',
      lines: ['subtle, right?', 'dressed for the flea market', 'orange is my colour'],
      // a loud orange suit: pale pinstripes, wide lapels, a white shirt, a red, white and blue bow tie and a pocket square
      svg: frock('orangesuit', FR_ROUND, '#ff9433', frHem('#e8741c', 4, 1.02),
        frStripes(12, 150, 6, 1.3, '#ffc68a', .9) +
        '<path fill="#fffaf2" d="M58 104 H102 L80 137 Z"/><path class="fr-mark" stroke="#d9cfbf" stroke-width="1" d="M80 122 V136"/><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="2" d="M80 125 h.1 M80 130 h.1"/>',
        frBoth('<path class="fr-part" fill="#ffab57" d="M57.4 110 L80 135.6 L71.6 120.6 L76.6 118.4 L66.4 111.2 Z"/><path class="fr-mark" stroke="#ffd2a1" stroke-width="1.2" d="M62.6 113.4 L70.4 122.4"/>') +
        // the breast pocket with a folded white handkerchief
        '<path class="fr-thin" fill="#fffdf6" d="M103.4 121.8 L104.6 116.4 L107.4 118.8 L109.6 115.2 L112 119.8 Z"/><path class="fr-thin" fill="#ffab57" d="M102 121.4 L113.2 119.2 L113.6 122 L102.6 124.2 Z"/>' +
        '<circle class="fr-thin" fill="#ffd36b" cx="87.4" cy="131.6" r="1.4"/>' +
        '<g transform="translate(80 116.8) scale(1.6)"><path fill="#fffdf6" d="M0 0 L-8.4 -4 V4 Z M0 0 L8.4 -4 V4 Z"/><path fill="#e8545f" d="M-8.4 -4 L-5.4 -2.57 V2.57 L-8.4 4 Z M8.4 -4 L5.4 -2.57 V2.57 L8.4 4 Z"/><path fill="#4f7fc9" d="M0 0 L-3.4 -1.6 V1.6 Z M0 0 L3.4 -1.6 V1.6 Z"/><path class="fr-thin" fill="none" d="M0 0 L-8.4 -4 V4 Z M0 0 L8.4 -4 V4 Z"/><rect class="fr-thin" fill="#4f7fc9" x="-1.7" y="-2" width="3.4" height="4" rx="1.2"/></g>')
    },
    {
      id: 'tompouce', slot: 'hand', label: 'Orange tompouce', icon: '106 74 66 66',
      lines: ['how do you even eat it?', 'cream everywhere', 'once a year!'],
      // the King's Day pastry: two crisp layers with a thick slab of custard between them, orange icing, a dab of cream and a paper flag
      svg: '<g class="hand-tompouce" transform="translate(133.4 123.6) rotate(8)"><g transform="scale(.9)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="3" d="M4 -26 V-46.6"/><path class="fr-mark" stroke="#e8c48f" stroke-width="1.2" d="M4 -26 V-46.4"/>' +
        '<path fill="#e8545f" d="M4.8 -46 q3.4 -1.6 6.6 0 t6.6 0 v3.4 H4.8 Z"/><path fill="#fffdf6" d="M4.8 -42.8 H18 v3.2 H4.8 Z"/><path fill="#4f7fc9" d="M4.8 -39.8 H18 v3.2 q-3.4 1.6 -6.6 0 t-6.6 0 Z"/>' +
        '<path class="fr-thin" fill="none" d="M4.8 -46 q3.4 -1.6 6.6 0 t6.6 0 v9.4 q-3.4 1.6 -6.6 0 t-6.6 0 Z"/>' +
        // the bottom layer of puff pastry, the custard, the top layer, the icing with its drips and a swirl of cream
        '<path class="fr-part" fill="#e0a45e" d="M-16 -4 H16 Q17.4 -2.6 16.2 -1 Q17.2 .8 16 2.4 Q15.6 4.6 13.6 4.6 H-13.6 Q-15.6 4.6 -16 2.4 Q-17.2 .8 -16.2 -1 Q-17.4 -2.6 -16 -4 Z"/>' +
        '<path class="fr-mark" stroke="#b9793a" stroke-width="1" d="M-13 -.8 H-3 M1 -.8 H13 M-12 2 H-7 M-3 2 H8"/>' +
        '<path class="fr-part" fill="#ffe9a6" d="M-15 -15.6 H15 Q17.4 -9.4 15 -3.6 H-15 Q-17.4 -9.4 -15 -15.6 Z"/>' +
        '<path class="fr-mark" stroke="#f3cf73" stroke-width="1.5" d="M-12 -5.8 H12"/><path class="fr-mark" stroke="#fffbe6" stroke-width="1.8" d="M-12 -12 V-9"/>' +
        '<path class="fr-part" fill="#e0a45e" d="M-16 -20.4 H16 Q17.2 -18 16 -15.2 H-16 Q-17.2 -18 -16 -20.4 Z"/>' +
        '<path class="fr-part" fill="#ff9433" d="M-16.4 -20 V-23.6 Q-16.4 -26.6 -13.4 -26.6 H13.4 Q16.4 -26.6 16.4 -23.6 V-20 q-2 2.6 -4 0 q-3 3.4 -6 0 q-2.6 2 -5 0 q-3 3 -6 0 q-2.6 2.4 -5.4 0 q-3 2.6 -6.4 0 Z"/>' +
        '<path class="fr-mark" stroke="#ffd2a1" stroke-width="1.6" d="M-12.6 -23.8 H-9.4 M-6.4 -23.8 h.1"/>' +
        '<path class="fr-thin" fill="#fffdf6" d="M-3 -26 C-6 -28.6 -3.4 -31.2 -1.4 -30.6 C-1.6 -33 2.4 -34 2.2 -31 C5.4 -31 6.2 -28 3.6 -26 Z"/>' +
        '</g></g>'
    },
    {
      id: 'orangetrainers', slot: 'feet', label: 'Orange trainers', icon: '40 126 80 24', mini: '45 128 26 22',
      lines: ['warm-up done', 'left foot, goal foot', 'squeaky new'],
      svg: '<g class="feet-oranje">' + [58, 102].map(function (x) {
        // a white sock with a red and a blue ring in a rounded orange trainer: a white toe cap, laces and a thick white sole with an orange line
        return '<path class="fr-thin" fill="#fffdf6" d="M' + (x - 6.4) + ' 130.4 H' + (x + 6.4) + ' V138 H' + (x - 6.4) + ' Z"/>' +
          '<path class="fr-mark" stroke-width="1.4" stroke="#e8545f" d="M' + (x - 5.2) + ' 132.4 H' + (x + 5.2) + '"/><path class="fr-mark" stroke-width="1.4" stroke="#4f7fc9" d="M' + (x - 5.2) + ' 134.8 H' + (x + 5.2) + '"/>' +
          '<path class="fr-part" fill="#ff9433" d="M' + (x - 7.4) + ' 136 Q' + x + ' 138.4 ' + (x + 7.4) + ' 136 C' + (x + 9.6) + ' 137.8 ' + (x + 10) + ' 141 ' + (x + 9.8) + ' 143.6 H' + (x - 9.8) + ' C' + (x - 10) + ' 141 ' + (x - 9.6) + ' 137.8 ' + (x - 7.4) + ' 136 Z"/>' +
          '<path class="fr-thin" fill="#fffdf6" d="M' + (x - 6.2) + ' 143.6 C' + (x - 6) + ' 139.8 ' + (x + 6) + ' 139.8 ' + (x + 6.2) + ' 143.6 Z"/>' +
          '<path class="fr-mark" stroke="#fffdf6" stroke-width="1.2" d="M' + (x - 2.8) + ' 138.8 h5.6"/>' +
          '<path class="fr-part" fill="#fffdf6" d="M' + (x - 9.6) + ' 142.8 H' + (x + 9.6) + ' Q' + (x + 11) + ' 145 ' + (x + 9) + ' 146.4 Q' + x + ' 148 ' + (x - 9) + ' 146.4 Q' + (x - 11) + ' 145 ' + (x - 9.6) + ' 142.8 Z"/>' +
          '<path class="fr-mark" stroke="#ff9433" stroke-width="1" d="M' + (x - 8) + ' 144.9 Q' + x + ' 145.9 ' + (x + 8) + ' 144.9"/>';
      }).join('') + '</g>'
    },
    // ---- build 840: the Sushi Bar duo pack (a salmon nigiri, a bowl of ramen) ----
    {
      id: 'salmonhat', slot: 'hat', snug: true, tuck: true, label: 'Salmon slice', icon: '14 8 132 62', mini: '18 10 124 58',
      lines: ['fresh today!', 'I am the snack', 'do not eat me'],
      // a thick slice of salmon laid over his head like a blanket, drooping at both ends, with its white stripes, held on by a band of seaweed
      svg: '<g class="hat-salmon">' + (function () {
        function top(t) { var u = 1 - t; return [22 * u * u * u + 132 * u * u * t + 348 * u * t * t + 138 * t * t * t, 52 * u * u * u + 36 * u * u * t + 36 * u * t * t + 52 * t * t * t]; }
        function low(t) { var u = 1 - t; return [30 * u * u * u + 162 * u * u * t + 318 * u * t * t + 130 * t * t * t, 65 * u * u * u + 102 * u * u * t + 102 * u * t * t + 65 * t * t * t]; }
        var stripes = '', f = function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); };
        [.05, .15, .26, .37, .53, .64, .75, .86].forEach(function (t) {   // each stripe leans a little and bends in the middle
          var a = top(t + .06), b = low(t), m = [(a[0] + b[0]) / 2 + 3.4, (a[1] + b[1]) / 2 + 1.2]; a = [a[0] + (a[0] - m[0]) * .3, a[1] + (a[1] - m[1]) * .3]; b = [b[0] + (b[0] - m[0]) * .4, b[1] + (b[1] - m[1]) * .4];
          stripes += 'M' + f(a) + ' Q' + f(m) + ' ' + f(b) + ' ';
        });
        return '<clipPath id="salmonClip"><path d="M25 65 C17.4 62 19 55.6 24 48 C41 21 60 14.4 80 14.4 C100 14.4 119 21 136 48 C141 55.6 142.6 62 135 65 C128 68 124 62 118 57 C106 43 54 43 42 57 C36 62 32 68 25 65 Z"/></clipPath>' +
          '<path fill="#ff9a78" d="M25 65 C17.4 62 19 55.6 24 48 C41 21 60 14.4 80 14.4 C100 14.4 119 21 136 48 C141 55.6 142.6 62 135 65 C128 68 124 62 118 57 C106 43 54 43 42 57 C36 62 32 68 25 65 Z"/>' +
          '<g clip-path="url(#salmonClip)"><path class="fr-mark" stroke="#f47e5c" stroke-width="5" d="M24 68 C32 70 36 62 42 57 C54 43 106 43 118 57 C124 62 128 70 136 68"/>' +
          '<path class="fr-mark" stroke="#ffe6d8" stroke-width="3" d="' + stripes + '"/></g>' +
          '<path class="fr-mark" stroke="#fff" stroke-width="2.2" d="M58 19.8 Q61.6 18.4 65 17.8 M24.4 57.6 Q24.6 55 26.4 51.8"/>' +
          '<path class="fr-part" fill="none" d="M25 65 C17.4 62 19 55.6 24 48 C41 21 60 14.4 80 14.4 C100 14.4 119 21 136 48 C141 55.6 142.6 62 135 65 C128 68 124 62 118 57 C106 43 54 43 42 57 C36 62 32 68 25 65 Z"/>' +
          '<path class="fr-part" fill="#44604f" d="M71.6 15.4 Q80 14 88.4 15.4 V48 Q80 46.6 71.6 48 Z"/>' +
          '<path class="fr-mark" stroke="#6d8c78" stroke-width="1.2" d="M75 19.6 V25 M75 29.4 V32 M84.6 22 V24 M84.6 28.4 V36 M79.6 38 V43"/>';
      })() + '</g>'
    },
    {
      id: 'riceoutfit', slot: 'body', label: 'Rice ball outfit', layer: 'body', sleeves: true, icon: '6 100 148 48', mini: '46 100 68 46',
      lines: ['sticky, but cosy', 'one grain at a time', 'pat me into shape'],
      // puffy white rice: a lumpy hem, plump grains all over and the seaweed band that goes on from the salmon slice
      svg: (function () {
        var edge = '', fill = '', grains = '';
        [[16, 114.6], [21.6, 121.6], [30.6, 127.4], [40.6, 131.6], [51.4, 134.6], [62.6, 136.6], [74, 137.6], [86, 137.6], [97.4, 136.6], [108.6, 134.6], [119.4, 131.6], [129.4, 127.4], [138.4, 121.6], [144, 114.6]].forEach(function (p) {
          edge += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6.9"/>'; fill += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5"/>';
        });
        for (var row = 0; row < 4; row++) for (var i = 0; i < 12; i++) {   // grains in loose rows that follow the hem, each turned its own way
          var x = 16 + i * 11.4 + (row % 2) * 5.6, u = (x - 80) / 66, y = 117.6 + row * 6 - u * u * (9 + row * 2.6) + Math.sin(i * 12.9 + row * 7.3) * 1.2, a = (Math.sin(i * 7.7 + row * 4.1) * 70).toFixed(0);
          if (Math.abs(u) > .96 - row * .07) continue;   // (only on the cloth)
          grains += '<rect x="-3.3" y="-1.8" width="6.6" height="3.6" rx="1.8" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + a + ')"/>';
        }
        return '<g class="cl fr-riceoutfit"><g fill="var(--pet-ink)">' + edge + '</g><path fill="#fffdf6" d="' + FR_ROUND + '"/><g fill="#fffdf6">' + fill + '</g>' +
          '<g fill="#fffefb" stroke="#dccfb8" stroke-width=".9">' + grains + '</g>' +
          '<path class="fr-edge" d="M11 111.6 L15 106 Q80 118 145 106 L149 111.6"/>' +
          '<path class="fr-part" fill="#44604f" d="M69 111.8 Q80 112.8 91 111.8 V144.2 Q80 145.6 69 144.2 Z"/>' +
          '<path class="fr-mark" stroke="#6d8c78" stroke-width="1.2" d="M73 126 V133 M73 137 V139.4 M87 124 V126.6 M87 131 V138.6"/></g>';
      })()
    },
    {
      id: 'gingerbow', slot: 'neck', label: 'Pickled ginger bow', icon: '44 100 72 36', mini: '52 103 56 28',
      lines: ['a bit of a zing', 'cleanses the palate', 'pretty in pickle'],
      // a big bow folded out of thin pink slices of pickled ginger
      svg: '<g class="neck-ginger">' +
        frBoth('<path class="fr-part" fill="#ffc9d2" d="M78 116 C70 104 58 102 55 108 C51.6 112 53 118 56 119 C53 122.6 57 128.6 62 127 C69 126.4 75 121.6 78 118 Z"/>' +
          '<path fill="#ffb0bf" d="M77.6 116.6 C70 110.6 62 109.4 57.4 112.6 C56.4 116 58 119 60.4 119.6 C66 120.4 73 119.6 77.6 117.6 Z"/>' +
          '<path class="fr-mark" stroke="#f58ba2" stroke-width="1.1" d="M75 115 C70 111.4 65 110.4 60.4 111.6 M75 117.2 C70 117.6 65 117.4 61 116.2 M74.6 119.4 C70.6 122 66 123.6 61.6 123.4"/>' +
          '<path class="fr-mark" stroke="#fff0f2" stroke-width="1.5" d="M58 107.4 Q61.6 105.6 65.6 107.2"/>') +
        '<path class="fr-part" fill="#ffb0bf" d="M75.4 112.6 Q80 110.4 84.6 112.6 Q86.4 117 84.6 121.4 Q80 123.6 75.4 121.4 Q73.6 117 75.4 112.6 Z"/>' +
        '<path class="fr-mark" stroke="#f58ba2" stroke-width="1.1" d="M78.4 114 Q77.2 117 78.4 120 M81.8 114 Q83 117 81.8 120"/>' +
        '</g>'
    },
    {
      id: 'soyfish', slot: 'hand', label: 'Soy sauce fish', icon: '106 74 64 64',
      lines: ['one tiny squeeze', 'he swims in soy', 'blub, splash'],
      // the little fish-shaped soy sauce bottle: see-through plastic, dark soy inside, a red screw cap for a mouth
      svg: '<g class="hand-soyfish" transform="translate(133.4 123.6) rotate(16)"><g transform="scale(1.12)">' +
        '<path class="fr-part" fill="#f7f1e6" d="M0 -8 C-5 -4 -9 1 -10 5.4 C-5.6 5.6 -2.4 4 0 1.6 C2.4 4 5.6 5.6 10 5.4 C9 1 5 -4 0 -8 Z"/>' +
        '<path class="fr-part" fill="#f7f1e6" d="M8.6 -21 C13 -20.4 15 -16.4 14 -12.6 C10.6 -12.6 8.4 -14 7.4 -16.4 Z"/>' +
        '<path fill="#f7f1e6" d="M-3.4 -33 C-10.6 -29 -11.4 -17 -7.6 -11 C-5 -6.6 -2.6 -5 0 -4.6 C2.6 -5 5 -6.6 7.6 -11 C11.4 -17 10.6 -29 3.4 -33 Z"/>' +
        '<path fill="#6a3b29" d="M-9.7 -21.6 Q-5 -23.6 0 -21.8 T9.7 -21.8 C9.9 -17.6 9.2 -13.6 7.6 -11 C5 -6.6 2.6 -5 0 -4.6 C-2.6 -5 -5 -6.6 -7.6 -11 C-9.2 -13.6 -9.9 -17.6 -9.7 -21.6 Z"/>' +
        '<path class="fr-mark" stroke="#a0654a" stroke-width="1.2" d="M-5.4 -17 q2.7 2.6 5.4 0 q2.7 2.6 5.4 0 M-2.8 -12.4 q2.8 2.6 5.6 0"/>' +
        '<path class="fr-part" fill="none" d="M-3.4 -33 C-10.6 -29 -11.4 -17 -7.6 -11 C-5 -6.6 -2.6 -5 0 -4.6 C2.6 -5 5 -6.6 7.6 -11 C11.4 -17 10.6 -29 3.4 -33 Z"/>' +
        '<circle fill="var(--pet-ink)" cx="-3.4" cy="-26.6" r="1.6"/><circle fill="#fff" cx="-3.9" cy="-27.2" r=".55"/><circle fill="#ff9fb5" cx="-5.8" cy="-23.6" r="1.3"/>' +
        '<path class="fr-mark" stroke="#fff" stroke-width="1.7" d="M6.4 -26.6 Q7.8 -22.6 7.4 -18.4"/>' +
        '<rect class="fr-part" fill="#e8545f" x="-4.6" y="-39.4" width="9.2" height="7" rx="1.8"/><path class="fr-mark" stroke="#ff9aa2" stroke-width="1.1" d="M-1.8 -37.4 V-34.4 M1.6 -37.4 V-34.4"/>' +
        '</g></g>'
    },
    {
      id: 'geta', slot: 'feet', label: 'Wooden sandals', icon: '40 126 80 24', mini: '45 129 26 21',
      lines: ['clack, clack', 'a little bit taller', 'mind the gap'],
      svg: '<g class="feet-geta">' + [58, 102].map(function (x) {
        // a white split-toe sock on a wooden board with two teeth under it, and a red strap from between his toes
        return '<path class="fr-part" fill="#a8703f" d="M' + (x - 7.6) + ' 143 H' + (x - 2.8) + ' V147.6 H' + (x - 7.6) + ' Z M' + (x + 2.8) + ' 143 H' + (x + 7.6) + ' V147.6 H' + (x + 2.8) + ' Z"/>' +
          '<path class="fr-part" fill="#fffdf6" d="M' + (x - 7.8) + ' 142 C' + (x - 9.6) + ' 135 ' + (x - 5) + ' 131.6 ' + x + ' 131.6 C' + (x + 5) + ' 131.6 ' + (x + 9.6) + ' 135 ' + (x + 7.8) + ' 142 Z"/>' +
          '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="4" d="M' + (x - 7.4) + ' 136.6 Q' + (x - 2) + ' 135.6 ' + x + ' 139.4 Q' + (x + 2) + ' 135.6 ' + (x + 7.4) + ' 136.6"/><path class="fr-mark" stroke="#e8545f" stroke-width="2.3" d="M' + (x - 7.4) + ' 136.6 Q' + (x - 2) + ' 135.6 ' + x + ' 139.4 Q' + (x + 2) + ' 135.6 ' + (x + 7.4) + ' 136.6"/>' +
          '<path class="fr-part" fill="#d9a066" d="M' + (x - 10) + ' 140.6 H' + (x + 10) + ' Q' + (x + 11.4) + ' 142.2 ' + (x + 10) + ' 144 H' + (x - 10) + ' Q' + (x - 11.4) + ' 142.2 ' + (x - 10) + ' 140.6 Z"/>' +
          '<path class="fr-mark" stroke="#b87b45" stroke-width="1" d="M' + (x - 7) + ' 142.4 H' + (x - 1.6) + ' M' + (x + 2) + ' 142.4 H' + (x + 7.4) + '"/>';
      }).join('') + '</g>'
    },
    {
      id: 'ramenhat', slot: 'hat', snug: true, tuck: true, label: 'Noodle bowl hat', icon: '30 -2 100 64', mini: '33 0 94 60',
      lines: ['oops, soup', 'extra noodles, please', 'must not tilt…'],
      // a red bowl of ramen on his head: a heap of smooth noodles with half an egg, a fishcake, seaweed and spring onion, and a few noodles slipping over the rim that
      // sway (styles.css, noodle-lock). It stands the right way up: noodles hanging out from under a bowl read as a blonde wig
      svg: '<g class="hat-ramen">' +
        '<path class="fr-part" fill="#c23a45" d="M63 50 L65.4 55.6 Q80 58.4 94.6 55.6 L97 50 Z"/>' +
        // the far side of the rim, the soup, and the seaweed standing at the back
        '<ellipse class="fr-part" fill="#fff3df" cx="80" cy="26" rx="42" ry="9.6"/><ellipse class="fr-thin" fill="#e99a45" cx="80" cy="26.4" rx="38" ry="7.4"/>' +
        '<path class="fr-part" fill="#44604f" d="M92 22 L93.6 3.6 Q99.6 2.4 105 5 L105.6 24 Z"/><path class="fr-part" fill="#527260" d="M100.4 23 L104.6 7.4 Q110 7.6 114 11 L111 25 Z"/>' +
        // the heap of noodles
        '<path class="fr-part" fill="#ffecb3" d="M44.6 27 C44 18.6 54 11.4 66 11 C84 8.6 106 13 114.6 26.4 C110 32 96 33.6 80 33.6 C62 33.6 48 32.4 44.6 27 Z"/>' +
        '<path class="fr-mark" stroke="#dfa94c" stroke-width="1.3" d="M48.4 26.6 C49.6 20 57 16 66 15.4 M52.4 28.4 C54 22.6 60 19.6 68 19.2 M57.4 29.8 C59 25.4 64 23.4 70 23.2 M112 27.4 C108 20.6 100 17.4 92 16.8 M107.4 29.4 C104 23.8 98 21.2 90.6 20.8 M102 30.8 C99.4 26.8 95 25 90 24.8 M64.6 30.8 C70 24.6 86 23.6 94.6 30.6 M70 31.4 C74.6 27.8 84.4 27.4 89.4 31.2"/>' +
        // the bowl itself with its cream lip and a wave of square spirals
        '<path class="fr-part" fill="#e8545f" d="M38 26 C40 41 52 52 64 52 H96 C108 52 120 41 122 26 C118 32.6 101 35.6 80 35.6 C59 35.6 42 32.6 38 26 Z"/>' +
        '<path class="fr-part" fill="#fff3df" d="M38 26 C42 31.4 59 33.8 80 33.8 C101 33.8 118 31.4 122 26 Q123 29 121.4 31.6 C114 36.6 98 38.8 80 38.8 C62 38.8 46 36.6 38.6 31.6 Q37 29 38 26 Z"/>' +
        '<path class="fr-mark" stroke="#ff9a9e" stroke-width="2" d="M44.6 39 C47 43 50.6 46 54.6 47.6"/>' +
        '<g class="fr-mark" stroke="#fff3df" stroke-width="1.4">' + frBoth([[-19.4, 44.2, 9], [-7, 45.4, 3]].map(function (c) { return '<path d="M-3.4 2.8 V-2.8 H3.4 V1.9 H-.7 V-.4 H.8" transform="translate(' + (80 + c[0]) + ' ' + c[1] + ') rotate(' + c[2] + ')"/>'; }).join('')) + '</g>' +
        // the noodles that slipped over the rim
        '<g class="noodle-sway noodle-lock">' + noodles(['M48 32.6 C46.4 36 47.2 40 46.8 44 C46.6 47 45.6 48.6 46.4 51', 'M51 33 C49.4 37 50.4 42 50 47 C49.8 51 48.6 53.4 49.8 57', 'M54 33.6 C52.4 37 53.2 41 53 44.6 C53 47 52 48.6 52.8 50.6'], 2.7, ['M60 20.6 C53 22 49.4 26.6 48 32.6', 'M62.6 22.6 C56 23.8 52.4 27.6 51 33', 'M65 25 C59 26 55.4 29 54 33.6']) + '</g>' +
        '<g class="noodle-sway noodle-lock">' + noodles(['M109 33 C110.6 37 109.6 41 110 44.6 C110.2 47 111 48 110.4 50', 'M112 32.2 C113.6 36 112.8 41 113 45.6 C113.2 49 114.2 51 113.2 54'], 2.7, ['M99.4 24 C104.6 25.2 107.6 28.4 109 33', 'M101 21.6 C107.4 23 110.6 27 112 32.2']) + '</g>' +
        // half a jammy egg, a slice of fishcake and spring onion, over the noodles' ends
        '<g transform="translate(64.4 13.2) rotate(-14)"><path class="fr-part" fill="#fffdf6" d="M-11.4 1.6 C-11.6 -4.6 -7 -8.2 -1.4 -8 C4.6 -7.8 9.6 -3.4 12.6 2.6 C14 6.4 9.6 7.6 1 7.4 C-7 7.4 -11.2 6.4 -11.4 1.6 Z"/>' +
        '<path class="fr-thin" fill="#ffab2e" d="M-7.4 1.4 C-7.4 -2.6 -4.4 -4.4 -1 -4.2 C2.8 -4 5.2 -1.2 5 1.8 C4.6 5 -7 5 -7.4 1.4 Z"/><path class="fr-mark" stroke="#ffe2a0" stroke-width="1.4" d="M-4.8 .2 Q-4.4 -1.6 -2.4 -1.9"/></g>' +
        (function () {
          var edge = '', d = 'M0 0';
          for (var i = 0; i < 9; i++) { var a = i * Math.PI * 2 / 9; edge += '<circle cx="' + (Math.cos(a) * 5).toFixed(1) + '" cy="' + (Math.sin(a) * 5).toFixed(1) + '" r="2.2"/>'; }
          for (i = 1; i <= 36; i++) { var b = i * .27, r = i * .115; d += ' L' + (Math.cos(b) * r).toFixed(1) + ' ' + (Math.sin(b) * r).toFixed(1); }
          return '<g transform="translate(86 15)"><g fill="var(--pet-ink)" stroke="var(--pet-ink)" stroke-width="2.4">' + edge + '</g><g fill="#fffdf6">' + edge + '<circle r="5"/></g><path class="fr-mark" stroke="#ff7fa3" stroke-width="1.7" d="' + d + '"/></g>';
        })() +
        [[76, 25.4], [99.4, 23.4], [63.6, 25]].map(function (c) { return '<circle class="fr-thin" fill="#8ccf78" cx="' + c[0] + '" cy="' + c[1] + '" r="2.9"/><circle class="fr-mark" stroke="#4f9a55" stroke-width=".7" fill="#ecf9da" cx="' + c[0] + '" cy="' + c[1] + '" r="1.2"/>'; }).join('') +
        '</g>'
    },
    {
      id: 'happicoat', slot: 'body', label: 'Cook\'s jacket', layer: 'body', sleeves: true, icon: '8 100 144 46', mini: '46 100 68 44',
      lines: ['welcome, welcome!', 'order up!', 'the broth took all night'],
      // a short indigo cook's jacket: a wide cream collar with red bars down the front, a white shirt under it, rolling waves along the hem and a red cord tied in a bow
      svg: frock('happicoat', FR_V, '#4663a8', '<path class="fr-part" fill="#fffdf6" d="M54 109 Q80 113 106 109 L80 126 Z"/>' + frHem('#fff3df', 4.2, 1.03),
        [-4, -3, -2, -1, 1, 2, 3, 4].map(function (i) {   // one row of big rolling waves along the hem
          var x = 80 + i * 17.4 - (i < 0 ? -1 : 1) * 1.6, y = 135 - Math.pow((x - 80) / 66, 2) * 19;
          return [8.2, 5.4, 2.6].map(function (r) { return '<path class="fr-mark" stroke="#b9cdf4" stroke-width="1.5" d="M' + (x - r).toFixed(1) + ' ' + y.toFixed(1) + ' a' + r + ' ' + r + ' 0 0 1 ' + 2 * r + ' 0"/>'; }).join('');
        }).join(''),
        // the wide collar runs down both sides of the front to the hem, tied with a red cord
        frBoth('<path class="fr-part" fill="#fff3df" d="M15 106 Q46 107.6 66 111.4 L74.4 117 Q80 121 80 126 V139.4 H73 V128 Q72.6 123.4 67.6 120 L62 116.4 Q44 112.4 13.6 110.6 Z"/>' +
          '<path class="fr-mark" stroke="#e8545f" stroke-width="1.9" d="M41.6 109.8 L40.8 111.6 M50.6 111 L49.6 113 M59.6 112.8 L58.2 114.8 M68 116 L66 118"/>') +
        '<g transform="translate(80 127.4) scale(1.5)"><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="2.6" d="M-1 .6 L-3 5 M1 .6 L3 5"/><path class="fr-mark" stroke="#ff7a80" stroke-width="1.2" d="M-1 .6 L-3 5 M1 .6 L3 5"/>' + frBow(0, 0, '#ff7a80') + '</g>')
    },
    {
      id: 'narutocheeks', slot: 'face', label: 'Fishcake cheeks', icon: '32 92 96 20', mini: '105 91 22 22',
      lines: ['round and round', 'swirly cheeks, clear mind', 'dizzy, but delicious'],
      // a slice of white fishcake with a pink swirl on each cheek
      svg: '<g class="face-naruto">' + [[44, 1], [116, -1]].map(function (c) {
        var edge = '', d = 'M0 0';
        for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5; edge += '<circle cx="' + (Math.cos(a) * 5.8).toFixed(1) + '" cy="' + (Math.sin(a) * 5.8).toFixed(1) + '" r="2.3"/>'; }
        for (i = 1; i <= 44; i++) { var b = i * .25, r = i * .112; d += ' L' + (Math.cos(b) * r).toFixed(1) + ' ' + (Math.sin(b) * r).toFixed(1); }
        return '<g transform="translate(' + c[0] + ' 102) scale(' + c[1] + ' 1)"><g fill="var(--pet-ink)" stroke="var(--pet-ink)" stroke-width="2">' + edge + '</g><g fill="#fffdf6">' + edge + '<circle r="6"/></g><path class="fr-mark" stroke="#ff7fa3" stroke-width="1.9" d="' + d + '"/></g>';
      }).join('') + '</g>'
    },
    {
      id: 'chopsticks', slot: 'hand', label: 'Noodle chopsticks', icon: '110 98 62 62',
      lines: ['do not let go', 'long noodle, long life', 'sluuuurp'],
      // two red lacquer chopsticks held out to the side, a smooth curtain of noodles folded over them: the strands lie side by side along the stick and hang straight down
      // (turned 18 degrees against his raised paw), swinging a little (styles.css, noodle-sway); his wrist keeps them level when the arm goes up (hand-level)
      svg: '<g class="hand-chopsticks" transform="translate(133.4 123.6)"><g class="hand-level">' + (function () {
        function stick(d) { return '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="4.8" d="' + d + '"/><path class="fr-mark" stroke="#e8545f" stroke-width="2.7" d="' + d + '"/>'; }
        var ds = [];
        [25, 31, 28, 35, 31].forEach(function (len, i) { var x = i * 3, y = -i * 3.2; ds.push('M' + x.toFixed(1) + ' ' + y.toFixed(1) + ' C' + (x + .8).toFixed(1) + ' ' + (y + len * .35).toFixed(1) + ' ' + (x - 2.4).toFixed(1) + ' ' + (y + len * .6).toFixed(1) + ' ' + (x - .6 + (i % 2) * .6).toFixed(1) + ' ' + (y + len).toFixed(1)); });
        return stick('M-11 2.8 L23.4 -17.4') +
          '<g transform="translate(5 -5.4) rotate(18)"><g class="noodle-sway">' + noodles(ds, 2.7) + '</g></g>' +
          stick('M-8.4 8.4 L27 -12.3') + '<path class="fr-mark" stroke="#ffd36b" stroke-width="2.7" d="M-8 .8 L-4.6 -1.2 M-5.4 6.6 L-2 4.6"/>';
      })() + '</g></g>'
    },
    {
      id: 'gyozaslippers', slot: 'feet', label: 'Dumpling slippers', icon: '40 126 80 24', mini: '45 128 26 21',
      lines: ['six more on the side', 'crispy on one side', 'do not dip'],
      svg: '<g class="feet-gyoza">' + [58, 102].map(function (x) {
        // a plump gyoza: a pinched, pleated edge over the top, a crispy golden bottom and a tiny sleepy face
        var f = function (n) { return n.toFixed(1); }, bumps = '', pleats = '';
        [-60, -37, -12.5, 12.5, 37, 60].forEach(function (a) {
          var r = a * Math.PI / 180;
          bumps += '<circle cx="' + f(x + Math.sin(r) * 9.2) + '" cy="' + f(143 - Math.cos(r) * 9.6) + '" r="2.3"/>';
        });
        [-49, -25, 0, 25, 49].forEach(function (a) {
          var r = a * Math.PI / 180, sx = Math.sin(r), cy = Math.cos(r);
          pleats += 'M' + f(x + sx * 9.6) + ' ' + f(143 - cy * 10) + ' Q' + f(x + sx * 8.4 + .5) + ' ' + f(143 - cy * 8.2) + ' ' + f(x + sx * 6.6) + ' ' + f(143 - cy * 6.9) + ' ';
        });
        return '<g fill="var(--pet-ink)" stroke="var(--pet-ink)" stroke-width="3">' + bumps + '</g>' +
          '<path class="fr-part" fill="#fff0cf" d="M' + f(x - 11.8) + ' 144.6 C' + f(x - 11.4) + ' 138 ' + f(x - 6.2) + ' 134 ' + x + ' 134 C' + f(x + 6.2) + ' 134 ' + f(x + 11.4) + ' 138 ' + f(x + 11.8) + ' 144.6 Q' + f(x + 11.8) + ' 147.4 ' + f(x + 9) + ' 147.4 H' + f(x - 9) + ' Q' + f(x - 11.8) + ' 147.4 ' + f(x - 11.8) + ' 144.6 Z"/>' +
          '<g fill="#fff0cf">' + bumps + '</g><path class="fr-mark" stroke="#dfae68" stroke-width="1.1" d="' + pleats + '"/>' +
          '<path fill="#e9a94e" d="M' + f(x - 11) + ' 144.8 Q' + f(x - 8.4) + ' 143.8 ' + f(x - 5.6) + ' 144.8 T' + x + ' 144.8 T' + f(x + 5.6) + ' 144.8 T' + f(x + 11) + ' 144.6 Q' + f(x + 11) + ' 146.7 ' + f(x + 8.8) + ' 146.7 H' + f(x - 8.8) + ' Q' + f(x - 11) + ' 146.7 ' + f(x - 11) + ' 144.8 Z"/>' +
          '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1" d="M' + f(x - 4.4) + ' 140.8 q1.1 1.2 2.2 0 M' + f(x + 2.2) + ' 140.8 q1.1 1.2 2.2 0"/>' +
          '<circle fill="#ffb0b8" cx="' + f(x - 6.2) + '" cy="142.5" r="1.2"/><circle fill="#ffb0b8" cx="' + f(x + 6.2) + '" cy="142.5" r="1.2"/>';
      }).join('') + '</g>'
    },
    // ---- build 840: the Under the Sea duo pack (a jellyfish, a mermaid) ----
    {
      id: 'jellyhat', slot: 'hat', snug: true, tuck: true, label: 'Jellyfish hat', icon: '14 -2 132 96', mini: '16 -2 128 92',
      lines: ['wobble wobble', 'no bones about it', 'boop, but gently'],
      // a see-through pink jellyfish: his head shows through the dome, four rings on top like a moon jelly, a frilly edge and tapering tentacles that sway beside his face
      // (styles.css, jelly-sway) and a soft glow at night (.jelly-glow)
      svg: '<g class="hat-jelly">' +
        '<g class="jelly-glow">' + [34, 24, 14].map(function (w) { return '<path class="fr-mark" stroke="#ffe0f4" stroke-width="' + w + '" opacity=".2" d="M25 54 C22.6 25 50 9 80 9 C110 9 137.4 25 135 54"/>'; }).join('') + '</g>' +
        (function () {
          // one tentacle: a wavy line down from (x, y) that gets thinner to its tip; `frill` scallops its edges
          function arm(x, y, len, amp, w, frill, fill, i) {
            var l = [], r = [], n = 40, mid = '';
            for (var j = 0; j <= n; j++) {
              var t = j / n, cx = x + Math.sin(t * 7.6) * amp * Math.min(1, t * 3), hw = w * (1 - t * .5), cy = y + len * t, f = frill * (1 - Math.pow(t, 5));
              l.push([cx - hw - f * Math.abs(Math.sin(t * 14)), cy]); r.unshift([cx + hw + f * Math.abs(Math.cos(t * 14)), cy]);
              if (j > 5 && j < 35) mid += (mid ? ' L' : 'M') + cx.toFixed(1) + ' ' + cy.toFixed(1);
            }
            var tip = w * .5, d = 'M' + l.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L') + ' Q' + l[n][0].toFixed(1) + ' ' + (y + len + tip * 1.6).toFixed(1) + ' ' + ((l[n][0] + r[0][0]) / 2).toFixed(1) + ' ' + (y + len + tip * 1.6).toFixed(1) +
              ' T' + r.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L') + ' Z';
            return '<g class="jelly-arm" style="--i:' + i + '"><path class="fr-thin" stroke-linejoin="round" fill="' + fill[0] + '" d="' + d + '"/><path class="fr-mark" stroke="' + fill[1] + '" stroke-width="' + (w * .5).toFixed(1) + '" d="' + mid + '"/></g>';
          }
          var side = arm(26, 52, 27, 1.8, 2.3, 0, ['#cdb6f7', '#eadfff'], 0) + arm(35, 50, 33, 2, 3, 1.5, ['#ffb3d9', '#ffdcee'], 1);
          return side + '<g transform="translate(160 0) scale(-1 1)">' + side + '</g>';
        })() +
        '<path fill="#ffacd6" opacity=".5" d="M24.6 55 C22.6 25 50 9 80 9 C110 9 137.4 25 135.4 55 C120 46.4 104 43.6 80 43.6 C56 43.6 40 46.4 24.6 55 Z"/>' +
        '<path fill="#ffe9f6" opacity=".5" d="M37 41 C42 24 59 15.6 80 15.6 C101 15.6 118 24 123 41 C108 35.4 98 34 80 34 C62 34 52 35.4 37 41 Z"/>' +
        [-54, -18, 18, 54].map(function (a) {   // its four rings, fanned out like a clover
          return '<g transform="translate(80 38.4) rotate(' + a + ' 0 0)"><path fill="#ff9ccb" opacity=".45" d="M0 -8 C-5.4 -12 -4.6 -19.6 0 -19.6 C4.6 -19.6 5.4 -12 0 -8 Z"/><path class="fr-mark" stroke="#f77fb8" stroke-width="1.7" d="M0 -8 C-5.4 -12 -4.6 -19.6 0 -19.6 C4.6 -19.6 5.4 -12 0 -8 Z"/></g>';
        }).join('') +
        '<path class="fr-mark" stroke="#fff" stroke-width="3" d="M35.4 34.6 C39.4 26.6 46 21 54 17.8"/><path class="fr-mark" stroke="#fff" stroke-width="3" d="M60 15.8 h.1"/>' +
        '<path class="fr-part" fill="none" d="M24.6 55 C22.6 25 50 9 80 9 C110 9 137.4 25 135.4 55"/>' +
        (function () {
          // the frilly edge: scallops along the rim, pink over lilac
          var edge = '', lilac = '', pink = '';
          for (var i = 0; i <= 12; i++) {
            var t = i / 12, u = 1 - t, x = (26 * u * u * u + 132 * u * u * t + 348 * u * t * t + 134 * t * t * t).toFixed(1), y = 54.6 * u * u * u + 121.2 * u * u * t + 121.2 * u * t * t + 54.6 * t * t * t;
            edge += '<circle cx="' + x + '" cy="' + (y + 2).toFixed(1) + '" r="6.2"/>'; lilac += '<circle cx="' + x + '" cy="' + (y + 2).toFixed(1) + '" r="4.9"/>'; pink += '<circle cx="' + x + '" cy="' + (y - 1.4).toFixed(1) + '" r="4.9"/>';
          }
          return '<g fill="var(--pet-ink)">' + edge + '</g><g fill="#d9c4f7">' + lilac + '</g><g fill="#ffd0e8" stroke="#f9b0d5" stroke-width=".9">' + pink + '</g>';
        })() +
        '</g>'
    },
    {
      id: 'jellydress', slot: 'body', label: 'Jelly ruffle dress', layer: 'body', sleeves: true, icon: '8 100 144 48', mini: '46 100 68 46',
      lines: ['floaty light', 'three layers of wobble', 'drifting by'],
      // three wavy layers in sea pastels: pink over lilac over blue
      svg: frock('jellydress', FR_ROUND, '#cfe6fd', frRuffle('#cfe6fd', '#93bfe8'),
        [[117.6, 13.6, 9, '#d9c4f7', '#b79be8', 12.8], [107.4, 12.2, 7, '#ffc3e0', '#f48fc0', 12.8]].map(function (r) {
          // a layer that follows the body's curve, its edge in wide soft waves with a fold in each dip
          var n = 2 * Math.round((160 - 2 * r[2]) / r[5] / 2) + 1, w = (160 - 2 * r[2]) / n, d = 'M' + r[2] + ' 96 V' + r[0], folds = '';
          function y(x) { var t = (x - 80) / (80 - r[2]); return r[0] + r[1] * (1 - t * t); }
          for (var j = 0; j < n; j++) { var x = r[2] + j * w, e = x + w; d += ' C' + (x + .5).toFixed(1) + ' ' + (y(x) + 6.4).toFixed(1) + ' ' + (e - .5).toFixed(1) + ' ' + (y(e) + 6.4).toFixed(1) + ' ' + e.toFixed(1) + ' ' + y(e).toFixed(1); if (j) folds += 'M' + x.toFixed(1) + ' ' + (y(x) - .6).toFixed(1) + ' v-3.4 '; }
          return '<path class="fr-part" fill="' + r[3] + '" d="' + d + ' V96 Z"/><path class="fr-mark" stroke="' + r[4] + '" stroke-width="1.3" d="' + folds + '"/>';
        }).join(''), '')
    },
    {
      id: 'bubblenecklace', slot: 'neck', label: 'Bubble necklace', icon: '26 98 108 38', mini: '56 104 48 26',
      lines: ['pop-proof, I hope', 'light as air', 'do not sneeze'],
      // five shiny bubbles on a thin string, the biggest in the middle
      svg: '<g class="neck-bubbles"><path class="fr-mark" stroke="#6aaedb" stroke-width="1.2" d="M20 107 Q80 126 140 107"/>' + [[50, 114.4, 3.2], [63.6, 116.8, 4.8], [80, 119, 7], [96.4, 116.8, 4.8], [110, 114.4, 3.2]].map(function (b) {
        return '<circle fill="#e8f6ff" stroke="#5a9fd0" stroke-width="1.5" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '"/>' +
          '<path class="fr-mark" stroke="#ffb3d9" stroke-width="' + (b[2] * .3).toFixed(1) + '" d="M' + (b[0] + b[2] * .1).toFixed(1) + ' ' + (b[1] + b[2] * .6).toFixed(1) + ' Q' + (b[0] + b[2] * .56).toFixed(1) + ' ' + (b[1] + b[2] * .5).toFixed(1) + ' ' + (b[0] + b[2] * .6).toFixed(1) + ' ' + b[1].toFixed(1) + '"/>' +
          '<circle fill="#fff" cx="' + (b[0] - b[2] * .34).toFixed(1) + '" cy="' + (b[1] - b[2] * .36).toFixed(1) + '" r="' + (b[2] * .26).toFixed(1) + '"/>';
      }).join('') + '</g>'
    },
    {
      id: 'bubblewand', slot: 'hand', label: 'Bubble wand', icon: '104 66 70 70',
      lines: ['one big one…', 'catch it, quick!', 'pop! again!'],
      // a lilac wand with a heart-shaped loop full of soap film; three bubbles drift up from it and fade (styles.css, wand-bubble)
      svg: '<g class="hand-bubblewand" transform="translate(133.4 123.6) rotate(32)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="5.4" d="M0 8 V-19"/><path class="fr-mark" stroke="#b79be8" stroke-width="3.2" d="M0 8 V-19"/><path class="fr-mark" stroke="#e3d4fb" stroke-width="1.1" d="M-.8 4 V-15"/>' +
        '<path fill="#e4f5ff" d="' + heartPath(0, -29, 9) + '"/><path class="fr-mark" stroke="#ffc3e0" stroke-width="2" opacity=".9" d="M-5 -31 Q-3.6 -26 1 -23.6"/><path class="fr-mark" stroke="#fff" stroke-width="1.8" d="M3 -33.6 Q6 -34.4 7.4 -31.8"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="5" d="' + heartPath(0, -29, 9) + '"/><path class="fr-mark" stroke="#b79be8" stroke-width="2.8" d="' + heartPath(0, -29, 9) + '"/>' +
        [[-1, -46, 4.2, 0], [9, -44, 2.8, 1], [-9, -42, 2.4, 2]].map(function (b) {
          return '<g class="wand-bubble" style="--i:' + b[3] + '"><circle fill="#e2f4ff" fill-opacity=".8" stroke="#6aaedb" stroke-width="1.2" cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '"/><circle fill="#fff" cx="' + (b[0] - b[2] * .35).toFixed(1) + '" cy="' + (b[1] - b[2] * .35).toFixed(1) + '" r="' + (b[2] * .27).toFixed(1) + '"/></g>';
        }).join('') +
        '</g>'
    },
    {
      id: 'pearlslippers', slot: 'feet', label: 'Pearl slippers', icon: '40 126 80 24', mini: '46 129 24 20',
      lines: ['found inside a clam', 'soft landing', 'shimmer, step, shimmer'],
      svg: '<g class="feet-pearl">' + [58, 102].map(function (x) {
        // a soft round slipper shaped like a little clam: ribs over the toes, a scalloped edge, a pink bow with a pearl
        var rib = '', o = 'M' + (x - 10.4) + ' 143';
        for (var i = 0; i < 5; i++) o += ' a2.08 2.3 0 0 0 4.16 0';
        [-7, -3.6, 0, 3.6, 7].forEach(function (d) { rib += 'M' + (x + d * .42).toFixed(1) + ' 137.6 Q' + (x + d * .95).toFixed(1) + ' 139.4 ' + (x + d) + ' 142.4 '; });
        return '<path class="fr-part" fill="#d9c4f7" d="M' + (x - 9.6) + ' 142 H' + (x + 9.6) + ' Q' + (x + 11) + ' 147.4 ' + (x + 6.6) + ' 147.4 H' + (x - 6.6) + ' Q' + (x - 11) + ' 147.4 ' + (x - 9.6) + ' 142 Z"/>' +
          '<path class="fr-part" fill="#fff6fb" d="' + o + ' C' + (x + 11.4) + ' 137.4 ' + (x + 6) + ' 133 ' + x + ' 133 C' + (x - 6) + ' 133 ' + (x - 11.4) + ' 137.4 ' + (x - 10.4) + ' 143 Z"/>' +
          '<path class="fr-mark" stroke="#f3b9d8" stroke-width="1.2" d="' + rib + '"/>' +
          '<path class="fr-mark" stroke="#bfe0fb" stroke-width="1.4" d="M' + (x - 8.2) + ' 140 Q' + (x - 7.6) + ' 137.6 ' + (x - 6) + ' 136.2"/>' +
          shoeBow(x, 135, .95, '#ff9fcb') + '<circle class="fr-thin" fill="#fffdfa" cx="' + x + '" cy="135" r="2.1"/><circle fill="#ffd9ea" cx="' + (x + .5) + '" cy="135.6" r=".9"/>';
      }).join('') + '</g>'
    },
    {
      id: 'shellclip', slot: 'hat', label: 'Shell and starfish clip', icon: '78 14 58 48',
      lines: ['I can hear the sea', 'found it at low tide', 'the starfish is called Pim'],
      // a big coral pink scallop shell clipped to the side of his head with a little orange starfish and three pearls
      svg: '<g class="hat-shell">' +
        '<g transform="translate(94 33) rotate(-18)">' + (function () {
          var d = '', n = 5;
          for (var i = 0; i < n * 2; i++) { var a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? 4.2 : 9; d += (i ? ' L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1); }
          return '<path fill="var(--pet-ink)" stroke="var(--pet-ink)" stroke-width="5.4" stroke-linejoin="round" d="' + d + ' Z"/><path fill="#ffa95e" stroke="#ffa95e" stroke-width="2.4" stroke-linejoin="round" d="' + d + ' Z"/>';
        })() +
        '<path class="fr-mark" stroke="#ffd9ad" stroke-width="1.5" d="M0 -6.4 h.1 M5.4 -1.6 h.1 M3.4 5 h.1 M-3.4 5 h.1 M-5.4 -1.6 h.1"/><circle fill="var(--pet-ink)" cx="-1.8" cy="-.6" r=".8"/><circle fill="var(--pet-ink)" cx="1.8" cy="-.6" r=".8"/><path class="fr-mark" stroke="var(--pet-ink)" stroke-width=".9" d="M-.9 1.2 Q0 2.1 .9 1.2"/></g>' +
        '<g transform="translate(112 46) rotate(24)">' +
        '<path class="fr-part" fill="#ff9fb0" d="M-3.4 9.6 C-14 5.6 -17.6 -3 -14.6 -7.6 C-13.4 -10.6 -10 -10.4 -9 -9.4 C-8 -13.4 -4.4 -14 -3 -12.4 C-1.6 -15 1.6 -15 3 -12.4 C4.4 -14 8 -13.4 9 -9.4 C10 -10.4 13.4 -10.6 14.6 -7.6 C17.6 -3 14 5.6 3.4 9.6 Z"/>' +
        '<path class="fr-mark" stroke="#f0728a" stroke-width="1.4" d="M-1.8 7.6 C-7 3 -10.4 -3 -11 -7 M-.7 7 C-3 1 -4.4 -5 -4.4 -10 M.7 7 C3 1 4.4 -5 4.4 -10 M1.8 7.6 C7 3 10.4 -3 11 -7"/>' +
        '<path class="fr-mark" stroke="#ffd6dc" stroke-width="1.7" d="M-13 -5 Q-13 -1.6 -11 1.4"/>' +
        '<path class="fr-part" fill="#ff8a9e" d="M-5.4 8.4 Q0 6.4 5.4 8.4 L4 13 Q0 14.2 -4 13 Z"/></g>' +
        '<circle class="fr-thin" fill="#fffdfa" cx="97" cy="48.6" r="3"/><circle class="fr-thin" fill="#fffdfa" cx="103" cy="25.6" r="2.4"/><circle class="fr-thin" fill="#fffdfa" cx="126.6" cy="56.6" r="2.4"/>' +
        '<path class="fr-mark" stroke="#ffc3e0" stroke-width="1.1" d="M97.6 50.4 q1.6 -.4 1.6 -2 M103.4 27 q1.2 -.3 1.2 -1.5 M127 58 q1.2 -.3 1.2 -1.5"/>' +
        '</g>'
    },
    {
      id: 'scaledress', slot: 'body', label: 'Mermaid scale dress', layer: 'body', sleeves: true, icon: '8 100 144 50', mini: '46 100 68 48',
      lines: ['every scale counted', 'half fish, half snack', 'swish swish'],
      // rows of round scales from mint to lilac, a cream edge at the neckline with a coral shell and a pearl (one shell upright: two halves side by side read as lips), and a see-through fin for a hem
      svg: (function () {
        var scales = '', tones = ['#a5ead6', '#7fdccf', '#74c9dd', '#94b6ee', '#b5a3f0'];
        for (var row = 4; row >= 0; row--) for (var i = -1; i < 12; i++) {   // the lowest row first, so each row overlaps the one under it
          var x = 8.5 + i * 14.3 + (row % 2) * 7.15, u = (x - 80) / 70, y = 110 + row * 6 - u * u * 8;
          scales += '<path fill="' + tones[Math.min(4, row)] + '" stroke="#3f8f9d" stroke-width="1.1" d="M' + (x - 7.15).toFixed(1) + ' ' + (y - 7).toFixed(1) + ' V' + y.toFixed(1) + ' a7.15 6.8 0 0 0 14.3 0 V' + (y - 7).toFixed(1) + ' Z"/>' +
            ((i + row) % 3 ? '' : '<path class="fr-mark" stroke="#fff" stroke-width="1.2" opacity=".85" d="M' + (x - 4.4).toFixed(1) + ' ' + (y + .6).toFixed(1) + ' q.8 2.4 3 3.4"/>');
        }
        // the fin: pointed lobes along the hem with fine rays
        var P = [[17, 113], [30, 126], [46, 132.6], [63, 135.4], [80, 136], [97, 135.4], [114, 132.6], [130, 126], [143, 113]], fin = 'M' + P[0].join(' '), rays = '';
        for (var k = 0; k < P.length - 1; k++) {
          var a = P[k], b = P[k + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = (mx - 80) * .1, tip = [mx + dx, my + 9.6 - Math.abs(mx - 80) * .025];
          fin += ' Q' + (a[0] + (a[0] - 80) * .06).toFixed(1) + ' ' + (a[1] + 6.4).toFixed(1) + ' ' + tip[0].toFixed(1) + ' ' + tip[1].toFixed(1) + ' Q' + (b[0] + (b[0] - 80) * .06).toFixed(1) + ' ' + (b[1] + 6.4).toFixed(1) + ' ' + b[0] + ' ' + b[1];
          rays += 'M' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' L' + (tip[0] - dx * .2).toFixed(1) + ' ' + (tip[1] - 2.4).toFixed(1) + ' ';
        }
        return frock('scaledress', FR_ROUND, '#b5a3f0', '<path class="fr-part" fill="#cdbdf8" d="' + fin + ' Z"/><path class="fr-mark" stroke="#9a86de" stroke-width="1.1" d="' + rays + '"/>', scales,
          '<path class="fr-part" fill="#fff3df" d="M15 106 Q80 118 145 106 L147 109.4 Q80 121.8 13 109.4 Z"/>' +
          // one coral scallop shell in the middle with a pearl under it
          '<path class="fr-part" fill="#ff9fb0" d="M77.4 121.6 C70.6 119.6 67.4 114.4 69 111 C70 109 72.4 109.2 73 110.2 C73.6 107.6 76.4 107.2 77.4 108.4 C78.4 106.6 81.6 106.6 82.6 108.4 C83.6 107.2 86.4 107.6 87 110.2 C87.6 109.2 90 109 91 111 C92.6 114.4 89.4 119.6 82.6 121.6 Z"/>' +
          '<path class="fr-mark" stroke="#f0728a" stroke-width="1.1" d="M78.6 119.6 C75 117 73 114 72.4 111.8 M79.4 119 C78 116 77.4 113 77.2 110.4 M80.6 119 C82 116 82.6 113 82.8 110.4 M81.4 119.6 C85 117 87 114 87.6 111.8"/>' +
          '<circle class="fr-thin" fill="#fffdfa" cx="80" cy="122.4" r="2.7"/><circle fill="#ffd9ea" cx="80.7" cy="123" r="1.1"/>');
      })()
    },
    {
      id: 'scalefreckles', slot: 'face', label: 'Scale freckles', icon: '32 90 96 24', mini: '104 90 26 24',
      lines: ['they catch the light', 'only when I am happy', 'splash of shimmer'],
      // a few shimmery little scales on each cheek and a twinkle
      svg: '<g class="face-scales">' +
        // a small patch of drop-shaped scales on each cheekbone, each row tucked between the ones above it
        frBoth([[41.6, 105.2, '#ffd0e8'], [38.6, 101.6, '#fff3df'], [44.6, 101.6, '#e3d4fb'], [35.6, 98, '#e3d4fb'], [41.6, 98, '#ffd0e8'], [47.6, 98, '#fff3df']].map(function (c) {
          return '<g transform="translate(' + c[0] + ' ' + c[1] + ')"><path fill="' + c[2] + '" stroke="#a274b8" stroke-width=".9" stroke-linejoin="round" d="M0 -3.8 C1.2 -2 3 -1.2 3 .4 A3 3 0 0 1 -3 .4 C-3 -1.2 -1.2 -2 0 -3.8 Z"/><path class="fr-mark" stroke="#fff" stroke-width="1" d="M-1.5 .4 Q-1.4 1.5 -.4 1.9"/></g>';
        }).join('') + '<path fill="#fff" stroke="#a274b8" stroke-width=".6" d="M30.6 89.6 l1 2.6 l2.6 1 l-2.6 1 l-1 2.6 l-1 -2.6 l-2.6 -1 l2.6 -1 Z"/>') +
        '</g>'
    },
    {
      id: 'shellbag', slot: 'hand', label: 'Shell handbag', icon: '112 108 44 44', mini: '114 110 40 40',
      lines: ['room for one snack', 'clam shut', 'pearls go with everything'],
      // a lilac scallop shell handbag hanging from his paw on a string of pearls, with a gold clasp
      svg: '<g class="hand-shellbag" transform="translate(133.4 123.6) rotate(2)">' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="4" stroke-dasharray=".1 3" d="M-8 7 Q-7 -2.4 0 -2.4 Q7 -2.4 8 7"/><path class="fr-mark" stroke="#fffdfa" stroke-width="2.5" stroke-dasharray=".1 3" d="M-8 7 Q-7 -2.4 0 -2.4 Q7 -2.4 8 7"/>' +
        '<path class="fr-part" fill="#c9b3f5" d="M-4 6 C-10 5 -14.6 10 -14 14.6 C-13.6 17 -11.6 17.6 -10.4 16.8 C-9.8 20 -6.6 20.6 -5.2 19 C-4 21.8 4 21.8 5.2 19 C6.6 20.6 9.8 20 10.4 16.8 C11.6 17.6 13.6 17 14 14.6 C14.6 10 10 5 4 6 Z"/>' +
        '<path class="fr-mark" stroke="#9a7fdb" stroke-width="1.3" d="M-3 8.6 C-6.6 10 -9.4 12.6 -10.4 15 M-1.2 9.4 C-3 12 -4.6 15 -5 17.4 M1.2 9.4 C3 12 4.6 15 5 17.4 M3 8.6 C6.6 10 9.4 12.6 10.4 15"/>' +
        '<path class="fr-mark" stroke="#ece2fd" stroke-width="1.5" d="M-12 13 Q-11.4 10 -9 8.6"/>' +
        '<circle class="fr-thin" fill="#f2c14e" cx="0" cy="6.8" r="2.4"/><circle fill="#fff3c2" cx="-.6" cy="6.2" r=".8"/>' +
        '</g>'
    },
    {
      id: 'finshoes', slot: 'feet', label: 'Fin shoes', icon: '36 126 88 24', mini: '42 129 28 20',
      lines: ['flip flop flip', 'land legs, sea shoes', 'swims in puddles'],
      svg: '<g class="feet-fins">' + [58, 102].map(function (x) {
        // a mint slipper with two rows of scales, a coral fin standing out at the ankle and a pearl on the toe
        var o = x < 80 ? -1 : 1, q = function (dx, y) { return (x + o * dx).toFixed(1) + ' ' + y; };
        return '<path class="fr-part" fill="#ffb3bf" d="M' + q(5, 137.6) + ' C' + q(9, 131) + ' ' + q(14, 129.6) + ' ' + q(16.6, 130.6) + ' Q' + q(14.6, 133) + ' ' + q(16.6, 135) + ' Q' + q(14, 136.4) + ' ' + q(15.4, 139.6) + ' Q' + q(11, 140.4) + ' ' + q(7, 142) + ' Z"/>' +
          '<path class="fr-mark" stroke="#f0728a" stroke-width="1.1" d="M' + q(7.6, 137) + ' L' + q(13.6, 132.4) + ' M' + q(8, 139) + ' L' + q(13.4, 137.4) + '"/>' +
          '<path class="fr-part" fill="#7fdccf" d="M' + (x - 7) + ' 134.4 Q' + x + ' 137.4 ' + (x + 7) + ' 134.4 C' + (x + 10.6) + ' 137.4 ' + (x + 11) + ' 144.6 ' + (x + 7.6) + ' 146.2 Q' + x + ' 147.8 ' + (x - 7.6) + ' 146.2 C' + (x - 11) + ' 144.6 ' + (x - 10.6) + ' 137.4 ' + (x - 7) + ' 134.4 Z"/>' +
          '<path class="fr-mark" stroke="#3f9fa3" stroke-width="1.1" d="M' + (x - 8.4) + ' 139.4 a2.8 2.6 0 0 0 5.6 0 a2.8 2.6 0 0 0 5.6 0 a2.8 2.6 0 0 0 5.6 0 M' + (x - 5.6) + ' 143 a2.8 2.4 0 0 0 5.6 0 a2.8 2.4 0 0 0 5.6 0"/>' +
          '<path class="fr-mark" stroke="#d6f7ee" stroke-width="1.4" d="M' + (x - 7.6) + ' 143.4 Q' + (x - 8.4) + ' 141.6 ' + (x - 8) + ' 140"/>' +
          '<circle class="fr-thin" fill="#fffdfa" cx="' + x + '" cy="137.4" r="2.1"/><circle fill="#ffd9ea" cx="' + (x + .5) + '" cy="138" r=".8"/>';
      }).join('') + '</g>'
    },
    {
      id: 'bobwig', slot: 'hat', wig: true, snug: true, label: 'Bob wig', icon: '10 6 140 102',
      lines: ['new hair, who dis', 'the fringe was a choice', 'swish swish'],
      // a pastel pink anime bob: a full fringe of rounded locks, sidelocks that curl in under his cheeks, lilac ends that flick out, a stray strand on top and two star clips
      svg: wig('bobwig', {
        fill: '#f9a9c6', shade: '#df7f9f', light: '#ffe3ed', inside: '#c96c8e',
        over: 'M139.4 74 C139 82 137.6 88 141 95.6 Q133.4 95.6 129.6 91 Q127.6 96.6 122 99.6',
        fringe: 'C118 93 117.4 84 118 76 C118.4 70 118 64 116 59 Q115.8 67 110 72 Q103.4 67 102.6 57 Q101.8 64 96 68.6 Q90 65 89 56 Q88 66 80.6 72 Q73 66 71.6 56 Q71 64 65 68.6 Q59 65 57.8 57 Q57 67 50.4 72 Q44.6 67 44 59 C42 64 41.6 70 42 76 C42.6 84 42 93 38 99.6',
        under: 'Q32.4 96.6 30.4 91 Q26.6 95.6 19 95.6 C22.4 88 21 82 20.6 74',
        top: 'C20.2 44 44 24 80 24 C116 24 139.8 44 139.4 74',
        behind: '<g class="wig-ahoge"><path fill="#f9a9c6" d="M74.6 27.4 C70.6 15 77.4 5.4 91.6 9 C84.6 11.6 81.6 17.6 83.6 27.4 Z"/><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.5" d="M73.8 23.4 C71.4 13 78 5.6 91.6 9 C84.8 11.6 82 16.6 82.6 23.4"/></g>',
        tips: frBoth('<path fill="#cfa5ee" d="M20.8 80 L24.6 84.6 L27.6 79 L32 86 L35.4 80.6 L38.4 86.6 L42.3 82 C42.3 88 41 95 38 99.6 Q32.4 96.6 30.4 91 Q26.6 95.6 19 95.6 C21.4 90 21.2 85 20.8 80 Z"/>'),
        strands: 'M102.6 57 Q102.6 51 100 46 M89 56 Q89.4 50 88 45 M71.6 56 Q71.2 50 72.6 45 M57.8 57 Q58 51 60.6 46 M32 88 Q28.4 78 30 67 M128 88 Q131.6 78 130 67',
        ends: '<path class="fr-thin wig-clip" fill="#ffe27a" d="' + starPath(114.6, 50.4, 6.2, 3.1) + '"/><path class="fr-thin wig-clip" fill="#bfe3fb" d="' + starPath(104.4, 43.4, 4.2, 2.1) + '"/>'
      })
    },
    {
      id: 'twintails', slot: 'hat', wig: true, snug: true, reach: 36, label: 'Twin tails wig', icon: '-11 12 182 100',
      lines: ['twice the swish', 'ribbons tied tight', 'they bounce when I nod'],
      // honey blonde: a parted fringe with one lock down the middle, long sidelocks, and two swishing tails, each pinched in by a pink ribbon at the side of his head
      svg: wig('twintails', {
        fill: '#f9d984', shade: '#d9a840', light: '#fff5d2',
        over: 'M137 70 C137 82 133 94 126 102',
        fringe: 'C121 94 119.4 84 119 75 C118.8 69 118.6 65 117.4 61 Q117.4 70 112.4 76 Q106 70 103.6 61 Q102.6 66 99 69.4 C93.6 64 88.6 57 86 49 C87.4 58 85.4 67 79.6 74 C73.6 67 72.4 58 74 49 C71.4 57 66.4 64 61 69.4 Q57.4 66 56.4 61 Q54 70 47.6 76 Q42.6 70 42.6 61 C41.4 65 41.2 69 41 75 C40.6 84 39 94 34 102',
        under: 'C27 94 23 82 23 70',
        top: 'C23 43 46 24.6 80 24.6 C114 24.6 137 43 137 70',
        back: frBoth('<g class="wig-tail"><path class="fr-part" fill="#f9d984" d="M31 45 L24 37 C15 28 2 33 -1 48 C-4 64 5 76 1.4 90 C0 96 -3 100 -7 103 C2 104.6 9 100 12 93 C12.4 100 15 106 21 109 C21 98 24.4 91 22.6 79 C21 68 19 60 25.6 51 Z"/>' +
          '<path class="fr-mark" stroke="#d9a840" stroke-width="1.3" d="M20.4 40.6 C11 42 6.6 51 8 62 C9 72 13 80 11.6 91 M22 46.6 C15.6 51 14 58 15.4 66"/>' +
          '<path class="fr-mark" stroke="#fff5d2" stroke-width="2.4" d="M3.4 53 C4 45.6 7.4 40 13 37.8"/></g>'),
        strands: 'M103.6 61 Q102 53 96 46 M56.4 61 Q58 53 64 46 M80 58 Q79.4 51 80 44',
        ties: frBoth(wigBow(26.4, 43.4, -40, 1.1, '#f27f9b', '#d95f80'))
      })
    },
    {
      id: 'bunswig', slot: 'hat', wig: true, snug: true, label: 'Space buns wig', icon: '10 8 140 100',
      lines: ['double bun energy', 'to the moon!', 'please do not squish the buns'],
      // mint green: a fringe swept over from one side, sidelocks that flick out at the ends, and two round buns, each held by a hair tie with two peach beads
      svg: wig('bunswig', {
        fill: '#a8e2cd', shade: '#5fb399', light: '#e6fbf3',
        over: 'M135.6 70 C136 82 134.6 92 138.4 103.6 C132.4 102 128.4 98.6 126.4 94.6 Q125.6 99.4 122.6 102.6',
        fringe: 'C119.4 94 120 84 119.6 76 C119.2 70 118.6 65 117 60 Q117.6 69.6 112.8 75.6 C105.6 70 100.6 61 98.4 51 C96.6 59.4 91.4 66.4 83 70.6 Q76.8 66.6 75.8 58.6 Q72.4 68.4 64.4 73.4 Q58.4 68.6 58 60.6 Q55.4 70.6 48.4 76 Q43 70.6 43.4 60.6 C41.4 65 40.8 70 40.4 76 C40 84 40.6 94 37.4 102.6',
        under: 'Q34.4 99.4 33.6 94.6 C31.6 98.6 27.6 102 21.6 103.6 C25.4 92 24 82 24.4 70',
        top: 'C24.4 43 47 25.4 80 25.4 C113 25.4 135.6 43 135.6 70',
        back: frBoth('<circle class="fr-part" fill="#a8e2cd" cx="33.6" cy="28.6" r="15"/>' +
          '<path class="fr-mark" stroke="#5fb399" stroke-width="1.3" d="M42 40 C45 31 41 20.6 32 18.4 M37.6 41.6 C38.6 33 34.6 25.6 27.4 24.6 M33 42 C32.6 36.6 29.6 32.6 24.6 32"/>' +
          '<path class="fr-mark" stroke="#e6fbf3" stroke-width="2.4" d="M21.8 26.4 Q22.8 20 28 17.2"/>'),
        strands: 'M98.4 51 Q98.4 45 95.6 41 M75.8 58.6 Q79 52 87 46.6 M58 60.6 Q61.6 51 71 44.6 M33 90 C31.6 82 31 74 33 65 M127 90 C128.4 82 129 74 127 65',
        ties: frBoth('<circle class="fr-thin" fill="#ffb48f" cx="33.6" cy="44.6" r="4.1"/><circle class="fr-thin" fill="#ffb48f" cx="41.4" cy="39" r="4.1"/><path class="fr-mark" stroke="#fff0e6" stroke-width="1.5" d="M31.6 43.6 q.4 -1.2 1.5 -1.5 M39.4 38 q.4 -1.2 1.5 -1.5"/>'),
        ends: '<path class="fr-thin wig-clip" fill="#ff9fb8" d="' + heartPath(112.4, 54, 4) + '"/><path class="fr-mark wig-clip" stroke="#ffe3ed" stroke-width="1.1" d="M109.6 52.6 q.2 -1.2 1.2 -1.4"/>'
      })
    },
    {
      id: 'himewig', slot: 'hat', wig: true, snug: true, reach: 15, label: 'Princess cut wig', icon: '2 14 156 108',
      lines: ['a hundred strokes a night', 'do not step on my hair', 'so silky, so dramatic'],
      // very long, plum and dead straight, a shade darker where it falls behind his back: a blunt fringe, cheek-length sidelocks cut straight across, and a pink blossom clip with two petals dangling
      svg: wig('himewig', {
        fill: '#7460a0', shade: '#4f3f78', light: '#c9b8f0', inside: '#41336a',
        over: 'M136.4 66 C137 76 136.6 84 135.6 92',
        fringe: 'Q128 95.6 120.4 93.8 C120 84 119.6 72 117 62 L116.4 68.6 Q110.6 70.6 104.6 70.8 L103.4 62 L102 71 Q95 71.8 88.6 71.8 L87.4 62 L86 72 Q79 72.2 73 71.8 L71.6 62 L70 71.8 Q63.6 71.6 57.6 71 L56.4 62 L55 70.8 Q49 70.2 43.6 68.6 L43 62 C40.4 72 40 84 39.6 93.8',
        under: 'Q32 95.6 24.4 92 C23.4 84 23 76 23.6 66',
        top: 'C24 41 48 24.6 80 24.6 C112 24.6 136 41 136.4 66',
        back: frBoth('<path class="fr-part" fill="#594980" d="M34 50 C21 60 18.6 74 17.4 87 C16.4 98 13.4 106 8.4 113.4 C13.6 117.6 20 118 24.4 115.4 C25.6 113.4 26.2 111.4 26.4 109.4 C27 112.4 28 115 29.6 117.2 C38 118.6 47 115.4 55 107 V60 Z"/>' +
          '<path class="fr-mark" stroke="#41336a" stroke-width="1.3" d="M23.6 97 C22.6 103 20.6 108.4 17.6 112.6 M33 99 C33 104.6 33.6 109 35 112.6"/><path class="fr-mark" stroke="#8c79ba" stroke-width="1.8" d="M20.8 80 C20 89 18.8 96.4 16.8 102.6"/>') +
          '<path fill="#41336a" d="M49 56 H111 C108 74 104.6 92 104.4 107.6 Q80 97 55.6 107.6 C55.4 92 52 74 49 56 Z"/><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.5" d="M55 107.4 Q80 97 105 107.4"/>',
        strands: 'M103.4 62 Q103 54 100 48 M87.4 62 Q87.4 54 86 48 M71.6 62 Q71.8 54 73.4 48 M56.4 62 Q57 54 60 48 M31.6 88 Q30.4 78 31.4 67 M128.4 88 Q129.6 78 128.6 67',
        ends: '<g class="wig-clip" transform="translate(118.6 52)"><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1" d="M1.6 5 Q4 10 3.4 14.6 M5 3.6 Q9.4 8.6 9.4 12"/><path class="fr-thin" fill="#ffc3d6" d="M3.4 13.6 q-3.4 3.8 0 6.8 q3.4 -3 0 -6.8 Z M9.4 11 q-3.4 3.8 0 6.8 q3.4 -3 0 -6.8 Z"/>' +
          [0, 72, 144, 216, 288].map(function (a) { return '<path class="fr-thin" fill="#ffb0c8" transform="rotate(' + a + ')" d="M0 0 C-5.6 -3.4 -5.2 -9.2 -1.6 -9.4 L0 -7.9 L1.6 -9.4 C5.2 -9.2 5.6 -3.4 0 0 Z"/>'; }).join('') +
          '<path class="fr-mark" stroke="#f27f9b" stroke-width=".9" d="M0 -2.6 V-5 M2.5 -.8 L4.8 -1.5 M1.5 2.1 L2.9 4 M-1.5 2.1 L-2.9 4 M-2.5 -.8 L-4.8 -1.5"/><circle class="fr-thin" fill="#ffe27a" r="2"/></g>'
      })
    },
    {
      id: 'spikywig', slot: 'hat', wig: true, snug: true, reach: 13, label: 'Spiky wig', icon: '6 0 148 100',
      lines: ['main character hair', 'no comb can stop me', 'it woke up like this'],
      // fluffy apricot hero hair: big soft tufts that fall in layers down the sides, a cowlick on top, a choppy fringe, two mint hairpins crossed over it
      svg: wig('spikywig', {
        bare: true, fill: '#fbab7c', shade: '#dd7647', light: '#ffe4cf',
        over: 'M133.6 79 Q132.4 85.6 129 91',
        fringe: 'C124.4 84 121.6 77 120 69 L117.6 60 Q117.8 70 111.8 76.6 Q105.6 71 104 59.4 Q101.6 66 95.4 70.4 Q90 66 89.2 56.6 C87 66 80.4 72.6 71.6 75 C70.6 69 71 64 72.8 58.6 Q68.4 66.6 60 70.4 Q57.4 66.6 57.4 61 Q54.6 70.6 47.4 76 Q42.8 69.6 43.4 60 L40.4 69 C38.6 77 35.8 84 31 91',
        under: 'Q27.6 85.6 26.4 79',
        top: 'C24 44 50 28 80 28 C110 28 136 44 133.6 79',
        back: '<g class="wig-cap"><path class="fr-part" fill="#fbab7c" d="M30 91 C27.6 95.4 22 97 16.4 94.6 C20.2 91.6 22 87.6 21.6 82.6 C18.4 84.6 14.6 84.8 10.6 83 C14.2 79.6 13 74 13.6 69 C14.4 62 17 57 20.4 52.4 C17 53.8 13.6 53.4 10.4 51.4 C14.6 48 15.8 43 19 38 C23.4 31.6 29 28 35.6 26 C33.2 24.4 31.2 22 30.6 18.8 C36.4 20.2 41 19.6 46 18.8 C52.4 17.6 58 17.6 63.6 19.4 C62.6 11 68.4 4.6 78 4 C74.8 7.8 75.2 12.4 78.8 15.8 C82.6 10.6 89.4 8.4 97 10 C93.8 12.4 92.8 15.6 94.6 19.4 C102 18.2 109.4 19.6 115.4 22.4 C120 23.4 125 22.8 129.4 20.4 C128.8 23.8 127.4 26.4 125 28.2 C132 30.6 137.6 35.4 141.4 41.4 C144.4 46.4 146 49.8 150.2 52.2 C147 54.6 143.4 54.8 140 53.6 C143.6 58.2 145.6 63.8 146 70 C146.2 75 145.8 80 149.4 83.4 C145.6 85.4 141.8 85.4 138.4 83.4 C138 88 139.6 92 143.6 95 C138 97.4 132.4 95.4 130 91 L124 70 L114 50 H46 L36 70 Z"/>' +
          '<path class="fr-mark" stroke="#dd7647" stroke-width="1.3" d="M35.6 26 Q41 25 46.6 25.8 M20.4 52.4 Q22.6 49.6 25.6 47.6 M21.6 82.6 Q23.6 80 24.6 76.6 M63.6 19.4 Q65 23.6 69 26 M94.6 19.4 Q93.6 23.6 90.4 26.4 M125 28.2 Q120 27 114.6 27.6 M140 53.6 Q137.6 50.6 134.8 48.6 M138.4 83.4 Q136.4 80.6 135.6 77"/></g>',
        strands: 'M104 59.4 Q103.4 51.6 99 45.6 M89.2 56.6 Q89 50 85.6 45 M72.8 58.6 Q77 51.6 77.4 45.6 M57.4 61 Q58.4 53 64 47',
        ends: '<g class="wig-clip" transform="translate(112.6 53) rotate(14)"><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="4.4" d="M-5.4 -5.4 L5.4 5.4 M5.4 -5.4 L-5.4 5.4"/><path class="fr-mark" stroke="#8fe0cb" stroke-width="2.4" d="M-5.4 -5.4 L5.4 5.4"/><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="4.4" d="M3 -3 L-3 3"/><path class="fr-mark" stroke="#8fe0cb" stroke-width="2.4" d="M5.4 -5.4 L-5.4 5.4"/></g>'
      })
    },
    {
      id: 'braidswig', slot: 'hat', wig: true, snug: true, reach: 35, label: 'Braids wig', icon: '-8 14 176 106',
      lines: ['over, under, over, under', 'braided it all by myself', 'ready for a picnic'],
      // chestnut: a fringe parted in the middle like two curtains, and two plump braids that stick out behind his cheeks, each tied with a sky blue bow, and a daisy
      svg: wig('braidswig', {
        fill: '#b87b58', shade: '#855037', light: '#eec9a6', inside: '#6d4230',
        over: 'M136 67 C137 78 134.6 88 127.4 95.6',
        fringe: 'C121.6 89.6 120 82 119.4 74 C119 69 118 65 116 61 Q116 69.6 111 75.4 C97.6 71.4 85.6 61.4 80 46.6 C74.4 61.4 62.4 71.4 49 75.4 Q44 69.6 44 61 C42 65 41 69 40.6 74 C40 82 38.4 89.6 32.6 95.6',
        under: 'C25.4 88 23 78 24 67',
        top: 'C24 42 47 25 80 25 C113 25 136 42 136 67',
        shine: 'M42 56.6 C46 48.6 52.6 43 61.6 40.2 L60.4 44.4 L58 43.4 L54.8 48.6 L52.2 47 L48.4 52.8 L46 51.6 Z M92.6 39 Q97.6 40 102 42 L98.6 44.8 L93.8 43 Z',
        // the side hair gathers into a blue tie, and the braid starts there (drawn over the hair, so nothing cuts it off; only the gathered hair's outline stays behind his ears)
        behind: '<g class="wig-cap">' + frBoth('<path fill="#b87b58" d="M34.2 41.4 C30.6 45.6 23.4 51.4 20.2 57.8 L26.8 66.4 L38 59 Z"/><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.5" d="M34.2 41.4 C30.6 45.6 23.4 51.4 20.2 57.8"/><path class="fr-mark" stroke="#855037" stroke-width="1.3" d="M37 46 Q33.8 48 31.4 50.2"/>') + '</g>',
        ties: frBoth('<g class="wig-tail">' + wigPlait([[18, 66.6, 40], [13.8, 73.6, 26], [10.6, 81.2, 18], [7.6, 89, 12]], '#b87b58', '#855037', '#eec9a6') +
          '<path class="fr-part" fill="#b87b58" d="M1.8 97 C-2.6 103 -5.2 109 -4.6 116 Q-1 114.4 .6 111.6 Q1.8 116 4.8 118.6 Q7.4 114.6 7.4 110.6 Q10.2 112.6 13 112.6 C13 106 11 101 7.8 97 Z"/>' +
          '<path class="fr-mark" stroke="#855037" stroke-width="1.2" d="M2 104 Q.8 107 .6 110 M6.6 103.6 Q7.4 106.6 7.4 109.4"/>' +
          wigBow(4.8, 97, -4, .8, '#9ad0f5', '#5f9fd6') + '</g>' +
          '<g class="wig-cap"><path fill="#b87b58" d="M37 50 C31.4 51.2 25.6 53.8 21 58.4 L26.8 66.4 C30.4 65 34.4 62.6 38 59 Z"/>' +
          '<path class="fr-mark" stroke="#855037" stroke-width="1.3" d="M38.6 55.4 Q32.6 58.4 28 62.8"/></g>' +
          '<rect class="fr-thin" fill="#9ad0f5" x="-6.6" y="-2.6" width="13.2" height="5.2" rx="2.6" transform="translate(23.2 62.4) rotate(52)"/><path class="fr-mark" stroke="#e2f3ff" stroke-width="1.3" d="M20.6 57.8 L22.4 60.1"/>'),
        strands: 'M80 46.6 Q80.6 40.6 79.6 35.6 M89 57 Q88 50 84.6 44.6 M101.6 66 Q96.6 59 94.6 50.6 M71 57 Q72.6 51 75.6 44.6 M58.6 67 Q63.6 60 65.6 52 M32 88 Q29.6 78 31 67 M128 88 Q130.4 78 129 67',
        ends: '<g class="wig-clip" transform="translate(112.6 53)">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) {
          return '<path class="fr-thin" fill="#fffdf6" transform="rotate(' + a + ')" d="M0 -1 C-2.6 -3.4 -2.4 -7.4 0 -7.4 C2.4 -7.4 2.6 -3.4 0 -1 Z"/>'; }).join('') + '<circle class="fr-thin" fill="#ffd75e" r="2.5"/></g>'
      })
    },
    {
      id: 'ringletswig', slot: 'hat', wig: true, snug: true, reach: 25, label: 'Ringlets wig', icon: '-2 14 164 108',
      lines: ['ohoho~!', 'boing boing boing', 'I am a lady, you know'],
      // lilac: a fringe swept to both sides in big soft waves, and grand fat ringlets hanging down beside him, each from a cream bow
      svg: wig('ringletswig', {
        fill: '#d2b8f0', shade: '#9b7ac6', light: '#f6edff', inside: '#8467ad',
        shine: 'M41.6 56.6 C45 48.8 51 43.4 59.6 40.6 L58.4 44.8 L56 43.8 L53 49 L50.4 47.4 L47 53 L44.8 51.8 Z M76.6 38.6 Q82 38 87.6 39 L84.6 42.8 L78.6 42.2 Z',
        over: 'M136 67 C137 76 135.6 84 131.6 90.6 Q127 92 122.6 90',
        fringe: 'C118.6 85 119.4 78 118.6 72 C118 67.6 117 64 115 61 Q115.4 70 110 76 C102 73.4 96.6 67.6 94 60 Q93.4 68 88 73.6 C76.6 69 68.6 59.6 65.6 46.6 C63 58.6 57 68.6 48 75 Q43 69.4 43.4 61 C42 64 41.6 67.6 41.4 72 C40.6 78 41.4 85 37.4 90',
        under: 'Q33 92 28.4 90.6 C24.4 84 23 76 24 67',
        top: 'C24 42 47 25 80 25 C113 25 136 42 136 67',
        // like the braids: the side hair gathers into a bow and the curl hangs from it, over the hair; the gathered hair's outline stays behind his ears
        behind: '<g class="wig-cap">' + frBoth('<path fill="#d2b8f0" d="M34.2 41.4 C30 46.2 23.6 48.4 19 53.6 L25.6 62 L38 56 Z"/><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.5" d="M34.2 41.4 C30 46.2 23.6 48.4 19 53.6"/><path class="fr-mark" stroke="#9b7ac6" stroke-width="1.3" d="M37 44.4 Q33.4 46.2 30.6 48.4"/>') + '</g>',
        ties: frBoth('<g class="wig-tail">' + wigRinglet(15.2, 56.4, 10.4, 60.6, 6, '#d2b8f0', '#9b7ac6', '#f6edff') + '</g>' +
          '<g class="wig-cap"><path fill="#d2b8f0" d="M37 49.8 C31.4 49.8 26.4 49.4 22.2 50.5 L20 54.4 L25.6 62 C30 61.4 34.6 60 38 57.6 Z"/><path class="fr-mark" stroke="#9b7ac6" stroke-width="1.3" d="M38.4 54.6 Q32 55.8 26.6 58.6"/></g>' +
          wigBow(22, 57, 34, .84, '#fff6e4', '#e6c79c')),
        strands: 'M94 60 Q91.6 52 85.6 45 M81 63.6 Q74.6 55 72.6 45.6 M104 69 Q101.6 60 95.6 52 M56.4 63 Q58.6 57 59.4 50.6 M32.4 84 Q29.8 76 31 67 M127.6 84 Q130.2 76 129 67'
      })
    },
    {
      id: 'cloudwig', slot: 'hat', wig: true, snug: true, reach: 20, label: 'Cloud curls wig', icon: '2 8 156 98',
      lines: ['fluffier than a sheep', 'I lost a snack in here', 'boop my puffs'],
      // sky blue: nothing but round puffs, all over his head and along the fringe, with a little rainbow in it
      svg: wig('cloudwig', {
        bare: true, fill: '#a9d9f7', shade: '#64a5d4', light: '#f0faff', inside: '#5b93bf',
        over: 'M135 66 A10.4 10.4 0 0 1 135.6 84 A8.2 8.2 0 0 1 126 95.6',
        fringe: 'A6.6 6.6 0 0 1 121.4 84 A9 9 0 0 1 119.4 68 A8.8 8.8 0 0 1 103 64.6 A8 8 0 0 1 88 63 A8.6 8.6 0 0 1 72 63 A8 8 0 0 1 57 64.6 A8.8 8.8 0 0 1 40.6 68 A9 9 0 0 1 38.6 84 A6.6 6.6 0 0 1 34 95.6',
        under: 'A8.2 8.2 0 0 1 24.4 84 A10.4 10.4 0 0 1 25 66',
        top: 'C22 46 42 25 80 25 C118 25 138 46 135 66',
        shine: 'M39.6 52.6 Q40 47 44.6 44.4 M56.6 43.6 Q58.6 39.8 63 38.8 M74.6 41 Q77.4 37.6 82 37.6 M93.6 43 Q96 39.6 100 40',
        back: wigPuffs([[27, 92, 10.6], [18.6, 76.6, 12], [18, 57.6, 13], [26.4, 42, 13.2], [41.6, 31, 13], [60, 25.2, 12.6], [80, 23, 12.4]], '#a9d9f7', '#64a5d4', '#f0faff'),
        strands: 'M37 60 A7.6 7.6 0 0 0 50.4 54.6 A8 8 0 0 0 65.6 52.6 A8 8 0 0 0 81 52 A8 8 0 0 0 96 52.6 A7 7 0 0 0 104.6 57 M57 64.6 Q55.4 62.6 55.4 60 M72 63 Q70.6 60.8 70.8 58.4 M88 63 Q89.4 60.8 89.2 58.4 M103 64.6 Q104.6 62.6 104.4 60.4',
        ends: '<g class="wig-clip" transform="translate(112.4 52)"><path class="fr-mark" stroke="var(--pet-ink)" stroke-width="7.8" d="M-6.6 3.4 A6.6 6.6 0 0 1 6.6 3.4"/><path class="fr-mark" stroke="#ff9fb0" stroke-width="5.8" d="M-6.6 3.4 A6.6 6.6 0 0 1 6.6 3.4"/>' +
          '<path class="fr-mark" stroke="#ffe08a" stroke-width="2.2" d="M-6.6 3.4 A6.6 6.6 0 0 1 6.6 3.4"/><path class="fr-mark" stroke="#b9a3ec" stroke-width="1.6" d="M-4.6 3.4 A4.6 4.6 0 0 1 4.6 3.4"/>' +
          [1, -1].map(function (k) { return '<path class="fr-thin" fill="#fffdf8" transform="scale(' + k + ' 1)" d="M-10.6 6.8 a2.4 2.4 0 0 1 .6 -4.6 a3.2 3.2 0 0 1 5.8 .4 a2.2 2.2 0 0 1 .4 4.2 Z"/>'; }).join('') + '</g>'
      })
    }
  ];

  /**
   * The cosmetic packs shown in the Shop: themed sets of wardrobe items. Each item gets its pack's id as `pack`. Nothing is locked or sold yet.
   * A duo pack (build 778) holds two themes: `themes` lists each one's name, picture and items, and the pack's `items`
   * are all of them together.
   */
  root.WardrobePacks = [
    { id: 'cosynight', name: 'Cosy Night pack', emoji: '🧸', price: '€1.99', text: 'Robe, teddy and bear slippers', items: ['teddyfriend', 'bathrobe', 'toothbrush', 'fairylights', 'bearslippers'] },
    { id: 'teatime', name: 'Tea Time pack', emoji: '☕', price: '€1.99', text: 'Teacup, apron and a biscuit', items: ['teacup', 'apron', 'biscuit', 'lacecollar', 'balletflats'] },
    { id: 'royalball', name: 'Royal Ball pack', emoji: '👑', price: '€2.49', text: 'Tiara, gown and glass slippers', items: ['tiara', 'ballgown', 'masquerade', 'gemnecklace', 'glassslippers', 'pillbox'] },
    {
      id: 'knightwizard', name: 'Knights & Wizards pack', price: '€3.49', text: 'Armour for one, magic for the other',
      themes: [
        { name: 'Knights', emoji: '🛡️', items: ['knight', 'tabard', 'toysword', 'scabbard', 'sabatons'] },
        { name: 'Wizards', emoji: '🧙', items: ['wizardhat', 'starrobe', 'beard', 'wizardspecs', 'curlshoes'] }
      ]
    },
    {
      id: 'chocvanilla', name: 'Chocolate & Vanilla pack', price: '€3.49', text: 'Two flavours, one sweet tooth',
      themes: [
        { name: 'Chocolate', emoji: '🍫', items: ['bonbon', 'chocsmudge', 'cocoadress', 'chocbar', 'chocshoes'] },
        { name: 'Vanilla', emoji: '🍦', items: ['conehat', 'sprinklefreckles', 'vanilladress', 'icepop', 'waffleshoes'] }
      ]
    },
    {
      id: 'seventieseighties', name: '70s & 80s pack', price: '€3.49', text: 'Disco cane and flower power, then neon and aerobics',
      themes: [
        { name: '70s', emoji: '🪩', items: ['floppyhat', 'groovyshirt', 'peacecharm', 'cane', 'discoplatforms'] },
        { name: '80s', emoji: '📼', items: ['sweatband', 'windbreaker', 'neonshades', 'mixtape', 'legwarmers'] }
      ]
    },
    {
      id: 'gyaru', name: 'Gyaru pack', price: '€3.49', text: 'Tropical gal or kogal schoolgirl',
      themes: [
        { name: 'Tropical Gal', emoji: '🌺', items: ['hibiscus', 'leoparddress', 'galmakeup', 'decophone', 'galsandals'] },
        { name: 'Kogal', emoji: '🎒', items: ['snapclips', 'kogalvest', 'schooltie', 'schoolbag', 'photostrip', 'loosesocks'] }
      ]
    },
    {
      id: 'nineties', name: '90s pack', price: '€3.49', text: 'Grunge in flannel or preppy in plaid',
      themes: [
        { name: 'Grunge', emoji: '🎸', items: ['slouchbeanie', 'flannel', 'yoyo', 'discman', 'combatboots'] },
        { name: 'Preppy', emoji: '🎀', items: ['paddedband', 'plaiddress', 'minibackpack', 'featherpen', 'kneesocks'] }
      ]
    },
    {
      id: 'noughtiestens', name: '2000s & 2010s pack', price: '€3.49', text: 'Velour and a pocket pet, then a flower crown and boba',
      themes: [
        { name: 'Y2K', emoji: '💿', items: ['fuzzybucket', 'velour', 'tinytints', 'pocketpet', 'candyring', 'platforms', 'tattoochoker'] },
        { name: '2010s', emoji: '📱', items: ['flowercrown', 'galaxyhoodie', 'spinner', 'bubbletea', 'checkershoes'] }
      ]
    },
    {
      id: 'lostkingdom', name: 'Lost Kingdom pack', price: '€3.49', text: 'A maiden in a green cloak and a knight in dark steel',
      themes: [
        { name: 'Green Maiden', emoji: '🪶', items: ['maidencloak', 'emeraldcharm', 'homefeather', 'emberflask', 'travelboots'] },
        { name: 'Lost Knight', emoji: '⚔️', items: ['losthelm', 'lostplate', 'furmantle', 'greatsword', 'lostgreaves'] }
      ]
    },
    {
      id: 'dutch', name: 'Dutch Classics pack', price: '€3.49', text: 'Lace, stripes and tulips, or everything in orange',
      themes: [
        { name: 'Volendam', emoji: '🌷', items: ['volendamcap', 'volendamdress', 'coralbeads', 'tulips', 'delftclogs'] },
        { name: 'Orange Fever', emoji: '🦁', items: ['lionhat', 'orangesuit', 'flagcheeks', 'tompouce', 'orangetrainers'] }
      ]
    },
    {
      id: 'sushibar', name: 'Sushi Bar pack', price: '€3.49', text: 'Wrapped up as salmon sushi, or a bowl of ramen to go',
      themes: [
        { name: 'Nigiri', emoji: '🍣', items: ['salmonhat', 'riceoutfit', 'gingerbow', 'soyfish', 'geta'] },
        { name: 'Ramen', emoji: '🍜', items: ['ramenhat', 'happicoat', 'narutocheeks', 'chopsticks', 'gyozaslippers'] }
      ]
    },
    {
      id: 'underthesea', name: 'Under the Sea pack', price: '€3.49', text: 'A wobbly jellyfish and a mermaid with a shell handbag',
      themes: [
        { name: 'Jellyfish', emoji: '🪼', items: ['jellyhat', 'jellydress', 'bubblenecklace', 'bubblewand', 'pearlslippers'] },
        { name: 'Mermaid', emoji: '🐚', items: ['shellclip', 'scaledress', 'scalefreckles', 'shellbag', 'finshoes'] }
      ]
    }
  ];
  root.WardrobePacks.forEach(function (p) {
    if (!p.themes) return;
    p.emoji = p.themes[0].emoji;
    p.items = p.themes.reduce(function (all, t) { return all.concat(t.items); }, []);
  });
  root.WardrobePacks.forEach(function (p) {
    p.items.forEach(function (id) { root.Wardrobe.filter(function (w) { return w.id === id; })[0].pack = p.id; });
  });

  /**
   * Splits a pair of shoes into a left and a right group (by where each part sits), so each foot can step and tap
   * on its own (styles.css moves .shoe-l and .shoe-r with the pet's .foot-l and .foot-r).
   * @param {string} svg A feet item: one wrapper group whose children are the parts of both shoes.
   * @returns {string}
   */
  function splitShoes(svg) {
    var m = svg.match(/^(<g [^>]*>)([\s\S]*)<\/g>$/);
    if (!m) return svg;
    var sides = { l: '', r: '' }, depth = 0, start = 0, tag = /<(\/?)(\w+)[^>]*?(\/?)>/g, t;
    while ((t = tag.exec(m[2]))) {
      if (t[1]) depth--;
      if (depth === 0 && !t[1]) start = t.index;
      if (!t[1] && !t[3]) depth++;
      if (depth === 0) {
        var part = m[2].slice(start, tag.lastIndex);
        var x = part.match(/(?:cx="|d="M\s*)([\d.]+)/);
        sides[x && parseFloat(x[1]) < 80 ? 'l' : 'r'] += part;
      }
    }
    return m[1] + '<g class="shoe-l">' + sides.l + '</g><g class="shoe-r">' + sides.r + '</g></g>';
  }
  root.Wardrobe.forEach(function (w) { if (w.slot === 'feet') w.svg = splitShoes(w.svg); });

  /**
   * The same shoes seen from underneath, for the sitting pose (his soles show). Each draws one shoe around 0,0, toe up, about as big as
   * his own soles (17 x 19); `w.sole` holds the pair, placed where the soles are and tilted like them (styles.css shows it when seated).
   */
  var SOLE = 'M0 -8.4 C5.2 -8.4 7.8 -4.6 7.6 -.4 C7.4 2.6 5.8 4.2 5.8 6.2 C5.8 8.4 3.2 9.4 0 9.4 C-3.2 9.4 -5.8 8.4 -5.8 6.2 C-5.8 4.2 -7.4 2.6 -7.6 -.4 C-7.8 -4.6 -5.2 -8.4 0 -8.4 Z';   // a shoe's outline from below
  var SOLES = {
    boots: function () {
      var cuff = '';
      [-5, 0, 5].forEach(function (c) { cuff += '<circle cx="' + c + '" cy="-8.6" r="2.6"/>'; });
      return '<g class="ss-cuff">' + cuff + '</g>' +
        '<ellipse class="ss-boot" cx="0" cy="0" rx="8.3" ry="9.2"/><ellipse class="ss-boot-in" cx="0" cy="-.4" rx="5.6" ry="6.4"/>' +
        '<path class="ss-tread" d="M-3.4 -3.6 H3.4 M-4 -.6 H4 M-3.4 2.4 H3.4"/><path class="ss-tread" d="M-5 5.6 Q0 7.6 5 5.6"/>';
    },
    featherslides: function () {   // the gold underside with a worn tread; only a rim of the pink feathers shows round the toes
      var puff = '';
      [[-6, -7.4, 3], [-2.2, -9, 3.2], [2.2, -9, 3.2], [6, -7.4, 3]].forEach(function (c) { puff += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; });
      return '<g class="boa-edge">' + puff + '</g><g class="boa-puff">' + puff + '</g>' +
        '<path class="slide-sole" d="M0 -8.4 C5.2 -8.4 7.8 -4.6 7.6 -.4 C7.4 2.6 5.8 4.2 5.8 6.2 C5.8 8.4 3.2 9.4 0 9.4 C-3.2 9.4 -5.8 8.4 -5.8 6.2 C-5.8 4.2 -7.4 2.6 -7.6 -.4 C-7.8 -4.6 -5.2 -8.4 0 -8.4 Z"/>' +
        '<path class="ss-gold-in" d="M-4.8 -.6 C-4.8 -4.4 -2.6 -6.2 0 -6.2 C2.6 -6.2 4.8 -4.4 4.8 -.6 M-3.6 4.6 Q0 6.6 3.6 4.6"/>' +
        '<path class="ss-gold-in" d="M-2.8 -2.6 h5.6 M-3 .2 h6"/>' +
        '<path class="slide-gem" d="M0 2.6 l1.9 1.9 l-1.9 2 l-1.9 -2 Z"/>';
    },
    bunnyslippers: function () {
      var fluff = '';
      for (var i = 0; i < 14; i++) {
        var a = i * Math.PI * 2 / 14;
        fluff += '<circle cx="' + (Math.cos(a) * 7.4).toFixed(1) + '" cy="' + (Math.sin(a) * 8.3).toFixed(1) + '" r="2.3"/>';
      }
      return '<g class="bunny-fluff-edge">' + fluff + '</g><ellipse class="bunny-fluff" cx="0" cy="0" rx="7.4" ry="8.3"/><g class="bunny-fluff">' + fluff + '</g>' +
        '<ellipse class="bunny-nose" cx="0" cy="2.6" rx="3.4" ry="2.8"/>' +
        '<ellipse class="bunny-nose" cx="-4" cy="-2.2" rx="1.3" ry="1.7"/><ellipse class="bunny-nose" cx="-1.4" cy="-4.4" rx="1.3" ry="1.7"/>' +
        '<ellipse class="bunny-nose" cx="1.4" cy="-4.4" rx="1.3" ry="1.7"/><ellipse class="bunny-nose" cx="4" cy="-2.2" rx="1.3" ry="1.7"/>';
    },
    cowboyboots: function () {   // the sole with a stitched welt, the narrow arch and a chunky heel block with grooves
      return '<path class="cb-foot" d="M0 -10.4 C5.4 -9.4 7.4 -4.6 6.4 -.6 C5.8 1.6 5 3 5.2 4.6 C5.4 7.4 3 9.4 0 9.4 C-3 9.4 -5.4 7.4 -5.2 4.6 C-5 3 -5.8 1.6 -6.4 -.6 C-7.4 -4.6 -5.4 -9.4 0 -10.4 Z"/>' +
        '<path class="cb-stitch" d="M0 -8.4 C3.8 -7.6 5.2 -4.2 4.4 -.8 C3.8 1.2 3.2 2.6 3.4 4 M0 -8.4 C-3.8 -7.6 -5.2 -4.2 -4.4 -.8 C-3.8 1.2 -3.2 2.6 -3.4 4"/>' +
        '<path class="ss-tread" d="M-2.8 -4.6 h5.6 M-3.2 -2 h6.4"/>' +
        '<rect class="cb-heel" x="-4.9" y="3.8" width="9.8" height="5.8" rx="1.8"/>' +
        '<path class="cb-stitch" d="M-2.8 5.6 h5.6 M-2.8 7.6 h5.6"/>';
    },
    clogs: function () {   // the underside of a wooden clog: carved sole with wood grain, a raised heel block
      return '<path class="clog" d="M0 -9.6 C5.4 -9.6 8 -5 7.8 -.6 C7.6 2.6 5.8 4.2 5.8 6.4 C5.8 8.8 3.2 9.8 0 9.8 C-3.2 9.8 -5.8 8.8 -5.8 6.4 C-5.8 4.2 -7.6 2.6 -7.8 -.6 C-8 -5 -5.4 -9.6 0 -9.6 Z"/>' +
        '<path class="clog-inset" transform="scale(.8 .82)" d="M0 -9.6 C5.4 -9.6 8 -5 7.8 -.6 C7.6 2.6 5.8 4.2 5.8 6.4 C5.8 8.8 3.2 9.8 0 9.8 C-3.2 9.8 -5.8 8.8 -5.8 6.4 C-5.8 4.2 -7.6 2.6 -7.8 -.6 C-8 -5 -5.4 -9.6 0 -9.6 Z"/>' +
        '<path class="clog-grain" d="M-3.6 -6.4 q1.4 3.4 .2 7 M0 -7.2 q1.4 4.4 0 9 M3.6 -6.2 q-1.2 3.2 -.2 6.6"/>' +
        '<rect class="clog-sole" x="-4.9" y="3.2" width="9.8" height="6.4" rx="2.2"/>' +
        '<path class="clog-groove" d="M-2.8 5.2 h5.6 M-2.8 7.4 h5.6"/>';
    },
    clownshoes: function () {
      return '<ellipse class="clown-shoe" cx="0" cy="0" rx="10.8" ry="11"/><ellipse class="clown-sole" cx="0" cy="0.4" rx="9" ry="9.4"/>' +
        '<circle class="clown-dot" cx="-3.6" cy="-3.4" r="1.9"/><circle class="clown-dot" cx="3.8" cy="-1.4" r="1.7"/><circle class="clown-dot" cx="-1" cy="4.4" r="1.9"/>' +
        '<circle class="clown-pom" cx="0" cy="-10.6" r="2.4"/>';
    },
    sneakers: function () {   // white rubber with a red waffle panel, a pivot ring under the ball of the foot and a star on the heel
      return '<path class="sn-sole" d="' + SOLE + '"/>' +
        '<path class="ss-sn-in" transform="scale(.76 .8)" d="' + SOLE + '"/>' +
        '<path class="ss-sn-tread" d="M-4.6 -1 l1.5 -1.3 l1.5 1.3 l1.6 -1.3 l1.6 1.3 l1.5 -1.3 l1.5 1.3 M-4 1.4 l1.3 -1.2 l1.4 1.2 l1.3 -1.2 l1.3 1.2 l1.4 -1.2 l1.3 1.2"/>' +
        '<circle class="ss-sn-ring" cx="0" cy="-3.9" r="2.1"/><circle class="ss-sn-dot" cx="0" cy="-3.9" r=".7"/>' +
        '<path class="ss-sn-star" d="' + starPath(0, 5.3, 2.3, 1) + '"/>';
    },
    wellies: function () {   // the yellow boot round a dark rubber sole: chunky chevron lugs and a grooved heel block
      return '<path class="wl-boot" transform="scale(1.17 1.12)" d="' + SOLE + '"/>' +
        '<path class="ss-wl" transform="scale(.8)" d="' + SOLE + '"/>' +
        '<path class="ss-wl-lug" d="M-3.4 -3.6 L0 -5.4 L3.4 -3.6 M-3.8 -1.2 L0 -3 L3.8 -1.2 M-3.3 1.2 L0 -.6 L3.3 1.2"/>' +
        '<path class="ss-wl-heel" d="M-3.3 3.2 H3.3 Q4 5.2 3 6.6 H-3 Q-4 5.2 -3.3 3.2 Z"/>' +
        '<path class="ss-wl-groove" d="M-2 4.4 h4 M-1.8 5.6 h3.6"/>';
    },
    maryjanes: function () {   // a tan leather sole with stitching all round, the black shoe showing at the edge, and a heel with a little heart
      return '<path class="mj-shoe" transform="scale(1.06 1.04)" d="' + SOLE + '"/>' +
        '<path class="ss-mj" transform="scale(.86 .88)" d="' + SOLE + '"/>' +
        '<path class="ss-mj-stitch" transform="scale(.66 .7)" d="' + SOLE + '"/>' +
        '<path class="ss-mj-heel" d="M-4 3.2 Q0 2 4 3.2 Q4.8 6.4 3.4 7.8 Q0 8.8 -3.4 7.8 Q-4.8 6.4 -4 3.2 Z"/>' +
        '<path class="ss-mj-heart" d="M0 5 c-.8 -1.3 -2.8 -.5 -1.9 .9 l1.9 1.8 l1.9 -1.8 c.9 -1.4 -1.1 -2.2 -1.9 -.9 Z"/>';
    },
    rollerskates: function () {   // the white boot, a silver plate with two axles, four yellow wheels and the pink toe stop
      function wheel(x, y) {
        return '<path class="rs-wheel" d="M' + (x - 2) + ' ' + (y - 3) + ' h4 q1.2 0 1.2 1.2 v3.6 q0 1.2 -1.2 1.2 h-4 q-1.2 0 -1.2 -1.2 v-3.6 q0 -1.2 1.2 -1.2 Z"/>' +
          '<path class="ss-rs-shine" d="M' + (x - 1.4) + ' ' + (y - 1.6) + ' v2.6"/>';
      }
      return '<path class="rs-boot" d="' + SOLE + '"/>' +
        '<path class="ss-rs-axle" d="M-7 -3.6 H7 M-7 4.6 H7"/>' +
        wheel(-7.6, -3.6) + wheel(7.6, -3.6) + wheel(-7.2, 4.6) + wheel(7.2, 4.6) +
        '<path class="ss-rs-plate" d="M-2.6 -6.2 H2.6 Q3.6 -6.2 3.6 -5.2 V6.4 Q3.6 7.4 2.6 7.4 H-2.6 Q-3.6 7.4 -3.6 6.4 V-5.2 Q-3.6 -6.2 -2.6 -6.2 Z"/>' +
        '<circle class="ss-rs-bolt" cx="0" cy="-3.6" r="1"/><circle class="ss-rs-bolt" cx="0" cy="4.6" r="1"/>' +
        '<circle class="rs-stop" cx="0" cy="-8.4" r="2.5"/>';
    },
    socks: function () {   // a soft sock with a pink toe and heel and mint grip dots laid out like a paw print
      return '<ellipse class="sk-sock sk-line" cx="0" cy="0" rx="7.9" ry="9.3"/>' +
        '<path class="sk-toe" d="M-6.7 -5 Q0 -2.6 6.7 -5 C5.4 -10.6 -5.4 -10.6 -6.7 -5 Z"/>' +
        '<ellipse class="sk-toe" cx="0" cy="5.6" rx="3.9" ry="2.8"/>' +
        '<ellipse class="sk-grip" cx="0" cy="1.2" rx="2.5" ry="1.9"/>' +
        '<circle class="sk-grip" cx="-3.6" cy="-1.4" r="1.05"/><circle class="sk-grip" cx="-1.3" cy="-2.9" r="1.05"/>' +
        '<circle class="sk-grip" cx="1.3" cy="-2.9" r="1.05"/><circle class="sk-grip" cx="3.6" cy="-1.4" r="1.05"/>' +
        '<ellipse class="sk-edge" cx="0" cy="0" rx="7.9" ry="9.3"/>';
    },
    flippers: function () {   // the fin from below: a ribbed blade fanning up from the darker foot pocket and its heel strap
      return '<path class="fl-blade" d="M-4.4 2 C-4.6 -2.6 -9.8 -5.6 -8.4 -9.6 Q0 -12.8 8.4 -9.6 C9.8 -5.6 4.6 -2.6 4.4 2 Z"/>' +
        '<path class="fl-rib" d="M-2.2 .6 L-5.4 -8.6 M0 .6 V-10 M2.2 .6 L5.4 -8.6"/>' +
        '<path class="fl-pocket" d="M-5 1.4 Q0 -.4 5 1.4 C5.6 5 5.2 9.6 0 9.6 C-5.2 9.6 -5.6 5 -5 1.4 Z"/>' +
        '<path class="ss-fl-strap" d="M-4.6 5.4 Q0 7.2 4.6 5.4"/>' +
        '<path class="ss-fl-grip" d="M-2.4 2.6 h4.8 M-2 4 h4"/>';
    },
    bearslippers: function () {   // the brown slipper from below with cream paw pads
      return '<ellipse class="fr-part" fill="#c9905e" cx="0" cy="0" rx="8.2" ry="9.3"/>' +
        '<ellipse fill="#f3d2a8" cx="0" cy="2.8" rx="3.6" ry="3"/>' +
        '<ellipse fill="#f3d2a8" cx="-4" cy="-2.2" rx="1.4" ry="1.8"/><ellipse fill="#f3d2a8" cx="-1.4" cy="-4.6" rx="1.4" ry="1.8"/>' +
        '<ellipse fill="#f3d2a8" cx="1.4" cy="-4.6" rx="1.4" ry="1.8"/><ellipse fill="#f3d2a8" cx="4" cy="-2.2" rx="1.4" ry="1.8"/>';
    },
    balletflats: function () {   // a pink shoe round a soft tan sole with a small heel pad
      return '<path class="fr-part" fill="#f8a9c0" transform="scale(1.06 1.04)" d="' + SOLE + '"/>' +
        '<path fill="#f1d3b0" transform="scale(.84 .86)" d="' + SOLE + '"/>' +
        '<ellipse fill="#e3bd92" cx="0" cy="5" rx="3" ry="2.4"/>';
    },
    glassslippers: function () {   // clear blue glass with a white glint and a star on the heel
      return '<path class="fr-glass" fill="#e2f3fd" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#fff" stroke-width="1.4" d="M-4.6 -2 C-4.4 -4.6 -2.8 -6 -.6 -6.2"/>' +
        '<path fill="#fff" d="' + starPath(0, 4.6, 2.4, 1) + '"/>';
    },
    sabatons: function () {   // a silver plate with ribs and two gold rivets
      return '<path class="fr-part" fill="#cdd5e3" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#9eabc2" stroke-width="1.1" d="M-5 -3.6 Q0 -2 5 -3.6 M-5.4 0 Q0 1.6 5.4 0 M-4.4 3.6 Q0 5 4.4 3.6"/>' +
        '<circle class="fr-thin" fill="#ffd36b" cx="0" cy="-6" r="1.2"/><circle class="fr-thin" fill="#ffd36b" cx="0" cy="7" r="1.2"/>';
    },
    travelboots: function () {   // a brown leather sole with a stitched welt and a darker heel
      return '<path class="fr-part" fill="#b9825a" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#ecd3ad" stroke-width="1" stroke-dasharray="1.6 1.8" d="M-4.8 -1 C-4.8 -4.6 -2.6 -6.4 0 -6.4 C2.6 -6.4 4.8 -4.6 4.8 -1"/>' +
        '<rect class="fr-thin" fill="#8f6040" x="-3.9" y="3.4" width="7.8" height="4.8" rx="1.8"/>';
    },
    lostgreaves: function () {   // a dark steel plate with ribs and two brass rivets
      return '<path class="fr-part" fill="#7d8799" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#5c6577" stroke-width="1.1" d="M-5 -3.6 Q0 -2 5 -3.6 M-5.4 0 Q0 1.6 5.4 0 M-4.4 3.6 Q0 5 4.4 3.6"/>' +
        '<circle class="fr-thin" fill="#d9a441" cx="0" cy="-6" r="1.2"/><circle class="fr-thin" fill="#d9a441" cx="0" cy="7" r="1.2"/>';
    },
    geta: function () {   // the wooden sandal from below: a plank with two teeth across it and the knots of the red strap
      return '<path class="fr-part" fill="#d9a066" d="M-5.4 -9 H5.4 Q8 -9 8 -6.4 V6.8 Q8 9.4 5.4 9.4 H-5.4 Q-8 9.4 -8 6.8 V-6.4 Q-8 -9 -5.4 -9 Z"/>' +
        '<rect class="fr-thin" fill="#a8703f" x="-7" y="-4.4" width="14" height="3.8" rx="1"/><rect class="fr-thin" fill="#a8703f" x="-7" y="3" width="14" height="3.8" rx="1"/>' +
        '<circle class="fr-thin" fill="#e8545f" cx="0" cy="-6.6" r="1.2"/><circle class="fr-thin" fill="#e8545f" cx="-4.4" cy="1.2" r="1.2"/><circle class="fr-thin" fill="#e8545f" cx="4.4" cy="1.2" r="1.2"/>';
    },
    gyozaslippers: function () {   // the crispy side: toasted gold, darker in the middle, a pale rim of dough and three grill lines
      return '<path class="fr-part" fill="#fff0cf" d="M-7.6 2 C-8.6 -5 -4.6 -8.4 0 -8.4 C4.6 -8.4 8.6 -5 7.6 2 C7 7 4 8.6 0 8.6 C-4 8.6 -7 7 -7.6 2 Z"/>' +
        '<path fill="#e9a94e" d="M-5.6 1.6 C-6.4 -3.8 -3.4 -6.2 0 -6.2 C3.4 -6.2 6.4 -3.8 5.6 1.6 C5 5.4 3 6.6 0 6.6 C-3 6.6 -5 5.4 -5.6 1.6 Z"/>' +
        '<path class="fr-mark" stroke="#c27f33" stroke-width="1.3" d="M-3 -2.6 H3 M-3.6 .4 H3.6 M-2.8 3.4 H2.8"/>';
    },
    pearlslippers: function () {   // a lilac sole with a shell pressed into it and a pearl at the heel
      return '<path class="fr-part" fill="#fdf6ff" transform="scale(1.06 1.04)" d="' + SOLE + '"/><path fill="#e3d4fb" transform="scale(.82 .85)" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#b79be8" stroke-width="1.1" d="M0 0 V-6 M-.8 0 L-3.4 -4.8 M.8 0 L3.4 -4.8 M-4.6 -2.6 Q0 -9 4.6 -2.6"/>' +
        '<circle class="fr-thin" fill="#fffdfa" cx="0" cy="4.6" r="2.1"/>';
    },
    finshoes: function () {   // a mint sole with rows of scales
      return '<path class="fr-part" fill="#7fdccf" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#3f9fa3" stroke-width="1.1" d="M-5.4 -4 a1.8 1.8 0 0 0 3.6 0 a1.8 1.8 0 0 0 3.6 0 a1.8 1.8 0 0 0 3.6 0 M-3.6 -.4 a1.8 1.8 0 0 0 3.6 0 a1.8 1.8 0 0 0 3.6 0"/>' +
        '<path class="fr-thin" fill="#cdbdf8" d="M-3.4 4 Q0 2.4 3.4 4 L2.6 7.4 Q0 6 -2.6 7.4 Z"/>';
    },
    delftclogs: function () {   // the white clog from below: a Delft blue flower under the toes and a blue rim, with a raised heel block
      var petals = '';
      for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * Math.PI * 2 / 5; petals += '<circle fill="#5b8bd8" cx="' + (Math.cos(a) * 2.3).toFixed(1) + '" cy="' + (-3 + Math.sin(a) * 2.3).toFixed(1) + '" r="1.8"/>'; }
      return '<path class="fr-part" fill="#fffdf6" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#3f6fbf" stroke-width="1" transform="scale(.8 .84)" d="' + SOLE + '"/>' + petals + '<circle fill="#fffdf6" cx="0" cy="-3" r="1.2"/>' +
        '<rect class="fr-thin" fill="#dbe6f6" x="-4" y="3.2" width="8" height="5" rx="1.8"/>';
    },
    orangetrainers: function () {   // a white rubber sole with an orange tread and a red, white and blue heel
      return '<path class="fr-part" fill="#fffdf6" transform="scale(1.06 1.04)" d="' + SOLE + '"/>' +
        '<path fill="#ff9433" transform="scale(.78 .82)" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#fffdf6" stroke-width="1.2" d="M-4.2 -3.6 l2.1 -1.6 l2.1 1.6 l2.1 -1.6 l2.1 1.6 M-4.2 -.6 l2.1 -1.6 l2.1 1.6 l2.1 -1.6 l2.1 1.6"/>' +
        '<path class="fr-mark" stroke="#e8545f" stroke-width="1.5" d="M-3 3.2 H3"/><path class="fr-mark" stroke="#fffdf6" stroke-width="1.5" d="M-3 4.8 H3"/><path class="fr-mark" stroke="#4f7fc9" stroke-width="1.5" d="M-3 6.4 H3"/>';
    },
    curlshoes: function () {   // a blue sole with a gold star and the bell peeking over the toe
      return '<circle class="fr-thin" fill="#ffd36b" cx="0" cy="-9.4" r="2.2"/>' +
        '<path class="fr-part" fill="#6f8fe0" d="' + SOLE + '"/>' +
        '<path fill="#ffe9a6" d="' + starPath(0, -1, 3, 1.3) + '"/>' +
        '<ellipse fill="#5676cc" cx="0" cy="5.6" rx="3" ry="2.2"/>';
    },
    chocshoes: function () {   // a chocolate sole stamped like a chocolate bar
      return '<path class="fr-part" fill="#8a5638" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#6b4029" stroke-width="1.1" d="M0 -6.4 V7.4 M-5.6 -2 H5.6 M-5 3 H5"/>';
    },
    loosesocks: function () {   // a tan leather sole with a darker heel, the white sock bulging out round it
      return '<ellipse class="fr-part" fill="#fffaf2" cx="0" cy="-1" rx="9" ry="8"/>' +
        '<path class="fr-part" fill="#c79a6b" d="' + SOLE + '"/>' +
        '<path fill="#8a5638" d="M-4 3.2 Q0 2 4 3.2 Q4.8 6.4 3.4 7.8 Q0 8.8 -3.4 7.8 Q-4.8 6.4 -4 3.2 Z"/>';
    },
    galsandals: function () {   // the chunky white platform from below with a pink stripe round it
      return '<path class="fr-part" fill="#ff8fc0" transform="scale(1.08 1.04)" d="' + SOLE + '"/>' +
        '<path class="fr-part" fill="#fffaf2" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#e6ddd0" stroke-width="1.3" d="M-4 -3 H4 M-4.4 0 H4.4 M-4 3 H4"/>';
    },
    kneesocks: function () {   // a burgundy loafer's leather sole with a darker heel
      return '<path class="fr-part" fill="#8a2f3a" transform="scale(1.06 1.04)" d="' + SOLE + '"/>' +
        '<path class="fr-part" fill="#c79a6b" d="' + SOLE + '"/>' +
        '<path fill="#8a5638" d="M-4 3.2 Q0 2 4 3.2 Q4.8 6.4 3.4 7.8 Q0 8.8 -3.4 7.8 Q-4.8 6.4 -4 3.2 Z"/>';
    },
    discoplatforms: function () {   // the tall gold glitter platform from below, with a rim of the pink shoe round the toes
      return '<path class="fr-part" fill="#f58fbd" transform="scale(1.1 1.06)" d="' + SOLE + '"/>' +
        '<path class="fr-part" fill="#f0c14b" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#fff6cf" stroke-width="1.5" d="M-3.4 -4.4 h.1 M2.6 -2.6 h.1 M-1 1 h.1 M3.4 3.6 h.1 M-3.6 5 h.1"/>';
    },
    platforms: function () {   // a thick white sole with pink and blue tread bars and a lilac heel
      return '<path class="fr-part" fill="#fffaf2" transform="scale(1.08 1.05)" d="' + SOLE + '"/>' +
        '<path class="fr-mark" stroke="#ff8fc0" stroke-width="1.5" d="M-4 -4.6 H4 M-4.4 -.2 H4.4"/>' +
        '<path class="fr-mark" stroke="#8fd0f2" stroke-width="1.5" d="M-4.4 -2.4 H4.4"/>' +
        '<ellipse fill="#cdb7f7" cx="0" cy="5.4" rx="3.4" ry="2.5"/>';
    },
    waffleshoes: function () {   // a waffle from below
      return '<clipPath id="waffleSoleClip"><path d="' + SOLE + '"/></clipPath><path fill="#f0c27a" d="' + SOLE + '"/>' +
        '<path class="fr-mark" clip-path="url(#waffleSoleClip)" stroke="#cf9a4e" stroke-width="1.1" d="M-4 -10 V10 M0 -10 V10 M4 -10 V10 M-9 -5 H9 M-9 -1 H9 M-9 3 H9 M-9 7 H9"/>' +
        '<path class="fr-mark" stroke="var(--pet-ink)" stroke-width="1.5" d="' + SOLE + '"/>';
    }
  };
  root.Wardrobe.forEach(function (w) {
    if (w.slot !== 'feet' || !SOLES[w.id]) return;
    w.sole = [54, 106].map(function (x, i) {
      return '<g transform="translate(' + x + ' 137.5) rotate(' + (i ? 12 : -12) + ') scale(1.265)">' + SOLES[w.id]() + '</g>';
    }).join('');
  });
})(typeof self !== 'undefined' ? self : globalThis);
