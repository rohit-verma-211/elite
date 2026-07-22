import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ user, onSignIn, onSignOut }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const homeLinks = [
    { href: "/#home",     label: "Home" },
    { href: "/#markets",  label: "Markets" },
    { href: "/#research", label: "Research" },
    { href: "/#trading",  label: "Trading" },
    { href: "/#about",    label: "About Us" },
  ];

  return (
    <nav className="bg-[#ecedf8] fixed w-full top-0 left-0 text-black z-50 shadow-sm">
      <div className="w-full flex justify-between items-center px-5 py-3">

        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="https://elitebrokedge.live/src/images/6.png"
            alt="Elitebrokedge Logo"
            className="h-9 w-auto"
            onError={e => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
          <div className="h-9 w-9 bg-blue-900 rounded-full items-center justify-center hidden">
            <span className="text-white font-bold text-sm">EB</span>
          </div>
          <span className="text-xl font-bold">Elitebrokedge Securities</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-5">
          {homeLinks.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-blue-600 transition text-sm font-medium"
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/stocks"
            className={`text-sm font-medium transition ${
              location.pathname.startsWith("/stocks") ? "text-blue-700 font-bold" : "hover:text-blue-600"
            }`}
          >
            Stocks
          </Link>
          <Link
            to="/careers"
            className={`text-sm font-medium transition ${
              !isHome ? "text-blue-700 font-bold" : "hover:text-blue-600"
            }`}
          >
            Careers
          </Link>

          {user ? (
            <div className="flex items-center space-x-2 ml-2">
              {user.picture && (
                <img src={user.picture} alt={user.name} className="h-8 w-8 rounded-full" />
              )}
              <span className="text-sm font-medium text-blue-900 max-w-[110px] truncate">
                {user.name}
              </span>
              <button
                onClick={onSignOut}
                className="px-3 py-1.5 bg-gray-200 text-blue-900 rounded-lg text-sm font-semibold hover:bg-[#d3d7f2] transition"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={onSignIn}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-semibold hover:bg-[#d3d7f2] transition shadow-sm"
            >
              <svg className="h-4 w-4 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Sign in with Google</span>
            </button>
          )}
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 rounded text-blue-900"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-blue-800 text-white px-4 py-3 space-y-1">
          {homeLinks.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="block py-2 hover:text-blue-300 transition text-sm"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/stocks"
            className="block py-2 hover:text-blue-300 transition text-sm"
            onClick={() => setMenuOpen(false)}
          >
            Stocks
          </Link>
          <Link
            to="/careers"
            className="block py-2 hover:text-blue-300 transition text-sm"
            onClick={() => setMenuOpen(false)}
          >
            Careers
          </Link>
          <div className="pt-2 border-t border-blue-600">
            {user ? (
              <button onClick={() => { onSignOut(); setMenuOpen(false); }} className="w-full text-left py-2 hover:text-blue-300 text-sm">
                Sign Out ({user.name})
              </button>
            ) : (
              <button onClick={() => { onSignIn(); setMenuOpen(false); }} className="w-full text-left py-2 hover:text-blue-300 text-sm">
                Sign in with Google
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
