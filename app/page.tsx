import Link from "next/link";
import SiteNav from "../components/SiteNav";

const features = [
  {
    title: "Accurate tempo",
    text: "Dial in any tempo from 20 to 300 BPM with a slider or direct input.",
  },
  {
    title: "Time signatures",
    text: "Practice in 4/4, 3/4, 2/4 or 6/8 with an accented first beat.",
  },
  {
    title: "Tap tempo",
    text: "Tap along to a song and the metronome finds the BPM for you.",
  },
  {
    title: "Practice history",
    text: "Log in to keep a record of your practice sessions on this device.",
  },
];

const ctaBase = {
  padding: "14px 28px",
  borderRadius: 12,
  fontSize: "1.125rem",
  fontWeight: 700,
  textDecoration: "none",
};

export default function Home() {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignSelf: "flex-start",
      }}
    >
      <SiteNav />
      <main
        style={{
          flex: 1,
          width: "100%",
          maxWidth: 880,
          margin: "0 auto",
          padding: "clamp(24px, 8vw, 72px) clamp(16px, 5vw, 32px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h1 style={{ fontSize: "clamp(2rem, 7vw, 3.5rem)", fontWeight: 800 }}>
            Keep perfect time
          </h1>
          <p style={{ color: "#9ca3af", fontSize: "1.125rem" }}>
            A simple, accurate metronome for guitar and any other instrument.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <Link
            href="/metronome"
            style={{ ...ctaBase, background: "#22c55e", color: "#fff" }}
          >
            Start practicing
          </Link>
          <Link
            href="/login"
            style={{ ...ctaBase, background: "#374151", color: "#d1d5db" }}
          >
            Log in
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
            width: "100%",
            textAlign: "left",
          }}
        >
          {features.map((f) => (
            <div
              key={f.title}
              style={{ background: "#1f2937", borderRadius: 16, padding: 20 }}
            >
              <h2 style={{ fontSize: "1.125rem", marginBottom: 8 }}>
                {f.title}
              </h2>
              <p style={{ color: "#9ca3af", fontSize: "0.95rem" }}>{f.text}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
