import BlockTitle from "./BlockTitle";
import Effects from "./Effects";
import GithubContributions from "./GithubContributions";
import Intro from "./Intro";
import ScrollLine from "./ScrollLine";
import ThemeToggle from "./ThemeToggle";
// Tambah card baru: tambah satu baris { img, title, link }
const projects = [
  { img: "/img/jejak_kecil.png", title: "Jejak Kecil", link: "https://github.com/Nabilafsar/jejak-kecil-laravel.git" },
  { img: "/img/jejak_kecil.png", title: "Nama Project", link: "#" },
  { img: "/img/jejak_kecil.png", title: "Nama Project", link: "#" },
  { img: "/img/jejak_kecil.png", title: "Nama Project", link: "#" },
  { img: "/img/jejak_kecil.png", title: "Nama Project", link: "#" },
  { img: "/img/jejak_kecil.png", title: "Nama Project", link: "#" },
];

// Tambah sertifikat baru: tambah satu baris { img, title, desc }
const certificates = [
  { img: "/img/jejak_kecil.png", title: "Nama Sertifikat", desc: "Penjelasan singkat sertifikat: penerbit, tahun, dan apa yang dipelajari." },
  { img: "/img/jejak_kecil.png", title: "Nama Sertifikat", desc: "Penjelasan singkat sertifikat: penerbit, tahun, dan apa yang dipelajari." },
  { img: "/img/jejak_kecil.png", title: "Nama Sertifikat", desc: "Penjelasan singkat sertifikat: penerbit, tahun, dan apa yang dipelajari." },
  { img: "/img/jejak_kecil.png", title: "Nama Sertifikat", desc: "Penjelasan singkat sertifikat: penerbit, tahun, dan apa yang dipelajari." },
  { img: "/img/jejak_kecil.png", title: "Nama Sertifikat", desc: "Penjelasan singkat sertifikat: penerbit, tahun, dan apa yang dipelajari." },
  { img: "/img/jejak_kecil.png", title: "Nama Sertifikat", desc: "Penjelasan singkat sertifikat: penerbit, tahun, dan apa yang dipelajari." },
];

// Tambah pengalaman baru: tambah satu baris { title, date } (yang terbaru di paling atas)
const experiences = [
  { title: "Kepala Bidang Seni dan Olahraga Badan Eksekutif Mahasiswa UPN \u201cVeteran\u201d Jawa Timur", date: "Mei 2026 sampai Sekarang" },
  { title: "Pemateri Mata Kuliah Basis data dan Logika Algoritma pada Aksi Belajar", date: "Mei 2026" },
  { title: "Kepala Divisi Sport Fasilkom Fest 2025", date: "November 2025" },
  { title: "Finalis Lomba UI/UX Design ISC 2025", date: "Juli 2025" },
  { title: "Staff Bidang Seni dan Olahraga Badan Eksekutif Mahasiswa Fakultas Ilmu Komputer UPN \u201cVeteran\u201d Jawa Timur", date: "April 2025 to Desember 2025" },
];

// Tambah pendidikan baru: tambah satu baris { title, sub, date }
const education = [
  { title: "Universitas Pembangunan Nasional \u201cVeteran\u201d Jawa Timur", sub: "Program Studi Sistem Informasi", date: "Agustus 2024 sampai Sekarang" },
  { title: "SMA Negeri 9 Pekanbaru", date: "Maret 2024" },
];

// Tambah tools baru: tambah satu baris { name, icon }
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const tools = [
  { name: "Figma", icon: `${DEVICON}/figma/figma-original.svg` },
  { name: "VS Code", icon: `${DEVICON}/vscode/vscode-original.svg` },
  { name: "DBeaver", icon: "https://cdn.simpleicons.org/dbeaver/382923" },
  { name: "Laravel", icon: `${DEVICON}/laravel/laravel-original.svg` },
  { name: "PHP", icon: `${DEVICON}/php/php-original.svg` },
  { name: "Tailwind CSS", icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg` },
  { name: "Dart", icon: `${DEVICON}/dart/dart-original.svg` },
  { name: "Flutter", icon: `${DEVICON}/flutter/flutter-original.svg` },
  { name: "HTML5", icon: `${DEVICON}/html5/html5-original.svg` },
  { name: "CSS3", icon: `${DEVICON}/css3/css3-original.svg` },
  { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg` },
];

const skills = ["TeamWork", "Communication", "Problem Solving", "Time Management", "Adaptability"];

const socials = [
  {
    href: "https://www.linkedin.com/in/nabil-afsar-220472329/",
    label: "LinkedIn",
    d: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
  {
    href: "https://github.com/Nabilafsar",
    label: "GitHub",
    d: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
  },
  {
    href: "https://www.instagram.com/nabil_afsar/",
    label: "Instagram",
    d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
];

function Timeline({ items }) {
  return (
    <ul className="timeline">
      {items.map((it, i) => (
        <li key={i}>
          <h4>{it.title}</h4>
          {it.sub && <span>{it.sub}</span>}
          <span>{it.date}</span>
        </li>
      ))}
    </ul>
  );
}

// Experience, Education, Tools & Skills (ditaruh sebelum GitHub Contributions)
function Resume() {
  return (
    <div className="resume">
      <div className="resume-col">
        <div className="resume-block">
          <BlockTitle script>Experience</BlockTitle>
          <Timeline items={experiences} />
        </div>
        <div className="resume-block">
          <BlockTitle script>Skills</BlockTitle>
          <div className="scroll-reveal">
            <div className="skill-pills">
              {skills.map((k) => <span className="skill-pill" key={k}>{k}</span>)}
            </div>
          </div>
        </div>
      </div>
      <div className="resume-col">
        <div className="resume-block">
          <BlockTitle script>Education</BlockTitle>
          <Timeline items={education} />
        </div>
        <div className="resume-block">
          <BlockTitle script>Tools And Tech Stack Used</BlockTitle>
          <div className="scroll-reveal">
            <div className="tool-grid">
              {tools.map((t) => (
                <div className="tool-icon" key={t.name} title={t.name}>
                  <img src={t.icon} alt={t.name} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Marquee() {
  const banners = [0, 1, 2, 3].map((i) => <img key={i} src="/img/banner_gerak.png" alt="Banner" />);
  return (
    <div className="marquee-x-container">
      <div className="marquee-wrapper marquee-tilt-left">
        <div className="marquee-content-img">{banners}</div>
      </div>
      <div className="marquee-wrapper marquee-tilt-right">
        <div className="marquee-content-img reverse">{banners}</div>
      </div>
    </div>
  );
}

function CardGrid({ title, items }) {
  return (
    <div id="Halaman_Projects" style={{ marginTop: 80, width: "100%" }}>
      <BlockTitle style={{ fontSize: 50, fontWeight: 900, marginBottom: 50 }}>{title}</BlockTitle>
      <div className="masonry-grid">
        {items.map((p, i) => (
          <div className="project-card scroll-reveal" key={i}>
            <div className="project-card-img">
              <img src={p.img} alt={p.title} />
            </div>
            <div className="project-card-info">
              <h3>{p.title}</h3>
              <a href={p.link} target="_blank">View Repo →</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Sertifikat berjalan terus; daftar digandakan supaya putarannya menyambung tanpa jeda
function CertificateMarquee({ items }) {
  return (
    <div style={{ marginTop: 150, width: "100%" }}>
      <BlockTitle style={{ fontSize: 50, fontWeight: 900, marginBottom: 20 }}>My Certificates</BlockTitle>
      <div className="cert-marquee">
        <div className="cert-track">
          {[...items, ...items].map((c, i) => (
            <div className="cert-card" key={i} aria-hidden={i >= items.length}>
              <img src={c.img} alt={c.title} />
              <div className="cert-info">
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BigTitle({ roles, top, topClass, bottom, bottomClass }) {
  return (
    <>
      <div className="Nama_Kiri scroll-reveal scroll-reveal-left">
        <h3>Nabil Afsar Riswanda</h3>
        {roles.map((r) => <h5 key={r}>{r}</h5>)}
      </div>
      <h1 className={`${topClass} scroll-reveal scroll-reveal-up`}>{top}</h1>
      <div className="Judul_Bawah scroll-reveal scroll-reveal-up" style={{ transitionDelay: "0.2s" }}>
        <h1 className={bottomClass}>{bottom}</h1>
        <span className="Tahun_Badge">2026</span>
      </div>
    </>
  );
}

export default function Home() {
  return (
    <>
      <Intro />
      <div id="pixel-canvas"></div>
      <header>
        <nav className="scroll-reveal scroll-reveal-down">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><ThemeToggle /></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="home" className="section-light">
          <div id="Halaman_Utama">
            <BigTitle roles={["UI/UX Designer", "Graphic Designer"]} top="Porto" topClass="Porto" bottom="folio" bottomClass="Folio" />
          </div>
        </section>

        <section id="about" className="section-dark">
          <ScrollLine contentId="Halaman_About" />
          <Marquee />
          <div
            id="Halaman_About"
            className="container-dark"
            style={{ flexDirection: "column", alignItems: "stretch", justifyContent: "flex-start", paddingTop: 100, paddingBottom: 100 }}
          >
            <div className="about-top-wrapper" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", gap: 50 }}>
              <div className="About_Content">
                <BlockTitle as="h1" className="Judul_About_Dark">About Me</BlockTitle>
                <div className="Deskripsi_About_Dark scroll-reveal scroll-reveal-left">
                  <p>
                    Hello! I am Nabil Afsar Riswanda, a passionate Web Developer and Graphic Designer. With a strong eye
                    for detail and a love for creating beautiful, functional digital experiences, I bridge the gap between
                    code and design to build websites that don&apos;t just look good, but perform exceptionally.
                  </p>
                  <div className="Social_Links">
                    {socials.map((s) => (
                      <a key={s.label} href={s.href} target="_blank" className="social-icon" aria-label={s.label}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                          <path d={s.d} />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="About_Image scroll-reveal scroll-reveal-right">
                <div className="image-placeholder">
                  <img src="/img/foto_nabil.png" alt="Profile" />
                </div>
              </div>
            </div>

            <Resume />
            <GithubContributions />
            <CardGrid title="My Projects" items={projects} />
            <CertificateMarquee items={certificates} />
          </div>
        </section>

        <section id="contact" className="section-light">
          <Marquee />
          <div id="Halaman_Contact">
            <BigTitle roles={["Graphic Designer", "UI/UX Designer"]} top="Thank" topClass="Thank" bottom="You" bottomClass="You" />
          </div>
        </section>
      </main>

      <Effects />
    </>
  );
}
