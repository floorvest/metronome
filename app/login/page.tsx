"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SiteNav from "../../components/SiteNav";
import { login } from "../../utils/auth";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    login(username);
    router.push("/history");
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SiteNav />
      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 16,
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            maxWidth: 380,
            padding: "clamp(16px, 5vw, 32px)",
            background: "#1f2937",
            borderRadius: 16,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <h1 style={{ fontSize: "1.5rem" }}>Log in</h1>
          <p style={{ color: "#9ca3af", fontSize: "0.875rem" }}>
            Choose a name to keep your practice history. History is stored in
            this browser only.
          </p>
          <label htmlFor="username" style={{ fontSize: "0.875rem" }}>
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #4b5563",
              background: "#111827",
              color: "#f9fafb",
              fontSize: "1rem",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px 0",
              borderRadius: 12,
              border: "none",
              background: "#facc15",
              color: "#111827",
              fontSize: "1rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Log in
          </button>
        </form>
      </main>
    </div>
  );
}
