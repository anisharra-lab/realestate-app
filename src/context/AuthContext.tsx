"use client"; // context must be a client component — it uses useState

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import {
  type Role,
  type User,
  type SessionUser,
  getUsers,
  saveUsers,
  getSession,
  saveSession,
} from "@/lib/auth";

// ── What the context exposes to every component ────────────────────────────

type AuthContextType = {
  user: SessionUser | null; // null means "not logged in"
  login: (email: string, password: string) => string | null; // returns error message or null
  signup: (name: string, email: string, password: string, role: Role) => string | null;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

// ── Provider — wrap your whole app with this once in layout.tsx ────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);

  // On first load, restore the session from localStorage
  useEffect(() => {
    setUser(getSession());
  }, []);

  function login(email: string, password: string): string | null {
    const users = getUsers();
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) return "Wrong email or password.";

    const session: SessionUser = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
    };
    saveSession(session);
    setUser(session);
    return null; // null means success
  }

  function signup(
    name: string,
    email: string,
    password: string,
    role: Role
  ): string | null {
    const users = getUsers();
    if (users.find((u) => u.email === email)) {
      return "An account with that email already exists.";
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role,
    };
    saveUsers([...users, newUser]);

    const session: SessionUser = {
      id: newUser.id,
      name,
      email,
      role,
    };
    saveSession(session);
    setUser(session);
    return null;
  }

  function logout() {
    saveSession(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook — call useAuth() in any client component to get auth state ─────────

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
