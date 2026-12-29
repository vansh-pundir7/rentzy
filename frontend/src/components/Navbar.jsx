import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen((currentValue) => !currentValue);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <a href="/" className="text-xl font-bold text-green-700">
          Rentzy
        </a>

        <div className="hidden items-center gap-7 md:flex">
          <a href="/" className="text-sm font-medium text-slate-700">
            Home
          </a>
          <a href="/dashboard" className="text-sm font-medium text-slate-700">
            Dashboard
          </a>
          <a href="/about" className="text-sm font-medium text-slate-700">
            About
          </a>
          <a href="/login" className="text-sm font-medium text-slate-700">
            Login
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/login"
            className="hidden rounded-full bg-green-700 px-4 py-2 text-sm font-semibold text-white md:inline-flex"
          >
            Sign in
          </a>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 md:hidden"
          >
            {isMenuOpen ? "×" : "☰"}
          </button>

          <div className="hidden h-10 w-10 place-items-center rounded-full bg-slate-100 font-bold text-green-700 md:grid">
            P
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white md:hidden"
        >
          <div className="grid gap-2 px-4 py-4">
            <a
              href="/"
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700"
            >
              Home
            </a>
            <a
              href="/dashboard"
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700"
            >
              Dashboard
            </a>
            <a
              href="/about"
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700"
            >
              About
            </a>
            <a
              href="/login"
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700"
            >
              Login
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}