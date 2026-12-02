"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SiteNav from "../../components/SiteNav";
import {
  AUTH_EVENT,
  clearHistory,
  getHistory,
  getUser,
  HistoryEntry,
} from "../../utils/auth";

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export default function HistoryPage() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<string | null>(null);
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const sync = () => {
      const u = getUser();
      setUser(u);
      setEntries(u ? getHistory(u) : []);
      setReady(true);
    };
    sync();
    window.addEventListener(AUTH_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(AUTH_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const linkStyle = { color: "#facc15" };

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
          maxWidth: 640,
          margin: "0 auto",
          padding: "clamp(16px, 5vw, 40px)",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <h1 style={{ fontSize: "1.75rem" }}>Practice history</h1>
        {!ready ? null : !user ? (
          <p style={{ color: "#9ca3af" }}>
            <Link href="/login" style={linkStyle}>
              Log in
            </Link>{" "}
            to see your practice history.
          </p>
        ) : entries.length === 0 ? (
          <p style={{ color: "#9ca3af" }}>
            No sessions yet, {user}.{" "}
            <Link href="/metronome" style={linkStyle}>
              Start practicing
            </Link>
            .
          </p>
        ) : (
          <>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              {entries.map((e) => (
                <li
                  key={e.id}
                  style={{
                    background: "#1f2937",
                    borderRadius: 12,
                    padding: "12px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 8,
                  }}
                >
                  <span>{new Date(e.startedAt).toLocaleString()}</span>
                  <span style={{ color: "#9ca3af" }}>
                    {e.bpm} BPM · {e.timeSignature} ·{" "}
                    {formatDuration(e.durationSec)}
                  </span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                clearHistory(user);
                setEntries([]);
              }}
              style={{
                alignSelf: "flex-start",
                background: "#374151",
                color: "#d1d5db",
                border: "none",
                borderRadius: 8,
                padding: "8px 14px",
                cursor: "pointer",
              }}
            >
              Clear history
            </button>
          </>
        )}
      </main>
    </div>
  );
}
