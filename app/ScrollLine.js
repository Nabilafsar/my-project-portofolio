"use client";

import { useEffect, useRef } from "react";

const TIP_AT = 0.6; // ujung garis berada di 60% tinggi layar
const SMOOTH = 0.12; // makin kecil, makin halus dan makin telat mengikuti scroll
const SPREAD = 260; // jarak scroll (px) sampai cabang selesai menyebar ke semua kartu sebaris
const HEAD = 16; // ukuran kotak di ujung garis utama (px)
const NODE = 12; // ukuran kotak di ujung cabang (px)
const DROP = 22; // jarak cabang mendatar di atas kartu (px)

const square = (x, y, size) => `M${x - size / 2} ${y - size / 2}h${size}v${size}h${-size}z`;

// Satu cabang per kartu: mendatar dari garis utama (across), lalu siku 90 derajat turun ke kartu (down)
function measureBranches(content, trunkX) {
  const cards = [...content.querySelectorAll(".project-card")].map((el) => ({
    left: el.offsetLeft,
    center: el.offsetLeft + el.offsetWidth / 2,
    top: content.offsetTop + el.offsetTop,
    height: el.offsetHeight,
  }));
  const rowOf = (card) => cards.filter((c) => c.top === card.top);
  // Satu kolom (HP): kartu selebar layar, jadi cabangnya cukup masuk dari samping
  const singleColumn = cards.length > 0 && rowOf(cards[0]).length === 1;

  return cards.map((card) => {
    if (singleColumn) {
      const across = Math.max(0, card.left - NODE / 2 - trunkX);
      return { y: card.top + card.height / 2, across, down: 0, longest: across };
    }
    const down = DROP - NODE / 2;
    const farthest = Math.max(...rowOf(card).map((c) => c.center));
    return { y: card.top - DROP, across: card.center - trunkX, down, longest: farthest - trunkX + down };
  });
}

// Garis oranye yang memanjang mengikuti scroll: lurus ke bawah di sisi kiri, bercabang ke tiap kartu project.
// Taruh di dalam <section>, contentId = id pembungkus isinya.
export default function ScrollLine({ contentId }) {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const [line, heads] = svg.children;
    const section = svg.parentElement;
    const content = document.getElementById(contentId);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");

    let trunkX = 0;
    let height = 0; // 0 = posisi halaman belum diukur
    let branches = [];
    let tip = 0; // posisi vertikal ujung garis utama
    let frame = 0;

    function targetTip() {
      if (reduce.matches) return height; // gerak dikurangi: garis langsung utuh
      const y = window.innerHeight * TIP_AT - section.getBoundingClientRect().top;
      return Math.min(Math.max(y, 0), height);
    }

    function draw() {
      let d = `M${trunkX} 0V${tip}`;
      let ends = square(trunkX, tip, HEAD);
      for (const b of branches) {
        if (tip <= b.y) continue;
        // Semua cabang sebaris berjalan bersama, lalu berpisah di atas kartunya masing-masing
        const travelled = Math.min((tip - b.y) / SPREAD, 1) * b.longest;
        const x = trunkX + Math.min(travelled, b.across);
        const y = b.y + Math.min(Math.max(travelled - b.across, 0), b.down);
        d += `M${trunkX} ${b.y}H${x}V${y}`;
        ends += square(x, y, NODE);
      }
      line.setAttribute("d", d);
      heads.setAttribute("d", ends);
    }

    // Berjalan hanya selama garis belum sampai di targetnya
    function step() {
      const gap = targetTip() - tip;
      const done = Math.abs(gap) < 0.5;
      tip += done ? gap : gap * SMOOTH;
      draw();
      frame = done ? 0 : requestAnimationFrame(step);
    }

    const onScroll = () => {
      if (!frame && height) frame = requestAnimationFrame(step);
    };

    function measure() {
      trunkX = Math.round(section.clientWidth * 0.05);
      height = section.clientHeight;
      branches = measureBranches(content, trunkX);
      tip = targetTip();
      draw();
    }

    // Tinggi halaman bisa berubah (gambar selesai dimuat, layar diputar), jadi posisinya diukur ulang
    const resize = new ResizeObserver(measure);
    resize.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    reduce.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      reduce.removeEventListener("change", measure);
    };
  }, [contentId]);

  return (
    <svg ref={svgRef} className="scroll-line" aria-hidden="true">
      <path className="scroll-line-stroke" />
      <path className="scroll-line-head" />
    </svg>
  );
}
