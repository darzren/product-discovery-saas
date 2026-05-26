import type { Phase } from "./phase-detector";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

export interface SessionState {
  apiKey: string;
  initiativeName: string;
  initiativeDescription: string;
  messages: Message[];
  currentPhase: Phase;
}

const SESSION_KEY = "pd_session";

export function saveSession(state: SessionState): void {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
  } catch {
    // sessionStorage might be unavailable (private browsing limits, etc.)
  }
}

export function loadSession(): SessionState | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SessionState;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}
