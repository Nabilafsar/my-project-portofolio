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
  accent: "#ff5c00", // sama dengan --accent di globals.css
  accentChance: 0.12, // kira-kira 1 dari 8 piksel berwarna oranye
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
      const accent = Math.random() < CONFIG.accentChance;
      px.style.backgroundColor = accent ? CONFIG.accent : CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)];
      px.style.opacity = accent ? "0.8" : rand(CONFIG.opacityMin, CONFIG.opacityMax).toFixed(2);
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

    const reveal = (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          obs.unobserve(entry.target); // Hanya animasi sekali
        }
      });
    };
    const observer = new IntersectionObserver(reveal, { threshold: 0.15 });
    // Judul menunggu sampai agak naik dari tepi bawah layar supaya sapuan baloknya sempat terlihat
    const titleObserver = new IntersectionObserver(reveal, { rootMargin: "0px 0px -12% 0px", threshold: 0.5 });
    // Item timeline masuk dan keluar satu per satu: terlihat hanya selama berada di area baca layar
    const timelineObserver = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("timeline-in", e.intersectionRatio >= 0.4)),
      { rootMargin: "-14% 0px -15% 0px", threshold: 0.4 },
    );
    const startReveal = () => {
      document.querySelectorAll(".timeline li").forEach((el) => timelineObserver.observe(el));
      document.querySelectorAll(".scroll-reveal").forEach((el) => observer.observe(el));
      document.querySelectorAll(".block-title").forEach((el) => titleObserver.observe(el));
    };
    // Selama intro masih menutupi layar, tunggu dulu supaya animasi section pertama tidak terlewat
    if (document.documentElement.dataset.intro === "play") {
      window.addEventListener("intro:exit", startReveal, { once: true });
    } else {
      startReveal();
    }

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll);
    return () => {
      clearInterval(interval);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("intro:exit", startReveal);
      observer.disconnect();
      titleObserver.disconnect();
      timelineObserver.disconnect();
    };
  }, []);

  return null;
}
