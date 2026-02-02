import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="text-xl font-bold">
            <Link to="/">AllBook</Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-blue-400">
              Katalog Buku
            </Link>
            <Link to="/books/create" className="hover:text-blue-400">
              Tambah Katalog
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute left-0 top-full w-full bg-slate-700 px-4 py-3 space-y-2 shadow-lg z-50">
          <Link
            to="/"
            className="block hover:text-blue-400"
            onClick={() => setOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            to="/books/create"
            className="block hover:text-blue-400"
            onClick={() => setOpen(false)}
          >
            Tambah Katalog
          </Link>
        </div>
      )}
    </nav>
  );
}
