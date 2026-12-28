// Judul dengan efek masuk: balok oranye menyapu dari kiri ke kanan lalu membuka tulisannya.
// Mulai jalan saat judul terlihat di layar (kelas "revealed" dipasang Effects.js), gerakannya ada di globals.css.
// Pakai: <BlockTitle>My Projects</BlockTitle>, atau tambah `script` supaya huruf pertamanya huruf sambung.
export default function BlockTitle({ as: Tag = "h2", script = false, className = "", style, children }) {
  let col = 0; // kolom balok menyambung antar kata, jadi sapuannya terasa satu gerakan

  const words = children.split(" ").map((word, w) => {
    const start = col;
    const cols = Math.max(2, Math.round(word.length * 1.1));
    col += cols;
    return (
      <span className="block-word" key={w} style={{ "--start": start, "--cols": cols }}>
        <span className="block-word-text">
          {script && w === 0 ? <><em>{word[0]}</em>{word.slice(1)}</> : word}
        </span>
        <span className="block-word-cover" aria-hidden="true">
          {Array.from({ length: cols * 2 }, (_, i) => (
            // --jitter: sedikit tidak serempak supaya tepi sapuannya bergerigi seperti piksel
            <span key={i} style={{ "--col": start + Math.floor(i / 2), "--jitter": (i * 7) % 5 }} />
          ))}
        </span>
      </span>
    );
  });

  return (
    <Tag className={`block-title ${className}`} style={style}>
      {words.flatMap((w, i) => (i ? [" ", w] : [w]))}
    </Tag>
  );
}
