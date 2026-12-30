import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <a href="/" className="text-2xl font-bold text-emerald-700">
          Rentzy
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <a href="/" className="text-sm font-medium text-slate-700 hover:text-emerald-700">
            Home
          </a>
          <a href="/dashboard" className="text-sm font-medium text-slate-700 hover:text-emerald-700">
            Dashboard
          </a>
          <a href="/about" className="text-sm font-medium text-slate-700 hover:text-emerald-700">
            About
          </a>
          <a href="/login" className="text-sm font-medium text-slate-700 hover:text-emerald-700">
            Login
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/login"
            className="hidden rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 md:inline-block"
          >
            Sign In
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-lg text-slate-700 md:hidden"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            <a href="/" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Home
            </a>
            <a href="/dashboard" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Dashboard
            </a>
            <a href="/about" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              About
            </a>
            <a href="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Login
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
