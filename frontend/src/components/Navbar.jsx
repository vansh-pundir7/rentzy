import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <NavLink to="/" end className="text-2xl font-bold text-emerald-700">
          Rentzy
        </NavLink>

        <div className="hidden items-center gap-6 md:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-sm hover:text-emerald-700 ${
                isActive ? "font-semibold text-emerald-700" : "font-medium text-slate-700"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `text-sm hover:text-emerald-700 ${
                isActive ? "font-semibold text-emerald-700" : "font-medium text-slate-700"
              }`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `text-sm hover:text-emerald-700 ${
                isActive ? "font-semibold text-emerald-700" : "font-medium text-slate-700"
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `text-sm hover:text-emerald-700 ${
                isActive ? "font-semibold text-emerald-700" : "font-medium text-slate-700"
              }`
            }
          >
            Login
          </NavLink>
        </div>

        <div className="flex items-center gap-3">
          <NavLink
            to="/login"
            className="hidden rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 md:inline-block"
          >
            Sign In
          </NavLink>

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
            <NavLink
              to="/"
              end
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm hover:bg-slate-100 ${
                  isActive ? "font-semibold text-emerald-700" : "font-medium text-slate-700"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/dashboard"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm hover:bg-slate-100 ${
                  isActive ? "font-semibold text-emerald-700" : "font-medium text-slate-700"
                }`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm hover:bg-slate-100 ${
                  isActive ? "font-semibold text-emerald-700" : "font-medium text-slate-700"
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm hover:bg-slate-100 ${
                  isActive ? "font-semibold text-emerald-700" : "font-medium text-slate-700"
                }`
              }
            >
              Login
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}
