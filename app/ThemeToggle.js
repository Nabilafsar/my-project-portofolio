"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

// Tema awal sudah dipasang oleh script di layout.js; tombol ini membaliknya dengan efek gelombang dari tombol.
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function apply() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    flushSync(() => setDark(!dark)); // ikon ikut berganti sebelum tampilan baru difoto
  }

  function toggle(e) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return apply();

    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    // Jari-jari sampai ke sudut layar terjauh supaya gelombang menutup seluruh layar
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 800, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  return (
    <button className="theme-toggle" onClick={toggle} aria-label={dark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}>
      {dark ? "☀" : "☾"}
    </button>
  );
}
