// The three roles in the app — each sees different UI
export type Role = "buyer" | "agent" | "admin";

// Full user record stored in localStorage under the "users" key
export type User = {
  id: string;
  name: string;
  email: string;
  password: string; // plaintext — fine for a demo, not for production
  role: Role;
};

// What we store in the session (no password)
export type SessionUser = Omit<User, "password">;

// ── Read / write all registered users ──────────────────────────────────────

export function getUsers(): User[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem("eg_users");
  return raw ? (JSON.parse(raw) as User[]) : [];
}

export function saveUsers(users: User[]): void {
  localStorage.setItem("eg_users", JSON.stringify(users));
}

// ── Read / write the currently logged-in session ───────────────────────────

export function getSession(): SessionUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("eg_session");
  return raw ? (JSON.parse(raw) as SessionUser) : null;
}

export function saveSession(user: SessionUser | null): void {
  if (user) {
    localStorage.setItem("eg_session", JSON.stringify(user));
  } else {
    localStorage.removeItem("eg_session");
  }
}
