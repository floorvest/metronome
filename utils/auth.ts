// Client-side only "account" and practice history storage.
// The site is a static export (no backend), so data lives in localStorage
// of the current browser.

export interface HistoryEntry {
  id: string;
  startedAt: number; // epoch ms
  durationSec: number;
  bpm: number;
  timeSignature: string;
}

const USER_KEY = "metronome:user";
const HISTORY_PREFIX = "metronome:history:";
const MAX_ENTRIES = 200;

function hasStorage(): boolean {
  return typeof window !== "undefined" && !!window.localStorage;
}

export function getUser(): string | null {
  if (!hasStorage()) return null;
  return window.localStorage.getItem(USER_KEY);
}

export function login(username: string): void {
  if (!hasStorage()) return;
  window.localStorage.setItem(USER_KEY, username.trim());
}

export function logout(): void {
  if (!hasStorage()) return;
  window.localStorage.removeItem(USER_KEY);
}

export function getHistory(username: string): HistoryEntry[] {
  if (!hasStorage()) return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_PREFIX + username);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addHistory(
  username: string,
  entry: Omit<HistoryEntry, "id">
): void {
  if (!hasStorage()) return;
  const list = getHistory(username);
  list.unshift({ ...entry, id: `${entry.startedAt}-${list.length}` });
  window.localStorage.setItem(
    HISTORY_PREFIX + username,
    JSON.stringify(list.slice(0, MAX_ENTRIES))
  );
}

export function clearHistory(username: string): void {
  if (!hasStorage()) return;
  window.localStorage.removeItem(HISTORY_PREFIX + username);
}
