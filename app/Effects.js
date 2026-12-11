"use client";

import { useEffect } from "react";

const CONFIG = {
  pixelSize: 28,
  gap: 2,
  burstMin: 2,
  burstMax: 7,
  intervalMs: 130,
  fadeOutMin: 500,
  fadeOutMax: 2000,
  // Warna disesuaikan dengan tema hitam-putih CSS kamu
  colors: ["#000000", "#222222", "#444444", "#888888", "#bbbbbb"],
  opacityMin: 0.05,
  opacityMax: 0.25,
};

const rand = (min, max) => Math.random() * (max - min) + min;

// Pixel background, scroll-linked marquee, dan scroll reveal (dulu Script.js)
export default function Effects() {
  useEffect(() => {
    const canvas = document.getElementById("pixel-canvas");
    let pixels = [];

    function buildGrid() {
      const step = CONFIG.pixelSize + CONFIG.gap;
      const cols = Math.ceil(window.innerWidth / step);
      const rows = Math.ceil(window.innerHeight / step);
      canvas.style.gridTemplateColumns = `repeat(${cols}, ${CONFIG.pixelSize}px)`;
      canvas.style.gridTemplateRows = `repeat(${rows}, ${CONFIG.pixelSize}px)`;
      canvas.innerHTML = "";
      pixels = [];
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < cols * rows; i++) {
        const el = document.createElement("div");
        el.classList.add("pixel");
        fragment.appendChild(el);
        pixels.push(el);
      }
      canvas.appendChild(fragment);
    }

    function flashPixel() {
      if (!pixels.length) return;
      const px = pixels[Math.floor(Math.random() * pixels.length)];
      px.style.backgroundColor = CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)];
      px.style.opacity = rand(CONFIG.opacityMin, CONFIG.opacityMax).toFixed(2);
      setTimeout(() => { px.style.opacity = "0"; }, rand(CONFIG.fadeOutMin, CONFIG.fadeOutMax));
    }

    function tick() {
      const burst = Math.floor(rand(CONFIG.burstMin, CONFIG.burstMax));
      for (let i = 0; i < burst; i++) flashPixel();
    }

    buildGrid();
    const interval = setInterval(tick, CONFIG.intervalMs);

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(buildGrid, 200);
    };

    const marquees = document.querySelectorAll(".marquee-content-img");
    const onScroll = () => {
      const y = window.scrollY;
      marquees.forEach((m) => {
        m.style.transform = m.classList.contains("reverse")
          ? `translateX(${-200 + y * 0.05}vw)`
          : `translateX(${-y * 0.05}vw)`;
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target); // Hanya animasi sekali
          }
        });
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll(".scroll-reveal").forEach((el) => observer.observe(el));

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll);
    return () => {
      clearInterval(interval);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return null;
}
