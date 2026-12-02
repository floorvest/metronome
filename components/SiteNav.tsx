"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AUTH_EVENT, getUser, logout } from "../utils/auth";

const styles = {
  nav: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap" as const,
    gap: 12,
    padding: "16px clamp(16px, 5vw, 32px)",
    borderBottom: "1px solid #1f2937",
  },
  brand: {
    color: "#facc15",
    fontWeight: 700,
    fontSize: "1.25rem",
    textDecoration: "none",
  },
  links: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap" as const,
    gap: 16,
  },
  link: {
    color: "#d1d5db",
    textDecoration: "none",
    fontSize: "1rem",
  },
  user: {
    color: "#9ca3af",
    fontSize: "0.875rem",
  },
  button: {
    background: "#374151",
    color: "#d1d5db",
    border: "none",
    borderRadius: 8,
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: "0.875rem",
  },
};

export default function SiteNav() {
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setUser(getUser());
    sync();
    window.addEventListener(AUTH_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(AUTH_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <nav style={styles.nav}>
      <Link href="/" style={styles.brand}>
        Metronome
      </Link>
      <div style={styles.links}>
        <Link href="/metronome" style={styles.link}>
          Play
        </Link>
        <Link href="/history" style={styles.link}>
          History
        </Link>
        {user ? (
          <>
            <span style={styles.user}>{user}</span>
            <button style={styles.button} onClick={() => logout()}>
              Log out
            </button>
          </>
        ) : (
          <Link href="/login" style={styles.link}>
            Log in
          </Link>
        )}
      </div>
    </nav>
  );
}
