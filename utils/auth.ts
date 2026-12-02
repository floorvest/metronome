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

export interface MetronomeSettings {
  bpm: number;
  timeSignature: string;
}

const USER_KEY = "metronome:user";
const HISTORY_PREFIX = "metronome:history:";
const SETTINGS_KEY = "metronome:settings";
const MAX_ENTRIES = 200;

// Fired on window whenever the logged-in user changes in this tab.
export const AUTH_EVENT = "metronome:auth-change";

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
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function logout(): void {
  if (!hasStorage()) return;
  window.localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function getSettings(): MetronomeSettings | null {
  if (!hasStorage()) return null;
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.bpm === "number" &&
      typeof parsed.timeSignature === "string"
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveSettings(settings: MetronomeSettings): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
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
