const { picture, front, places, GROUND } = (() => {
  // Paints a color that is computed for each point, as rows of gradients.
  const shade = (c, x, y, w, h, colorAt, samples = 12000) => {
    const step = Math.max(Math.sqrt(w * h / samples), 0.5), cols = Math.ceil(w / step) + 4, rows = Math.ceil(h / step) + 4;
    const left = x - 2 * step, top = y - 2 * step, hex = Array.from({ length: 256 }, (_, n) => (n + 256).toString(16).slice(1));
    const part = v => hex[v > 0 ? v < 1 ? v * 255 + 0.5 | 0 : 255 : 0];
    // A blur ignores the transform, so it needs the scale.
    const m = c.getTransform(), zoom = Math.hypot(m.c, m.d);
    c.layer({ filter: "blur(" + step * 0.45 * zoom + "px)" }, () => {
      for (let j = 0; j < rows; j++) {
        const row = [];
        for (let i = 0; i <= cols; i++) {
          const p = colorAt(left + i * step, top + (j + 0.5) * step);
          row.push("#" + part(p[0]) + part(p[1]) + part(p[2]));
        }
        // A gradient holds 64 stops.
        for (let from = 0; from < cols; from += 63) {
          const n = Math.min(63, cols - from), start = left + from * step, g = c.createLinearGradient(start, 0, start + n * step, 0);
          for (let i = 0; i <= n; i++) g.addColorStop(i / n, row[from + i]);
          c.fillStyle = g;
          c.fillRect(start, top + j * step, n * step + 1, step + 1);
        }
      }
    });
  };
  // For art that has no front or places of its own.
  const front = () => {}, places = () => [];
  const art = (() => {
// after. : the top card of a thick printed deck, shot so close that its colour floods the frame.
// COMPOSITION: top card tilted, bleeding off the frame; two cards slide out under it as tabs ("Autre carte", "Autre jeu"),
// more of the fan shows beside them, then the night table, where the 28 creatures lie as a tidy tray of stickers.
// LIGHT: one soft lamp, upper left. Each card drops a tight contact shadow and one wide soft one, down and to the right.
// LETTERING: black expanded grotesque, tracked tight, stacked solid like a boxing poster, sized to its box word by word.
// CREATURE: a vinyl sticker, warm-white kiss-cut edge with real thickness, leaning in from the corner, eyeing the question.
// 5 TELLS: triplex board (cream / colour ply / cream) at each cut edge; ink pressed in, with a lit lower lip; spot gloss
// crossing the letters; paper tooth in the flat colour; the sticker's rim, lit above and shaded below.
const GROUND = "#15121C";
const INK = "#17141C", CREAM = "#FAF7F2";
const L = "#D5F875", P = "#FF91B6", O = "#FF926B", M = "#8BE1C5", Y = "#FFD568", B = "#758BFF", V = "#BEA1FF";
const PLY = { [L]: "#A6C944", [P]: "#D9608A", [O]: "#D9663F", [M]: "#52B596", [Y]: "#DBA636", [B]: "#4A5FD6", [V]: "#8F6EDB" };
const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const burst = (n, R, r) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r : R; d += (i ? "L" : "M") + (100 + q * Math.cos(a)).toFixed(1) + " " + (100 + q * Math.sin(a)).toFixed(1); } return d + "z"; };
const F = (size, weight = 900, wide = "expanded ") => `${weight} ${wide}${size}px system-ui`;
const W5 = "rgba(255,255,255,0.5)", K2 = "rgba(23,20,28,0.22)";

// col: the card. rot: lean. parts: [outline, color]. more: [path, fill, stroke, width]. wire: a thin part that also gets an edge.
// face: 2 eyes [x, y, rx, ry, look x, look y, lid], then the mouth [kind, x, y, scale].
const ZOO = {
  tod: { col: P, rot: -5, parts: [["M42 24h116a28 28 0 0 1 28 28v66a28 28 0 0 1-28 28h-56l-40 38 6-38H42a28 28 0 0 1-28-28V52a28 28 0 0 1 28-28z", P]], face: [[72, 74, 21, 24, .7, .2, .28], [126, 74, 21, 24, .7, .2, 0], ["smirk", 100, 118, 1.1]] },
  coin: { col: Y, rot: 6, parts: [[circ(100, 100, 88), Y]], more: [[circ(100, 100, 71), 0, "rgba(23,20,28,0.2)", 6]], face: [[74, 84, 18, 22, -.8, .1, 0], [122, 84, 18, 22, -.8, .1, .35], ["flat", 98, 128, 1]] },
  bottle: { col: M, rot: 18, parts: [["M84 8h32a5 5 0 0 1 5 5v34c0 16 27 24 27 52v80a15 15 0 0 1-15 15H67a15 15 0 0 1-15-15V99c0-28 27-36 27-52V13a5 5 0 0 1 5-5z", M]], more: [["M79 26h42v14H79z", INK]], face: [[82, 114, 16, 20, .4, -.6, 0], [118, 114, 16, 20, .4, -.6, 0], ["o", 100, 150, .9]] },
  wyr: { col: B, rot: 0, parts: [["M30 34l74-12a12 12 0 0 1 14 10l16 104a12 12 0 0 1-10 14l-74 12a12 12 0 0 1-14-10L20 48a12 12 0 0 1 10-14z", O], ["M104 46l74 11a12 12 0 0 1 10 14l-15 104a12 12 0 0 1-14 10l-74-11a12 12 0 0 1-10-14L90 56a12 12 0 0 1 14-10z", B]], more: [["M43 76a13 16 0 1 0 26 0a13 16 0 1 0-26 0z", "#fff"], [circ(53, 78, 8.5), INK], ["M44 118q12-10 26-4", 0, INK, 6]], face: [[118, 104, 16, 20, -.8, 0, .3], [154, 109, 16, 20, -.8, 0, .3], ["zig", 130, 144, .85]] },
  who: { col: L, rot: -10, parts: [["M56 92h92a24 24 0 0 1 24 24v44a32 32 0 0 1-32 32H70a34 34 0 0 1-34-34v-46a20 20 0 0 1 20-20zM58 6h0a21 21 0 0 1 21 21v84H37V27A21 21 0 0 1 58 6z", L]], more: [["M92 94v22M118 94v22M144 95v21", 0, "rgba(23,20,28,0.25)", 6]], face: [[82, 142, 16, 18, 0, -.8, 0], [122, 142, 16, 18, 0, -.8, 0], ["smirk", 102, 172, .8]] },
  price: { col: M, rot: -9, parts: [["M20 46h160a14 14 0 0 1 14 14v84a14 14 0 0 1-14 14H20a14 14 0 0 1-14-14V60a14 14 0 0 1 14-14z", M]], more: [["M24 62h14M162 62h14M24 142h14M162 142h14", 0, INK, 7], [circ(100, 102, 47), "rgba(255,255,255,0.38)"]], face: [[82, 92, 14, 17, .9, .1, .4], [118, 92, 14, 17, .9, .1, .4], ["grin", 100, 122, .7]] },
  never: { col: O, rot: 7, wire: "M118 38l14-34 30-1", parts: [["M40 36h120a8 8 0 0 1 8 9l-17 136a14 14 0 0 1-14 12H63a14 14 0 0 1-14-12L32 45a8 8 0 0 1 8-9z", O]], more: [["M34 58h132l-3 22H37z", "rgba(255,255,255,0.55)"]], face: [[78, 112, 18, 20, 0, .6, 0], [122, 112, 18, 20, 0, .6, 0], ["zig", 100, 152, 1]] },
  lie: { col: V, rot: 0, parts: [["M120 92h66a13 13 0 0 1 0 26h-66z", V], [circ(84, 100, 76), V]], face: [[62, 80, 19, 22, .9, -.2, .3], [110, 76, 19, 22, .9, -.2, 0], ["smirk", 84, 142, 1]] },
  duel: { col: O, rot: 4, parts: [["M126 4L30 108h50l-18 88 110-118h-58z", O]], face: [[88, 84, 15, 18, -.6, .3, .35], [124, 84, 15, 18, .6, .3, .35], ["grin", 100, 116, .72]] },
  flag: { col: P, rot: -3, parts: [["M22 10h18v184H22z", INK], ["M40 20c44-22 76 22 148-4v108c-72 24-104-20-148 4z", P]], face: [[92, 62, 17, 21, .5, .3, 0], [136, 66, 17, 21, .5, .3, .35], ["flat", 114, 102, .95]] },
  rank: { col: B, rot: 0, parts: [["M8 116a8 8 0 0 1 8-8h48V44a8 8 0 0 1 8-8h56a8 8 0 0 1 8 8v36h48a8 8 0 0 1 8 8v98a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z", B]], more: [["M64 108v86M136 80v114", 0, K2, 6]], face: [[84, 76, 14, 18, -.7, .5, 0], [116, 76, 14, 18, -.7, .5, 0], ["smirk", 100, 112, .8]] },
  story: { col: Y, rot: -6, parts: [["M18 34h54l20 22h88a12 12 0 0 1 12 12v106a14 14 0 0 1-14 14H22a14 14 0 0 1-14-14V44a10 10 0 0 1 10-10z", Y]], more: [["M34 50h122v24H34z", "#fff"], ["M0 69h200v8H0z", "rgba(23,20,28,0.15)"], ["M8 74h184v100a14 14 0 0 1-14 14H22a14 14 0 0 1-14-14z", Y]], face: [[78, 112, 18, 21, .2, -.8, 0], [124, 112, 18, 21, .2, -.8, .3], ["o", 100, 154, .9]] },
  dark: { col: P, rot: 0, parts: [["M106 4c10 38 64 58 64 116a70 72 0 0 1-140 2c0-32 18-50 28-70 7 14 14 20 24 22 0-26 6-50 24-70z", P]], more: [["M104 104c6 18 34 30 34 56a36 34 0 0 1-72 0c0-22 26-32 38-56z", "rgba(255,213,104,0.75)"]], face: [[80, 118, 17, 20, .5, .2, .45], [124, 118, 17, 20, .5, .2, .45], ["smirk", 102, 158, 1]] },
  five: { col: L, rot: 8, parts: [["M82 4h36a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5h-6v14H88V28h-6a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z", L], [circ(100, 116, 78), L]], more: [[circ(100, 116, 62), W5], ["M100 112v-46", 0, O, 7]], face: [[78, 110, 17, 21, 0, 0, 0], [122, 110, 17, 21, 0, 0, 0], ["zig", 100, 152, .9]] },
  impostor: { col: V, rot: -4, parts: [["M40 90h120v68a34 34 0 0 1-34 34H74a34 34 0 0 1-34-34z", V], ["M12 78h176a10 10 0 0 1 0 20H12a10 10 0 0 1 0-20z", INK], ["M50 80c2-48 14-70 32-64 12 5 24 5 36 0 18-6 30 16 32 64z", INK]], more: [["M50 64h100l1 14H49z", P]], face: [[80, 122, 17, 18, .8, 0, .3], [124, 122, 17, 18, .8, 0, .3], ["flat", 102, 160, .9]] },
  court: { col: Y, rot: 0, parts: [[circ(48, 66, 32) + circ(100, 42, 38) + circ(152, 66, 32) + circ(34, 118, 26) + circ(166, 118, 26) + circ(38, 160, 24) + circ(162, 160, 24), CREAM], ["M50 92a50 46 0 0 1 100 0v48a50 50 0 0 1-100 0z", Y]], face: [[80, 104, 16, 19, 0, .5, .35], [120, 104, 16, 19, 0, .5, .35], ["flat", 100, 148, 1]] },
  deep: { col: B, rot: 0, parts: [["M100 6c34 48 68 78 68 120a68 68 0 0 1-136 0c0-42 34-72 68-120z", B]], face: [[78, 122, 17, 20, 0, -.6, .25], [122, 122, 17, 20, 0, -.6, .25], ["smirk", 100, 160, .8]] },
  chaos: { col: L, rot: 0, parts: [[circ(100, 104, 84), "#CFCBDA"]], disco: 1, face: [[74, 92, 22, 25, .7, -.3, 0], [128, 92, 22, 25, -.7, .3, 0], ["tongue", 100, 140, 1.1]] },
  hot: { col: O, rot: 0, parts: [[burst(11, 96, 70), O]], face: [[76, 88, 18, 21, .3, .5, .4], [124, 88, 18, 21, .3, .5, .4], ["grin", 100, 122, 1]] },
  yesno: { col: M, rot: -12, parts: [["M58 46h42v108H58a54 54 0 0 1 0-108z", M], ["M100 46h42a54 54 0 0 1 0 108h-42z", O]], face: [[66, 94, 17, 20, 0, 0, 0], [134, 94, 17, 20, 0, 0, .5], ["flat", 100, 128, 1.1]] },
  clash: { col: O, rot: 0, parts: [["M20 22h86a16 16 0 0 1 16 16v58a16 16 0 0 1-16 16H62l-26 26 3-26H20A16 16 0 0 1 4 96V38a16 16 0 0 1 16-16z", B], ["M94 78h86a16 16 0 0 1 16 16v60a16 16 0 0 1-16 16h-18l4 26-28-26H94a16 16 0 0 1-16-16V94a16 16 0 0 1 16-16z", O]], more: [["M30 58a12 14 0 1 0 24 0a12 14 0 1 0-24 0zM62 58a12 14 0 1 0 24 0a12 14 0 1 0-24 0z", "#fff"], [circ(47, 62, 7.5) + circ(79, 62, 7.5), INK], ["M28 42l24 9M88 42l-24 9", 0, INK, 7]], face: [[120, 112, 14, 17, -.8, -.4, .3], [156, 112, 14, 17, -.8, -.4, .3], ["grin", 138, 140, .75]] },
  anon: { col: V, rot: -5, parts: [["M22 46h156a14 14 0 0 1 14 14v100a14 14 0 0 1-14 14H22a14 14 0 0 1-14-14V60a14 14 0 0 1 14-14z", V]], more: [["M14 50h172l-78 58a14 14 0 0 1-16 0z", "rgba(255,255,255,0.45)"], ["M12 54l80 56a14 14 0 0 0 16 0l80-56", 0, "rgba(23,20,28,0.3)", 6], ["M40 98q60-16 120 0v24q-22 22-46 0-14-8-28 0-24 22-46 0z", INK]], face: [[68, 112, 14, 11, .8, 0, 0], [132, 112, 14, 11, .8, 0, 0], ["smirk", 100, 150, .8]] },
  guess: { col: V, rot: 0, parts: [["M100 190C36 142 8 110 8 70a48 48 0 0 1 92-20 48 48 0 0 1 92 20c0 40-28 72-92 120z", V]], face: [[74, 82, 18, 21, .3, -.7, 0], [126, 82, 18, 21, .3, -.7, 0], ["smirk", 100, 126, 1]] },
  fill: { col: L, rot: 14, parts: [["M54 34V22A18 18 0 0 1 72 4h56a18 18 0 0 1 18 18v12z", P], ["M54 34h92v104l-46 58-46-58z", M]], more: [["M54 34h92v12H54z", W5], ["M84 176l16 20 16-20q-16-10-32 0z", INK]], face: [[80, 82, 17, 20, .3, .6, 0], [120, 82, 17, 20, .3, .6, .35], ["grin", 100, 114, .85]] },
  point: { col: O, rot: -6, parts: [[circ(100, 100, 92), O]], more: [[circ(100, 100, 70), 0, "rgba(255,255,255,0.75)", 13], ["M100 2v24M100 174v24M2 100h24M174 100h24", 0, INK, 9]], face: [[78, 92, 18, 22, 0, .1, .3], [122, 92, 18, 22, 0, .1, .3], ["smirk", 100, 132, .9]] },
  move: { col: M, rot: 8, parts: [["M62 150h24v34a10 10 0 0 1-10 10H50a8 8 0 0 1 0-16h12zM114 150h24v22l22-8a8 8 0 0 1 6 15l-34 13a14 14 0 0 1-18-13z", P], ["M58 34h84a30 30 0 0 1 30 30v62a30 30 0 0 1-30 30H58a30 30 0 0 1-30-30V64a30 30 0 0 1 30-30z", M]], face: [[76, 86, 19, 23, .5, -.4, 0], [124, 86, 19, 23, .5, -.4, 0], ["grin", 100, 124, 1]] },
  judge: { col: Y, rot: -6, parts: [[circ(14, 52, 13) + circ(100, 24, 14) + circ(186, 52, 13), P], ["M14 58l42 36 44-66 44 66 42-36-16 108a14 14 0 0 1-14 12H44a14 14 0 0 1-14-12z", Y]], more: [["M32 156h136l-2 14H34z", "rgba(255,255,255,0.6)"]], face: [[78, 112, 17, 20, 0, -.6, .3], [122, 112, 17, 20, 0, -.6, .3], ["smirk", 100, 142, .85]] },
  bazar: { col: O, rot: 8, parts: [["M88 26h24v30H88z", O], [circ(100, 118, 72), O]], more: [["M100 28c0-20 22-26 36-18", 0, INK, 7], ["M100 28c0-20 22-26 36-18", 0, Y, 3]], face: [[78, 110, 18, 21, .3, .5, 0], [122, 110, 18, 21, .3, .5, .35], ["grin", 100, 142, .95]] }
};
const WORD = "M33.8 82.8Q38 82.8 41.9 82.2Q45.9 81.6 49.2 80.5Q52.5 79.4 55 78Q57.4 76.5 58.7 74.8L60.7 82H82.5V45.2Q82.5 36.3 78 30.8Q73.5 25.2 64.7 22.6Q56 19.9 43.1 19.9Q37 19.9 30.9 20.8Q24.8 21.6 19.4 23.2Q14.1 24.8 10.1 27.3Q6.2 29.9 4.4 33.4L28.8 42.2Q30 40.1 32.2 38.8Q34.5 37.5 37.4 36.9Q40.3 36.4 43.3 36.4Q47.5 36.4 50.6 37.1Q53.7 37.8 55.3 39.3Q57 40.8 57 43.3V44.2H34.7Q26.9 44.2 21 45.4Q15.1 46.5 11.1 48.8Q7.2 51.1 5.3 54.6Q3.3 58.2 3.3 63.1Q3.3 68.4 5.3 72.1Q7.3 75.9 11.2 78.2Q15.1 80.6 20.8 81.7Q26.4 82.8 33.8 82.8ZM38.9 67.3Q36.6 67.3 34.7 67.1Q32.9 66.8 31.6 66.2Q30.3 65.7 29.7 64.7Q29 63.8 29 62.3Q29 60.8 29.6 59.8Q30.2 58.8 31.4 58.3Q32.6 57.8 34.5 57.6Q36.5 57.4 39.1 57.4H56.5V61.7Q55 63.3 52.2 64.6Q49.4 65.9 45.9 66.6Q42.4 67.3 38.9 67.3ZM103.6 82H129.1V37.6H148.4V20.6H129.1V20.2Q129.1 17.4 132.4 16.6Q135.7 15.8 146.3 15.8H148.3V-0.3H146.5Q125.1 -0.3 114.4 4.1Q103.6 8.6 103.6 20.1V20.6H88.3V37.6H103.6ZM195.7 82.9Q205 82.9 213.5 81.1V64.9Q208.7 66.6 204.1 66.6Q199.9 66.6 197.5 65.2Q195.2 63.8 195.2 59V37.6H217.3V20.6H195.2V5.9H169.7V20.6H152.5V37.6H169.7V64.7Q169.7 74.7 177.4 78.8Q185.2 82.9 195.7 82.9ZM263.6 82.7V67Q256.2 67 251.5 64Q246.7 61.2 246.7 51.5Q246.7 41.9 251.4 38.7Q256 35.5 263 35.5Q270.2 35.5 274.3 38.1Q276.7 39.9 277.8 43.7H244.5V58.6H302.9Q303.5 55.5 303.5 51.5Q303.5 37.3 293.7 28.6Q283.8 19.9 263 19.9Q242.9 19.9 232.7 28.3Q222.4 36.7 222.4 51.5Q222.4 66.2 232.8 74.5Q243 82.7 263.6 82.7ZM263.6 67V82.7Q274.9 82.7 281.2 81.3Q287.4 80 292.9 77.2Q298.3 74.5 300.2 70L278.2 61.8Q276.4 63.7 274.8 64.8Q273.1 65.9 270.6 66.5Q268.1 67 263.6 67ZM360.6 52.4H386.1Q386.1 35.5 379.9 27.8Q373.7 20.1 358.7 20.1Q344.2 20.1 335.4 27.2Q326.6 34.3 326.6 42.8L336.3 49.3Q336.3 44.3 340 40.7Q343.7 37.1 349.5 37.1Q354.4 37.1 357.5 40Q360.6 42.9 360.6 52.4ZM311 82H336.4V30.6L330.8 20.6H311Z";

// The brand: its word, whose full stop is a lime eye looking up to the right. (x, y) is the top left, k the width.
function brand(c, x, y, k, ink) {
  const s = k / 420;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = ink; c.fill(new Path2D(WORD));
  c.fillStyle = L; c.beginPath(); c.arc(405, 68, 15, 0, 7); c.fill();
  if (ink === INK) { c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); }
  c.fillStyle = INK; c.beginPath(); c.arc(410, 64, 7, 0, 7); c.fill();
  c.restore();
}

// A thick card, placed by its lower right corner. on() draws in the card's own plane, origin at that corner.
function card(c, x, y, deg, col, t, r, on) {
  const W = 900, H = 900;
  const slab = (dy) => { c.beginPath(); c.roundRect(-W, -H + dy, W, H, r); };
  c.save(); c.translate(x, y); c.rotate(deg * Math.PI / 180);
  c.save(); c.shadowColor = "rgba(12,8,20,0.40)"; c.shadowBlur = t * 4.5; c.shadowOffsetX = t * .8; c.shadowOffsetY = t * 2;
  c.fillStyle = "#BDB5A8"; slab(t); c.fill(); c.restore();
  c.save(); c.shadowColor = "rgba(12,8,20,0.55)"; c.shadowBlur = t * .8; c.shadowOffsetY = t * .35;
  c.fillStyle = "#CFC7BA"; slab(t); c.fill(); c.restore();
  c.fillStyle = PLY[col]; slab(t * .74); c.fill();
  c.fillStyle = "#F6F1E9"; slab(t * .42); c.fill();
  c.fillStyle = col; slab(0); c.fill();
  c.save(); slab(0); c.clip();
  c.strokeStyle = "rgba(255,255,255,0.65)"; c.lineWidth = 1.2; slab(-.1); c.stroke();
  if (on) on();
  c.restore(); c.restore();
}

// Paper tooth and the fall of the lamp over the top card, in frame coordinates.
function stock(c, w, h) {
  const g = c.createRadialGradient(w * .2, h * .05, 0, w * .2, h * .05, Math.hypot(w, h));
  g.addColorStop(0, "rgba(255,255,255,0.16)"); g.addColorStop(.45, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(23,20,28,0.10)");
  c.fillStyle = g; c.fillRect(-14, -14, w + 28, h + 28);
  c.seed(7);
  for (const ink of ["rgba(23,20,28,0.085)", "rgba(255,255,255,0.22)"]) {
    c.beginPath();
    for (let i = Math.min(1300, w * h / 60); i > 0; i--) c.rect(c.random() * (w + 24) - 12, c.random() * h, .35 + c.random() * .7, .35 + c.random() * .4);
    c.fillStyle = ink; c.fill();
  }
}

// Words with French punctuation kept on the word before it.
function words(q) {
  const out = [];
  for (const p of String(q).trim().split(/\s+/)) {
    if (out.length && (/^[?!:;»…]+$/.test(p) || out[out.length - 1] === "«")) out[out.length - 1] += "\u00a0" + p; else out.push(p);
  }
  return out;
}
// The largest size at which the text, stacked solid, fits in height H. room(y0, y1) is the width free there.
function fit(c, q, H, room, max, min, wide) {
  const ws = words(q), lead = 1.08;
  c.font = F(100, 900, wide); c.letterSpacing = "-3.5px";
  const wd = ws.map(s => c.measureText(s).width / 100 * 1.02), sp = .22;
  for (let s = max; ; s -= .5) {
    const lines = []; let i = 0, y = 0, ok = true;
    while (i < ws.length) {
      const free = room(y, y + s * .8) / s; let line = ws[i], len = wd[i]; i++;
      if (len > free) ok = false;
      while (i < ws.length && len + sp + wd[i] <= free) { line += " " + ws[i]; len += sp + wd[i]; i++; }
      lines.push(line); y += s * lead;
    }
    const tall = y - s * (lead - .75);
    if ((ok && tall <= H) || s <= min) return { s, lines, step: s * lead, h: tall, ok: ok && tall <= H, wide };
  }
}
// Wide letters as long as they can be big; the same black weight, less wide, for a long question in a small frame.
function best(c, q, H, room, max, min, wish) {
  const a = fit(c, q, H, room, max, min, "expanded ");
  if (a.ok && a.s >= wish) return a;
  const b = fit(c, q, H, room, Math.min(max, wish + 1), min, "");
  return b.ok || !a.ok ? b : a;
}
// Letterpress: a lit lower lip, the ink, then a band of spot gloss that crosses every line.
function press(c, set, x, y, w) {
  const run = (dy, ink) => { c.fillStyle = ink; set.lines.forEach((l, i) => c.fillText(l, x, y + set.s * .74 + i * set.step + dy, w)); };
  c.textAlign = "left"; c.textBaseline = "alphabetic"; c.font = F(set.s, 900, set.wide); c.letterSpacing = `${-set.s * .035}px`;
  if (set.s > 15) { c.ornament = true; run(Math.max(.6, set.s * .024), "rgba(255,255,255,0.6)"); c.ornament = false; }
  run(0, INK);
  if (set.s > 22) {
    c.ornament = true; c.save(); c.mask(() => run(0, "#000"));
    const g = c.createLinearGradient(x, y, x + w * .8, y + set.h), a = (o) => `rgba(255,255,255,${o})`;
    for (const [at, o] of [[0, .14], [.34, .02], [.44, .17], [.53, .17], [.55, 0], [1, 0]]) g.addColorStop(at, a(o));
    c.fillStyle = g; c.fillRect(x - 6, y - 6, w + 12, set.h + 24); c.restore(); c.ornament = false;
  }
  c.letterSpacing = "0px";
}

function eye(c, [x, y, rx, ry, lx, ly, lid], col, slant) {
  const ball = () => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); }, r = Math.min(rx, ry) * .6, px = x + lx * rx * .5, py = y + ly * ry * .5;
  c.fillStyle = "#fff"; ball(); c.fill();
  c.save(); ball(); c.clip();
  c.fillStyle = INK; c.beginPath(); c.arc(px, py, r, 0, 7); c.fill();
  c.fillStyle = "#fff"; c.beginPath(); c.arc(px + r * .36, py - (lid > .3 ? -.1 : .38) * r, r * .26, 0, 7); c.fill();
  if (lid) {
    const at = y - ry + ry * 2 * lid, k = slant * (x < 100 ? 2.4 : -2.4);
    const cover = (ink) => { c.fillStyle = ink; c.beginPath(); c.moveTo(x - rx - 3, y - ry - 4); c.lineTo(x + rx + 3, y - ry - 4); c.lineTo(x + rx + 3, at + k); c.lineTo(x - rx - 3, at - k); c.closePath(); c.fill(); };
    cover(col); cover(K2);
    c.strokeStyle = INK; c.lineWidth = 5.4; c.beginPath(); c.moveTo(x - rx - 3, at - k); c.lineTo(x + rx + 3, at + k); c.stroke();
  }
  c.restore();
}
const MOUTH = {
  smirk: (x, y, s) => [[`M${x - 20 * s} ${y + 2 * s}q${22 * s} ${14 * s} ${42 * s} ${-12 * s}`, 0, INK, 7 * s]],
  // the same smirk, pulled up toward the side it looks at
  sly: (x, y, s) => [[`M${x + 20 * s} ${y + 3 * s}q${-22 * s} ${14 * s} ${-42 * s} ${-13 * s}`, 0, INK, 7.4 * s], [`M${x - 28 * s} ${y - 6 * s}q${4 * s} ${-7 * s} ${12 * s} ${-7 * s}`, 0, INK, 5 * s]],
  grin: (x, y, s) => [[`M${x - 26 * s} ${y - 4 * s}h${52 * s}c0 ${20 * s} ${-12 * s} ${30 * s} ${-26 * s} ${30 * s}s${-26 * s} ${-10 * s} ${-26 * s} ${-30 * s}z`, INK], [`M${x - 20 * s} ${y - s}h${40 * s}v${6 * s}q${-20 * s} ${5 * s} ${-40 * s} 0z`, "#fff"]],
  flat: (x, y, s) => [[`M${x - 18 * s} ${y}h${36 * s}`, 0, INK, 7 * s]],
  o: (x, y, s) => [[`M${x - 10 * s} ${y + 4 * s}a${10 * s} ${13 * s} 0 1 0 ${20 * s} 0a${10 * s} ${13 * s} 0 1 0 ${-20 * s} 0z`, INK]],
  tongue: (x, y, s) => [[`M${x - 24 * s} ${y - 2 * s}q${24 * s} ${16 * s} ${48 * s} 0`, 0, INK, 7 * s], [`M${x} ${y + 6 * s}h${17 * s}v${10 * s}a${8.5 * s} ${8.5 * s} 0 0 1 ${-17 * s} 0z`, "#E8486B"]],
  zig: (x, y, s) => [[`M${x - 24 * s} ${y}l${9 * s} ${8 * s} ${9 * s} ${-9 * s} ${9 * s} ${9 * s} ${9 * s} ${-9 * s} ${10 * s} ${8 * s}`, 0, INK, 6 * s]]
};
const marks = (c, list) => { for (const [p, fill, ink, wide] of list) { const path = new Path2D(p); if (fill) { c.fillStyle = fill; c.fill(path); } if (ink) { c.strokeStyle = ink; c.lineWidth = wide; c.stroke(path); } } };

// A creature as a die-cut sticker. (x, y) is its middle, k the scale of its 200 unit drawing. sly: the hero's sideways look.
function sticker(c, name, x, y, k, tilt, sly) {
  const b = ZOO[name], shapes = b.parts.map(p => [new Path2D(p[0]), p[1]]), wire = b.wire && new Path2D(b.wire), main = shapes[shapes.length - 1][1];
  c.save(); c.translate(x, y); c.rotate((b.rot + tilt) * Math.PI / 180); c.scale(k, k); c.translate(-100, -100);
  c.lineJoin = "round"; c.lineCap = "round";
  const cut = (ink, wide) => {
    c.fillStyle = ink; c.strokeStyle = ink;
    for (const [p] of shapes) { c.lineWidth = wide; c.stroke(p); c.fill(p); }
    if (wire) { c.lineWidth = wide + 6; c.stroke(wire); }
  };
  const edge = sly ? 20 : 17;
  if (sly) c.layer({ shadowColor: "rgba(12,8,20,0.42)", shadowBlur: 20 * k, shadowOffsetX: 5 * k, shadowOffsetY: 13 * k }, () => { c.save(); c.translate(.8, 3.4); cut("#C6BDAE", edge); c.restore(); });
  else { c.save(); c.translate(2, 9); cut("rgba(0,0,0,0.5)", edge + 2); c.restore(); }
  cut(CREAM, edge);
  if (wire) { c.strokeStyle = INK; c.lineWidth = 8; c.stroke(wire); }
  for (const [p, col] of shapes) { c.fillStyle = col; c.fill(p); }
  if (b.disco) {
    c.save(); c.clip(shapes[0][0]);
    const tones = [P, Y, M, B, L, O, V], tiles = tones.map(() => new Path2D()); let i = 0;
    for (let r = 0; r < 7; r++) for (let q = 0; q < 7; q++) if ((r * 3 + q * 5) % 4) tiles[i++ % 7].roundRect(17 + q * 24, 20 + r * 24, 22, 22, 3);
    tiles.forEach((p, n) => { c.fillStyle = tones[n]; c.fill(p); }); c.restore();
  }
  if (b.more) marks(c, b.more);
  // the one soft shadow plane, inside the outline
  c.strokeStyle = "rgba(23,20,28,0.13)"; c.lineWidth = 70;
  const all = new Path2D(); b.parts.forEach(p => all.addPath(new Path2D(p[0])));
  c.save(); c.clip(all); c.beginPath(); c.ellipse(60, 62, 150, 140, 0, 0, 7); c.stroke(); c.restore();
  const [e1, e2, m] = b.face;
  for (const e of [e1, e2]) eye(c, sly ? [e[0], e[1], e[2] * 1.08, e[3] * 1.08, -.9, .22, Math.max(e[6], e === e1 ? .42 : .36)] : e, main, sly ? 1 : 0);
  marks(c, MOUTH[sly && m[0] !== "grin" && m[0] !== "tongue" ? "sly" : m[0]](m[1], m[2], m[3]));
  c.restore();
}

// The brand's bottle, lying on the card. (x, y) is its middle, R half of its length, the neck points to spin.
function bottle(c, x, y, R, spin) {
  const k = R / 101, glass = new Path2D("M22 4h16a4 4 0 0 1 4 4v38c0 14 14 20 14 42v96a12 12 0 0 1-12 12H16a12 12 0 0 1-12-12V88c0-22 14-28 14-42V8a4 4 0 0 1 4-4z");
  // a printed dial under it, tone on tone
  c.save(); c.translate(x, y);
  c.strokeStyle = "rgba(23,20,28,0.13)"; c.lineWidth = Math.max(1, R * .016); c.beginPath();
  for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24, q = R * (i % 6 ? .9 : .82); c.moveTo(q * Math.sin(a), -q * Math.cos(a)); c.lineTo(R * .97 * Math.sin(a), -R * .97 * Math.cos(a)); }
  c.stroke();
  c.rotate(spin * Math.PI / 180); c.scale(k, k); c.translate(-30, -100); c.lineJoin = "round"; c.lineCap = "round";
  const a = spin * Math.PI / 180, dx = 3 * Math.cos(a) + 6 * Math.sin(a), dy = 6 * Math.cos(a) - 3 * Math.sin(a);
  c.layer({ shadowColor: "rgba(12,8,20,0.46)", shadowBlur: 17 * k, shadowOffsetX: 5 * k, shadowOffsetY: 11 * k }, () => { c.save(); c.translate(dx * .3, dy * .3); c.fillStyle = c.strokeStyle = "#C6BDAE"; c.lineWidth = 9; c.stroke(glass); c.fill(glass); c.restore(); });
  c.fillStyle = c.strokeStyle = CREAM; c.lineWidth = 9; c.stroke(glass); c.fill(glass);
  c.fillStyle = "#62CBA9"; c.fill(glass);
  c.save(); c.clip(glass);
  c.fillStyle = M; c.fill(new Path2D("M-4 0h50v90c0 40-8 70-10 110H-4z"));
  marks(c, [["M10 24h40v12H10z", INK], ["M0 104h60v54H0z", CREAM], ["M46 104h14v54H46z", "rgba(23,20,28,0.10)"], ["M12 92c0-12 8-18 12-28", 0, "rgba(255,255,255,0.8)", 5], ["M12 166v18", 0, "rgba(255,255,255,0.6)", 5]]);
  c.restore();
  for (const ex of [20.5, 40]) {
    c.fillStyle = "#fff"; c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.ellipse(ex, 126, 8, 10, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = INK; c.beginPath(); c.arc(ex, 121, 5, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(ex + 1.8, 119.4, 1.4, 0, 7); c.fill();
  }
  marks(c, [["M22 145q9 6 17-3", 0, INK, 3.6]]);
  c.restore();
}

// The brand's coin, a thick disc. side: "face" has open eyes and a grin, "pile" sleeps.
function coin(c, x, y, R, side) {
  const k = R / 104, disc = (r, ink, dy = 0) => { c.fillStyle = ink; c.beginPath(); c.arc(100, 100 + dy, r, 0, 7); c.fill(); };
  c.save(); c.translate(x, y); c.rotate((side === "face" ? -7 : 8) * Math.PI / 180); c.scale(k, k); c.translate(-100, -100);
  c.lineCap = "round"; c.lineJoin = "round";
  c.save(); c.shadowColor = "rgba(12,8,20,0.45)"; c.shadowBlur = 24 * k; c.shadowOffsetX = 6 * k; c.shadowOffsetY = 15 * k; disc(104, "#C6BDAE", 4); c.restore();
  disc(104, CREAM); disc(96, "#E8B23C"); disc(88, "#C98F1E", -1.6); disc(88, Y);
  c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 2.6; c.beginPath(); c.arc(100, 100, 92.5, 3.5, 5); c.stroke();
  c.strokeStyle = "#C98F1E"; c.lineWidth = 5; c.beginPath();
  for (let i = 0; i < 38; i++) { const a = i * Math.PI / 19; c.moveTo(100 + 70 * Math.cos(a), 100 + 70 * Math.sin(a)); c.lineTo(100 + 73 * Math.cos(a), 100 + 73 * Math.sin(a)); }
  c.stroke();
  c.save(); c.beginPath(); c.arc(100, 100, 88, 0, 7); c.clip();
  c.fillStyle = "rgba(255,255,255,0.26)"; c.fill(new Path2D("M20 -10h34L-10 118V52zM68 -10h12L-10 170v-24z"));
  c.strokeStyle = "rgba(23,20,28,0.10)"; c.lineWidth = 70; c.beginPath(); c.ellipse(60, 62, 150, 140, 0, 0, 7); c.stroke(); c.restore();
  if (side === "face") { eye(c, [74, 86, 18, 22, .4, .2, 0], Y, 0); eye(c, [126, 86, 18, 22, .4, .2, 0], Y, 0); marks(c, MOUTH.grin(100, 126, .95)); }
  else { marks(c, [["M58 84q16 14 32 0M110 84q16 14 32 0", 0, INK, 8]]); marks(c, MOUTH.zig(100, 128, 1.1)); }
  c.restore();
}

// "Jouer": a small ink sticker with the same warm-white kiss cut.
function pill(c, [x, y, w, h, deg, size], text) {
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(deg * Math.PI / 180);
  const p = (g) => { c.beginPath(); c.roundRect(-w / 2 - g, -h / 2 - g, w + 2 * g, h + 2 * g, h / 2 + g); };
  c.save(); c.shadowColor = "rgba(12,8,20,0.45)"; c.shadowBlur = 8; c.shadowOffsetX = 2; c.shadowOffsetY = 5;
  c.translate(.2, 1.2); c.fillStyle = "#C6BDAE"; p(3); c.fill(); c.restore();
  c.fillStyle = CREAM; p(3); c.fill(); c.fillStyle = INK; p(0); c.fill();
  c.fillStyle = CREAM; c.font = F(size); c.letterSpacing = "-0.2px"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.fillText(text, 0, size * .355, w - 16); c.restore();
}
// The words on a card that slides out from under the top one: 1 or 2 lines, centered on the visible strip.
function tab(c, x, y, deg, text, size, w) {
  const ls = words(text), step = size * .98;
  c.save(); c.translate(x, y); c.rotate(deg * Math.PI / 180);
  c.textAlign = "left"; c.textBaseline = "alphabetic"; c.font = F(size, 900, w < 43 ? "" : "expanded "); c.letterSpacing = `${-size * .025}px`; c.fillStyle = INK;
  ls.forEach((l, i) => c.fillText(l, 0, size * .36 + (i - (ls.length - 1) / 2) * step, w));
  c.restore();
}

// The frame's measures. top, next, other, fan: lower right corners and angles. row: the middle of the tabs' words.
const SET = {
  small: { t: 3.4, r: 13, top: [170, 104, -3], next: [61, 153, -2], other: [109, 152, -1], fan: [[2, 141, 158, 5], [3, 172, 148, -7]],
    row: 132, words: [17, 69, 13, 42, 39], x: 17, y: 32, w: 124, label: 12.5, q: [8, 60], max: 34, min: 12.5, wish: 15, side: [44, 28], beast: [139, 133, .235, -4],
    pick: 0 },
  medium: { t: 4, r: 15, top: [354, 95, -2.6], next: [84, 152, -2], other: [142, 151, -1], fan: [[2, 214, 158, 3], [3, 262, 150, -8], [4, 330, 156, -2]],
    row: 132, words: [18, 91, 14, 62, 48], x: 18, y: 31, w: 300, label: 13, q: [10, 60], max: 40, min: 13.5, wish: 16, side: [-1, 194], beast: [285, 88, .58, -6], pill: [156, 118, 64, 28, -4, 14],
    hero: [280, 76, 55], col: 190, pick: 0 },
  large: { t: 4.6, r: 18, top: [356, 192, -2.6], next: [92, 251, -2], other: [160, 250, -1], fan: [[2, 238, 256, 3], [3, 284, 248, -8], [4, 352, 252, -2]],
    row: 230, words: [18, 101, 15, 68, 54], x: 20, y: 33, w: 300, label: 14, brand: 62, q: [14, 140], max: 31, min: 15, wish: 22, side: [58, 192], beast: [290, 162, .56, -6], pill: [171, 216, 64, 29, -4, 14],
    hero: [246, 118, 78], col: 140, pick: [12, 260, 45.4, 43.5, 7, 2, .19] },
  tall: { t: 5, r: 20, top: [356, 281, -3], next: [96, 344, -2], other: [168, 343, -1], fan: [[2, 246, 350, 3], [3, 290, 340, -8], [4, 352, 344, -2]],
    row: 324, words: [18, 107, 16, 72, 56], x: 20, y: 36, w: 300, label: 15, brand: 68, q: [16, 226], max: 33, min: 18, wish: 24, side: [112, 178], beast: [288, 238, .64, -6], pill: [180, 307, 68, 31, -4, 15],
    hero: [242, 176, 84], col: 132, pick: [13, 359, 45.2, 46, 7, 4, .19] },
  wide: { t: 5.4, r: 22, top: [388, 288, -3], next: [100, 350, -2], other: [176, 349, -1], fan: [[2, 262, 356, 3], [3, 316, 344, -8], [4, 384, 352, -2]],
    row: 324, words: [22, 114, 17, 74, 56], x: 24, y: 40, w: 330, label: 16, brand: 74, q: [18, 224], max: 72, min: 20, wish: 26, side: [160, 196], beast: [304, 268, .92, -6], pill: [192, 309, 72, 33, -4, 16],
    hero: [232, 176, 128], col: 136, pick: [406, 17, 64, 65, 5, 5, .27] }
};
// The games that this frame's tray holds: all, or a page of them that holds the current one.
function trayOf(S, d) {
  if (!S.pick) return [];
  const [x, y, w, h, cols, rows] = S.pick, all = d.games || [], n = cols * rows, at = all.indexOf(d.game), from = all.length > n && at >= n ? all.length - n : 0;
  return all.slice(from, from + n).map((name, i) => ({ name, index: from + i, x: x + (i % cols) * w, y: y + Math.floor(i / cols) * h, w, h }));
}
function tray(c, S, d, h) {
  const list = trayOf(S, d), [x, y, w, ch, cols, rows, k] = S.pick;
  for (const s of list) {
    const now = s.name === d.game, mx = s.x + s.w / 2, my = s.y + s.h / 2, col = ZOO[s.name].col;
    if (now) {
      // its place: lit, in the colour of the card above, ringed like a sticker
      const p = (g) => { c.beginPath(); c.roundRect(s.x + 2 - g, s.y + 1 - g, s.w - 4 + 2 * g, s.h - 2 + 2 * g, 11 + g); };
      c.save(); c.shadowColor = col; c.shadowBlur = 12; c.globalAlpha = .55; c.fillStyle = col; p(0); c.fill(); c.restore();
      c.fillStyle = CREAM; p(0); c.fill(); c.fillStyle = col; p(-2.2); c.fill();
    }
    sticker(c, s.name, mx, my - k * 2, now ? k * .9 : k, 0, 0);
  }
  if (list.length < cols * rows) {
    const free = cols * rows - list.length, k = Math.min(free * w - 14, 100);
    brand(c, x + (cols - free) * w + (free * w - k) / 2, y + (rows - .5) * ch - k * .11, k, CREAM);
  }
}

// One picture, set by S for each frame.
function scene(c, w, h, d, S) {
  const games = d.games || [d.game], at = Math.max(0, games.indexOf(d.game)), name = ZOO[d.game] ? d.game : "tod", col = ZOO[name].col;
  const after = ZOO[games[(at + 1) % games.length]] || ZOO.tod, rest = [B, P, Y, O, M, V, L].filter(x => x !== col && x !== after.col);
  const lies = d.game === "bottle" && d.spin != null, flips = d.game === "coin" && !!d.coin, small = S === SET.small;
  c.fillStyle = GROUND; c.fillRect(-14, -14, w + 28, h + 28);
  c.save();
  if (S === SET.wide) { c.beginPath(); c.rect(-14, -14, 410, h + 28); c.clip(); }
  for (const [n, x, y, deg] of S.fan) card(c, x, y, deg, rest[n % rest.length], S.t, S.r);
  const [tx, ty, td] = S.top, [x1, x2, size, w1, w2] = S.words;
  card(c, ...S.other, after.col, S.t, S.r); card(c, ...S.next, col, S.t, S.r);
  tab(c, x1, S.row, S.next[2], d.next, size, w1); tab(c, x2, S.row, S.other[2], d.other, size, w2);
  card(c, tx, ty, td, col, S.t, S.r, () => { c.rotate(-td * Math.PI / 180); c.translate(-tx, -ty); stock(c, w, h); });
  // printed matter, square to the top card
  c.save(); c.translate(S.x, S.y); c.rotate(td * Math.PI / 180);
  const says = /[\p{L}\p{N}]/u.test(d.q), hero = lies || flips; let end = 0;
  if (!(small && hero && says)) {
    c.fillStyle = INK; c.textAlign = "left"; c.textBaseline = "alphabetic"; c.font = F(S.label, 800); c.letterSpacing = "-0.3px";
    c.fillText(d.label, 0, 0, hero && S.col ? Math.max(S.col, 120) : S.brand ? S.w - S.brand - 12 : S.w); end = 4;
  }
  if (S.brand && !hero) brand(c, S.w - S.brand, -S.brand * .19, S.brand, INK);
  const gap = S.q[0];
  if (!hero) {
    if (says) press(c, best(c, d.q, S.q[1], (a, b) => b > S.side[0] ? S.side[1] + (small ? 96 : 0) : S.w, S.max, S.min, S.wish), 0, gap, S.w);
    else brand(c, 0, gap + 8, Math.min(S.w * .8, S.q[1] * 3.4), INK);
  } else if (small) {
    if (says) { const s = fit(c, d.q, 40, () => S.w, 15, 13, ""); press(c, s, 0, -9, S.w); end = s.h - 6; }
  } else {
    let y = gap;
    if (flips) { const s = fit(c, d.coin, 80, () => S.col, S.max, 20, "expanded "); press(c, s, 0, y, S.col); y += s.h + s.s * .3; }
    if (says) press(c, best(c, d.q, S.q[1] - y + 8, () => S.col, S.label * 1.5, 13, S.label + 1), 0, y, S.col);
  }
  c.restore();
  if (hero) {
    let [x, y, R] = S.hero || [];
    if (small) { const y0 = S.y + end + 1; R = Math.min((113 - y0) / 2, 43); x = 150 - R; y = 113 - R; }
    if (small && flips) { const s = fit(c, d.coin, 40, () => 2 * (x - R) > 0 ? x - R - 22 : 40, 28, 14, "expanded "); press(c, s, S.x, y - s.h / 2 - 2, x - R - 20); }
    if (small && lies) { x = 137; y = 133; R = 27; }
    if (lies) bottle(c, x, y, R, d.spin); else coin(c, x, y, R, d.coin);
  } else sticker(c, name, S.beast[0], S.beast[1], S.beast[2], S.beast[3], 1);
  if (S.pill) pill(c, S.pill, d.play);
  c.restore();
  if (S.pick) tray(c, S, d, h);
}
// The small size as an app icon: a huge sideways look, the name on a pink band like a mouth, four creatures below.
function badge(c, w, h) {
  c.fillStyle = L; c.fillRect(-14, -14, w + 28, h + 28); stock(c, w, h);
  c.save(); c.translate(81, 42); c.scale(.93, .93);
  const ball = (x) => { c.beginPath(); c.ellipse(x, 0, 27, 33, 0, 0, 7); };
  for (const x of [-28, 28]) {
    c.fillStyle = "#fff"; ball(x); c.fill();
    c.save(); ball(x); c.clip();
    c.fillStyle = INK; c.beginPath(); c.arc(x + 10, 4, 16, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(x + 15, -2, 4.5, 0, 7); c.fill();
    if (x < 0) { c.fillStyle = "#B4D65C"; c.fillRect(-62, -40, 70, 34); }
    c.restore();
  }
  c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(-57, -6); c.lineTo(1, -6); c.stroke();
  c.restore();
  c.fillStyle = P; c.beginPath(); c.roundRect(14, 78, 134, 41, 15); c.fill();
  brand(c, 25, 86, 113, INK); c.lettering?.("after.", 25, 86, 113, 24);
  for (const [n, x, t] of [["coin", 34, -4], ["dark", 65, 4], ["bottle", 97, -6], ["chaos", 128, 0]]) sticker(c, n, x, 141, .158, t, 0);
}
function small(c, w, h, d) { if (d.icon) badge(c, w, h); else scene(c, w, h, d, SET.small); }
function medium(c, w, h, d) { scene(c, w, h, d, SET.medium); }
function large(c, w, h, d) { scene(c, w, h, d, SET.large); }
function tall(c, w, h, d) { scene(c, w, h, d, SET.tall); }
// The iPad's wide size, 742x358: the card at the left, all the creatures at the right.
function wide(c, w, h, d) { scene(c, w, h, d, SET.wide); }

function places(frame, d) {
  if (frame === "small" && d.icon) return [{ name: "play", index: 0, x: 8, y: 8, w: 146, h: 146 }];
  const S = SET[frame], y = Math.min(S.row - 22, (frame === "small" || frame === "medium" ? 150 : 1e4) - 44), split = S.words[1] - 5;
  const list = [
    { name: "next", index: 0, x: 8, y, w: split - 16, h: 44 },
    { name: "other", index: 0, x: split + 4, y, w: Math.max(44, S.other[0] - split - 4), h: 44 }
  ];
  if (S.pill) list.push({ name: "play", index: 0, x: S.other[0] + 12, y, w: S.pill[0] + S.pill[2] - S.other[0], h: 44 });
  return list.concat(trayOf(S, d).map(({ index, x, y, w, h }) => ({ name: "pick", index, x, y, w, h })));
}

;return { GROUND, small, medium, large, tall, front, places };
  })();
  // The nearest frame, centered in this size. On a wider device a few points of ground show at its sides.
  const fit = (w, h) => {
    const [name, W, H] = w > 1.5 * h ? ["medium", 342, 162] : h > 1.3 * w ? ["tall", 342, 554] : w < 250 ? ["small", 162, 162] : ["large", 342, 358];
    const k = Math.min(w / W, h / H);
    return { name, W, H, k, left: (w - W * k) / 2, top: (h - H * k) / 2 };
  };
  return {
    GROUND: art.GROUND,
    picture(c, w, h, d) {
      const { name, W, H, k, left, top } = fit(w, h);
      c.fillStyle = art.GROUND;
      c.fillRect(0, 0, w, h);
      c.transform(k, 0, 0, k, left, top);
      art[name](c, W, H, d);
    },
    front(c, w, h, d) {
      const { name, k, left, top } = fit(w, h);
      c.transform(k, 0, 0, k, left, top);
      art.front(c, name, d);
    },
    places(ctx, d) {
      const { name, k, left, top } = fit(ctx.width, ctx.height);
      return art.places(name, d).map(({ x, y, w, h, ...rest }) => ({ ...rest, offset: { x: left + x * k, y: top + y * k }, width: w * k, height: h * k }));
    },
  };
})();

const PLAY = "https://evolify-artefacts.github.io/after/#g-";
// Chaque jeu : son nom sur la carte, puis ses questions. 64 caractères au plus.
const GAMES = {
  point: ["À 3, on pointe", "La personne qui ment le mieux de cette table.", "La personne la plus radine. Pas « économe ». Radine.", "La personne qui a déjà eu un crush ici.", "La personne qui a le pire goût en amour.", "La personne que tu appellerais pour cacher un corps.", "La personne qui divorcera deux fois.", "La personne qui se croit la plus drôle, à tort."],
  move: ["Bouge !", "Lève-toi si tu as déjà fouillé un téléphone.", "Change de place si ton ex te manque.", "Rangez-vous, de la douche la plus récente à la plus vieille.", "Va derrière la personne que tu suivrais.", "Lève-toi si quelqu’un d’ici t’a énervé ce mois-ci."],
  tod: ["Action ou Vérité", "Vérité : que dis-tu de ton voisin en son absence ?", "Action : montre la 7e photo de ta galerie.", "Vérité : quel est ton mensonge en cours ?", "Action : lis ton dernier message à voix haute.", "Vérité : qui ici te manquerait le moins ?", "Action : note les tenues. Interdit de mettre 7."],
  bazar: ["Le grand bazar", "Le dernier à toucher son nez prend un gage.", "Qui a déjà fouillé un téléphone ? Gage.", "Le premier qui rit prend un gage.", "Chacun donne l’heure sans regarder. Le plus loin : gage.", "Le moins de batterie prend un gage."],
  judge: ["Le chouchou", "Quel est le surnom de ton voisin quand il n’est pas là ?", "Pour quel crime ton voisin finirait en prison ?", "Quel conseil ne jamais lui demander ?", "Écrivez tous sur une personne. Elle choisit."],
  who: ["Qui pourrait ?", "Qui pourrait dénoncer tout le groupe pour un sandwich ?", "Qui pourrait recoucher avec son ex ce soir ?", "Qui pourrait rater ton mariage et réclamer du gâteau ?", "Qui pourrait finir dictateur d’un petit pays ?", "Qui pourrait avoir une double vie, là, maintenant ?", "Qui pourrait se faire virer d’un mariage sans invitation ?"],
  never: ["Je n’ai jamais", "Je n’ai jamais eu envie de quelqu’un ici.", "Je n’ai jamais fait pipi chez quelqu’un, sous la douche.", "Je n’ai jamais menti à ce groupe sur ma soirée.", "Je n’ai jamais eu deux dates le même soir.", "Je n’ai jamais retourné mon slip pour gagner un jour.", "Je n’ai jamais fouillé un téléphone en cachette."],
  dark: ["Sous la couette", "Lumière allumée ou éteinte ? Et la vraie raison ?", "Qui ici ne tiendrait pas une semaine sans ?", "Le meilleur souvenir : c’était où ?", "Dominer, ou négocier d’abord ?", "Ton fantasme, en trois mots maximum."],
  coin: ["Pile ou face", "Pile : on révèle la question.", "Face : la question reste secrète."],
  anon: ["Qui a écrit ça ?", "Le mensonge que tu racontes le plus souvent.", "Tu changes tes draps tous les combien ?", "Ce que tu fais vraiment quand tu dis « je bosse ».", "La personne d’ici qui te plaît le plus."],
  clash: ["Le clash", "Qui de vous deux est le pire coloc ? 20 secondes.", "Qui ment le plus en amour ? 20 secondes.", "Vacances avec l’autre : rédigez l’avis à une étoile.", "Un seul nom reste sur le bail. Plaidez."],
  wyr: ["Tu préfères ?", "Embrasser ton ex ou celui d’un ami ?", "Savoir qui parle dans ton dos, ou ce qui se dit ?", "Tes sextos lus à ton mariage ou à ton enterrement ?", "Une dispute mémorable ou trois heures de silence ?", "Dix minutes inoubliables ou trois heures correctes ?"],
  bottle: ["La bouteille", "Vérité pour la personne désignée.", "Action pour la personne désignée.", "La personne désignée raconte une honte.", "La personne désignée avoue un crush.", "La personne désignée dit qui l’intimide ici."],
  fill: ["La phrase à trou", "J’ai su que la soirée était foutue quand…", "La pire chose à crier dans un avion : …", "Le slogan honnête d’un site de rencontre : …", "Mon psy a démissionné quand je lui ai dit que…", "Ce soir, notre groupe finira…"],
  yesno: ["Oui ou non ?", "Pourrais-tu embrasser quelqu’un d’ici ce soir ?", "As-tu déjà pleuré à cause de quelqu’un d’ici ?", "Es-tu dans le top 3 des amis de ton voisin ?", "Répondrais-tu à ton ex, là, maintenant ?"],
  price: ["Pour combien ?", "Pour combien ton ex écrit-il ta biographie ?", "Pour combien lis-tu ta dernière drague à voix haute ?", "Pour combien dis-tu à ton crush que c’est lui ?", "Pour combien donnes-tu le nom de ton pire coup ?"],
  flag: ["Red ou green ?", "La personne a encore les clés de chez son ex.", "La personne note le serveur, dès le premier date.", "La personne demande une note sur dix juste après.", "La personne range ses secrets dans « Impôts »."],
  hot: ["Hot Take", "Un couple qui ne couche plus est une colocation.", "Embrasser en soirée, ce n’est pas tromper.", "Un like sur la photo d’un ex, c’est un message.", "Quand on aime, on ne dit pas tout."],
  duel: ["Duel", "Fixez-vous. Qui sourit a perdu.", "Dites un défaut de l’autre, chacun son tour.", "Bataille de pouces. Qui perd avoue un mensonge.", "Un « oui » sur un seul souffle. Le plus long gagne."],
  story: ["Les dossiers", "Raconte ta rupture la plus sale.", "Raconte la fois où le problème, c’était toi.", "Raconte ton pire date, en une minute.", "Raconte une soirée jurée secrète."],
  five: ["5 secondes", "Cite trois couples possibles dans cette pièce.", "Cite trois raisons de ne jamais sortir avec ton voisin.", "Cite trois endroits où un poil n’a rien à faire.", "Cite trois mensonges qu’on dit au lit."],
  guess: ["Devine !", "Combien de temps je tiens sans sexe ?", "De qui j’espère un message ce soir ?", "Combien de râteaux cette année ?", "Quel est mon dernier mensonge ici ?"],
  impostor: ["L’imposteur", "Un mot chacun. L’un de vous n’a pas le même.", "Un indice chacun, puis on démasque l’imposteur.", "Qui bluffe le mieux à cette table ?"],
  court: ["Le tribunal", "Accusation : « tu dors ? » envoyé à quatre personnes.", "Accusation : avoir quitté un lit à 5 h, sans un mot.", "Accusation : avoir emprunté le rasoir d’un ami."],
  lie: ["Le mensonge", "Trois vérités, un mensonge : tes pires dates.", "Trois vérités, un mensonge : tes crushs au travail.", "Trois vérités, un mensonge : tes ennuis avec la police."],
  rank: ["Classement", "Classez le groupe, du plus fidèle au moins fidèle.", "Classez le groupe, de qui finira riche à qui empruntera.", "Classez vos pires excuses pour annuler."],
  deep: ["Deep Talk", "De qui as-tu encore peur aujourd’hui ?", "Quel « je t’aime » regrettes-tu ?", "Avec qui, ici, c’était mieux avant ?", "À qui as-tu fait le plus de mal ?"],
  chaos: ["Tous les jeux", "Tout le monde change de place. Maintenant.", "Interdit de dire un prénom pendant trois cartes.", "La personne à ta gauche choisit ton prochain jeu.", "Un secret chacun. Le plus tiède recommence."],
};
const KEYS = Object.keys(GAMES);
const gameOf = s => (GAMES[s.game] ? s.game : "point");
function card(ctx) {
  const s = ctx.state, game = gameOf(s), [label, ...list] = GAMES[game];
  const turn = s.turns[game] ?? 0, coin = game === "coin" ? s.coin : null;
  return {
    game, label, q: coin ? list[coin === "pile" ? 0 : 1] : list[turn % list.length],
    next: { coin: "Lancer", bottle: "Tourner" }[game] ?? "Autre carte", other: "Autre jeu", play: "Jouer",
    games: KEYS, icon: ctx.family === "small" && settingsOf(ctx).option !== "Cartes", spin: game === "bottle" ? s.spin : null, coin, largeText: ctx.largeText,
  };
}
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const nameOf = { next: "Autre carte", other: "Autre jeu" };
widget = {
  layout: 2,
  largeText: true,
  settings: { option: { title: "Petit format", type: "list", choices: ["Icône", "Cartes"], default: "Icône" } },
  initialState: { game: "point", turns: {}, spin: 128, coin: "pile" },
  render(ctx) {
    const d = card(ctx);
    const said = d.icon ? "after., le jeu de soirée" : d.label + ". " + d.q;
    return ZStack({ align: "topLeading", fullBleed: true, containerBackground: GROUND },
      Canvas({ key: JSON.stringify(d), label: said }, (c, w, h) => picture(c, w, h, d)),
      places(ctx, d).map(({ name, index, offset, width, height }) => {
        const area = Rectangle({ fill: "clear", width, height });
        if (name === "play") return Link(PLAY + (d.icon ? "chaos" : d.game), { label: d.icon ? "Ouvrir after." : "Jouer à " + d.label, offset }, area);
        if (name === "pick") return Button({ action: "pick", args: { game: KEYS[index] }, label: GAMES[KEYS[index]][0], offset }, area);
        return Button({ action: name, label: name === "next" ? d.next : nameOf[name], offset }, area);
      }));
  },
  extraWide: ctx => widget.render(ctx),
  leftOut: { small: ["pick", "next", "other"], medium: ["pick"] },
  actions: {
    async next(ctx) {
      const s = ctx.state, game = gameOf(s);
      s.turns[game] = ((s.turns[game] ?? 0) + 1) % 5040;
      if (game === "bottle") s.spin = (s.spin + 45 + Math.floor(Math.random() * 271)) % 360;
      if (game === "coin") s.coin = Math.random() < 0.5 ? "pile" : "face";
    },
    async other(ctx) {
      ctx.state.game = KEYS[(KEYS.indexOf(gameOf(ctx.state)) + 1) % KEYS.length];
    },
    async pick(ctx, args) {
      if (GAMES[args?.game]) ctx.state.game = args.game;
    },
  },
};
