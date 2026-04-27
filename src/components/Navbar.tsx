"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// Colour for each role badge
const ROLE_STYLE = {
  buyer: "bg-blue-100 text-blue-700",
  agent: "bg-purple-100 text-purple-700",
  admin: "bg-red-100 text-red-700",
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight text-zinc-900">
          EstateGuard
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium text-zinc-600">
          <Link href="/listings" className="hover:text-zinc-900">
            Browse
          </Link>

          {/* "New Listing" button — only agents and admins see this */}
          {user && (user.role === "agent" || user.role === "admin") && (
            <Link
              href="/listings/new"
              className="rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-zinc-700 transition-colors"
            >
              + New Listing
            </Link>
          )}

          {/* When logged in: show name, role badge, and a sign-out button */}
          {user ? (
            <div className="flex items-center gap-3">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${ROLE_STYLE[user.role]}`}
              >
                {user.role}
              </span>
              <span className="text-zinc-800">{user.name}</span>
              <button
                onClick={handleLogout}
                className="text-zinc-400 hover:text-zinc-700 transition-colors"
              >
                Sign out
              </button>
            </div>
          ) : (
            /* When not logged in: show sign-in and sign-up links */
            <div className="flex items-center gap-4">
              <Link href="/login" className="hover:text-zinc-900">
                Sign in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-700 transition-colors"
              >
                Sign up
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
