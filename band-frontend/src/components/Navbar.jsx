import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [isSolid, setIsSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setIsSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDoc = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [menuOpen]);

  const navLinkClass = ({ isActive }) =>
    `relative text-sm font-medium uppercase tracking-[0.18em] text-slate-200/90 transition hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-violet-400 after:transition-transform hover:after:scale-x-100 ${
      isActive ? "after:scale-x-100 text-white" : ""
    }`;

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-40 flex min-h-[var(--site-header-offset)] items-center transition-all duration-300 ${
        isSolid
          ? "border-b border-white/15 bg-black/75 backdrop-blur-xl"
          : "border-b border-transparent bg-black/25 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:gap-6 sm:px-8 sm:py-5">
        <div className="flex min-w-0 flex-wrap items-center gap-4 sm:gap-6">
          <NavLink to="/" className={navLinkClass}>
            Shows
          </NavLink>
          {isAuthenticated && (
            <>
              <NavLink to="/my-bookings" className={navLinkClass}>
                My Bookings
              </NavLink>
              {isAdmin && (
                <NavLink to="/admin/dashboard" className={navLinkClass}>
                  Admin
                </NavLink>
              )}
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <Link
            to="/"
            className="flex items-center rounded-lg border border-white/10 bg-black/30 p-1.5 transition hover:border-white/25 hover:bg-black/45 sm:p-2"
            title="Jammers — home"
          >
            <img
              src="/images/jammers-logo.png"
              alt=""
              width={200}
              height={60}
              className="h-9 w-auto sm:h-11"
              decoding="async"
            />
            <span className="sr-only">Jammers — home</span>
          </Link>

          {!isAuthenticated ? (
            <div className="flex items-center gap-3 sm:gap-4">
              <NavLink to="/login" className={navLinkClass}>
                Login
              </NavLink>
              <NavLink to="/register" className={navLinkClass}>
                Register
              </NavLink>
            </div>
          ) : (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 rounded-lg border border-white/15 bg-black/35 px-3 py-2 text-sm text-white transition hover:bg-black/50"
                aria-expanded={menuOpen}
                aria-haspopup="true"
              >
                <span className="max-w-[120px] truncate sm:max-w-[160px]">{user.name}</span>
                <span className="text-slate-400" aria-hidden>
                  ▾
                </span>
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-white/15 bg-zinc-950/95 py-2 shadow-2xl backdrop-blur-xl">
                  <div className="border-b border-white/10 px-4 py-3">
                    <p className="truncate font-medium text-white">{user.name}</p>
                    <p className="truncate text-xs text-slate-400">{user.email}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-violet-300">
                      {user.role || "user"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/profile");
                    }}
                    className="block w-full px-4 py-2.5 text-left text-sm text-slate-200 hover:bg-white/5"
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="block w-full px-4 py-2.5 text-left text-sm text-rose-300 hover:bg-white/5"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
