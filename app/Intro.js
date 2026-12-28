"use client";

import { useEffect, useState } from "react";

// "Welcome to my" sebagai goresan pena (garis tengah huruf tegak bersambung), ditulis seperti "hello" Apple.
// Satu baris = satu goresan tanpa angkat pena; len = panjang garisnya, supaya kecepatan pena sama di semua goresan.
const STROKES = [
  { len: 1301, d: "M18 61C30 38 44 20 62 20C82 20 87 36 89 60C92 110 94 180 103 240C111 292 128 325 156 325C200 325 226 265 231 113C234 265 262 325 305 325C350 325 373 255 373 150C373 100 371 60 362 38C359 30 355 25 351 24C360 42 385 48 419 53" }, // W
  { len: 2922, d: "M398 326C440 322 480 290 480 250C480 234 470 225 456 225C438 225 427 240 427 262C427 300 446 325 481 325C505 325 524 312 540 290C566 254 584 150 584 60C584 34 578 19 564 19C548 19 541 32 541 55L541 275C541 307 553 325 575 325C600 325 613 308 617 280C620 245 635 226 658 226C672 226 682 231 689 237C682 231 672 226 658 226C630 226 617 250 617 280C617 308 637 325 665 325C702 325 731 306 735 278C738 245 752 226 776 226C752 226 735 247 735 276C735 308 752 325 776 325C802 325 817 305 817 275C817 245 802 226 776 226C758 226 750 236 750 245C750 256 764 261 783 261C800 261 812 257 822 249C834 238 848 226 862 226C878 226 885 236 885 252L885 322L885 252C895 238 912 226 930 226C950 226 958 236 958 252L958 322L958 252C968 238 984 226 1001 226C1022 226 1031 242 1031 265L1031 290C1031 315 1037 325 1052 325C1090 325 1139 290 1139 250C1139 234 1130 225 1116 225C1098 225 1087 240 1087 262C1087 300 1106 325 1134 325C1148 325 1158 318 1165 309" }, // elcome
  { len: 737, d: "M1266 183L1266 290C1266 314 1278 325 1298 325C1326 325 1341 306 1343 278C1346 245 1360 226 1384 226C1360 226 1343 247 1343 276C1343 308 1360 325 1384 325C1410 325 1425 305 1425 275C1425 245 1410 226 1384 226C1366 226 1357 236 1357 245C1357 256 1372 261 1391 261C1412 261 1430 251 1446 237" }, // to
  { len: 58, d: "M1243 229L1301 229" }, // garis t
  { len: 1515, d: "M1509 247C1512 234 1520 226 1531 226C1543 226 1549 236 1549 252L1549 322L1549 252C1560 238 1576 226 1594 226C1614 226 1623 236 1623 252L1623 322L1623 252C1634 238 1650 226 1666 226C1687 226 1696 242 1696 265L1696 290C1696 314 1704 325 1722 325C1750 325 1765 300 1765 226L1765 285C1765 311 1777 325 1798 325C1824 325 1842 300 1842 270L1842 226L1842 440C1842 485 1832 508 1812 508C1796 508 1788 492 1788 470C1788 420 1826 365 1874 318" }, // my
];
const TOTAL = STROKES.reduce((sum, s) => sum + s.len, 0);
// Bagian (0-1) dari keseluruhan tulisan tempat tiap goresan dimulai
const STARTS = STROKES.map((_, i) => STROKES.slice(0, i).reduce((sum, s) => sum + s.len, 0) / TOTAL);

// Atur tempo intro di sini (milidetik)
const TIMING = {
  blocksIn: 1400, // lama semua block muncul
  text: 1500, // pena mulai menulis
  write: 2800, // lama menulis "Welcome to my", setelah itu "Porto" masuk
  exit: 5700, // tulisan hilang, block mulai menghilang
  blocksOut: 900, // lama semua block menghilang
};

const SHADES = ["#0d0d0d", "#141414", "#1b1b1b", "#232323", "#2c2c2c"];

function buildBlocks() {
  const size = window.innerWidth < 768 ? 72 : 120;
  const cols = Math.ceil(window.innerWidth / size);
  const rows = Math.ceil(window.innerHeight / size);
  const total = cols * rows;

  // Urutan acak supaya block muncul satu per satu di tempat yang tidak terduga
  const order = Array.from({ length: total }, (_, i) => i);
  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  return {
    size,
    cols,
    items: order.map((n) => ({
      shade: SHADES[Math.floor(Math.random() * SHADES.length)],
      in: Math.round(Math.sqrt(n / total) * TIMING.blocksIn), // awalnya jarang, makin lama makin rapat
      out: Math.round(Math.random() * TIMING.blocksOut),
    })),
  };
}

// Status intro disimpan di <html data-intro>: "play" (dipasang layout.js) -> "out" -> dihapus.
export default function Intro() {
  const [grid, setGrid] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "play") return;

    setGrid(buildBlocks());
    let endTimer;

    function exit() {
      if (root.dataset.intro !== "play") return;
      root.dataset.intro = "out";
      window.dispatchEvent(new Event("intro:exit")); // Effects.js mulai memunculkan section pertama
      endTimer = setTimeout(() => {
        delete root.dataset.intro;
        setGrid(null);
      }, TIMING.blocksOut + 400);
    }

    const exitTimer = setTimeout(exit, TIMING.exit);

    // Klik, tombol apa pun, atau scroll = lewati intro
    const skipEvents = ["pointerdown", "keydown", "wheel", "touchmove"];
    skipEvents.forEach((name) => window.addEventListener(name, exit, { passive: true }));

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(endTimer);
      skipEvents.forEach((name) => window.removeEventListener(name, exit));
    };
  }, []);

  return (
    <div className={`intro ${grid ? "intro-run" : ""}`} style={{ "--text-at": `${TIMING.text}ms`, "--write": `${TIMING.write}ms` }} aria-hidden="true">
      {grid && (
        <div className="intro-blocks" style={{ gridTemplateColumns: `repeat(${grid.cols}, ${grid.size}px)`, gridAutoRows: grid.size }}>
          {grid.items.map((b, i) => (
            <span key={i} style={{ "--shade": b.shade, "--in": `${b.in}ms`, "--out": `${b.out}ms` }} />
          ))}
        </div>
      )}
      <div className="intro-text">
        <div className="intro-lockup">
          <svg className="intro-script" viewBox="0 0 1880 440">
            {STROKES.map((s, i) => (
              <path key={i} d={s.d} pathLength="1" style={{ "--start": STARTS[i].toFixed(4), "--part": (s.len / TOTAL).toFixed(4) }} />
            ))}
          </svg>
          <span className="intro-bold">
            {[..."Porto"].map((c, i) => <span key={i} style={{ "--i": i }}>{c}</span>)}
          </span>
        </div>
      </div>
    </div>
  );
}
