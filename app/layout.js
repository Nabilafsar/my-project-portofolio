import "./globals.css";

export const metadata = {
  title: "Portofolio - Nabil Afsar Riswanda",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Pasang tema sebelum halaman tampil supaya tidak berkedip */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.dataset.theme = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");`,
          }}
        />
        {/* Intro diputar setiap halaman dibuka, kecuali link langsung ke section lain (mis. /#projects) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if (!location.hash || location.hash === "#home") { history.scrollRestoration = "manual"; document.documentElement.dataset.intro = "play"; }`,
          }}
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
