import BlockTitle from "./BlockTitle";

// Grafik kontribusi GitHub, diambil di server lewat GitHub GraphQL API (token tidak pernah sampai ke browser).
const USERNAME = "Nabilafsar";

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

// Warna per tingkat kontribusi, disesuaikan dengan tema hitam-putih
const LEVEL_COLOR = {
  NONE: "#1a1a1a",
  FIRST_QUARTILE: "#4d4d4d",
  SECOND_QUARTILE: "#808080",
  THIRD_QUARTILE: "#b3b3b3",
  FOURTH_QUARTILE: "#ffffff",
};

async function getCalendar() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.warn("GITHUB_TOKEN belum diisi di .env.local, grafik kontribusi tidak ditampilkan.");
    return null;
  }
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: QUERY, variables: { login: USERNAME } }),
      next: { revalidate: 3600 }, // perbarui data paling lama tiap 1 jam
    });
    const json = await res.json();
    if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors ?? json));
    return json.data.user.contributionsCollection.contributionCalendar;
  } catch (err) {
    console.error("Gagal mengambil kontribusi GitHub:", err);
    return null;
  }
}

export default async function GithubContributions() {
  const calendar = await getCalendar();
  if (!calendar) return null; // kalau gagal, bagian ini disembunyikan saja agar halaman tetap jalan

  return (
    <div className="github-contrib">
      <BlockTitle>GitHub Contributions</BlockTitle>
      <p className="github-contrib-total scroll-reveal">
        {calendar.totalContributions} contributions in the last year ·{" "}
        <a href={`https://github.com/${USERNAME}`} target="_blank">@{USERNAME}</a>
      </p>
      <div className="scroll-reveal">
        <div className="github-contrib-panel">
          <div className="github-contrib-scroll">
            <div className="github-contrib-grid" style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, 1fr)` }}>
              {calendar.weeks.map((week, wi) => (
                <div className="github-contrib-week" key={wi}>
                  {week.contributionDays.map((day) => (
                    <div
                      key={day.date}
                      className="github-contrib-day"
                      style={{ backgroundColor: LEVEL_COLOR[day.contributionLevel] }}
                      data-tip={`${day.contributionCount} contribution${day.contributionCount === 1 ? "" : "s"} · ${new Date(day.date).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}`}
                      aria-label={`${day.contributionCount} contributions on ${day.date}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="github-contrib-legend">
            Less
            {Object.values(LEVEL_COLOR).map((c) => (
              <span key={c} className="github-contrib-legend-box" style={{ backgroundColor: c }} />
            ))}
            More
          </div>
        </div>
      </div>
    </div>
  );
}
