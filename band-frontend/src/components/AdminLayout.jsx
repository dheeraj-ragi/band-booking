import { NavLink, Outlet } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `block rounded-lg px-4 py-2.5 text-sm font-medium tracking-wide transition ${
    isActive
      ? "bg-violet-500/25 text-white"
      : "text-slate-300 hover:bg-white/5 hover:text-white"
  }`;

export default function AdminLayout() {
  return (
    <div className="mx-auto flex min-h-screen max-w-7xl gap-8 px-5 pb-20 pt-[calc(var(--site-header-offset)+1.25rem)] sm:px-8">
      <aside className="hidden w-56 shrink-0 lg:block">
        <div className="sticky top-[calc(var(--site-header-offset)+1rem)] rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-xl">
          <p className="premium-heading mb-3 px-2 text-[10px] text-violet-300">Admin</p>
          <nav className="flex flex-col gap-1">
            <NavLink to="/admin/dashboard" className={linkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/admin/shows/new" className={linkClass}>
              Create Show
            </NavLink>
            <NavLink to="/admin/shows" className={linkClass}>
              All Shows
            </NavLink>
            <NavLink to="/admin/bookings" className={linkClass}>
              Bookings
            </NavLink>
          </nav>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          <NavLink
            to="/admin/dashboard"
            className="whitespace-nowrap rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-200"
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/admin/shows/new"
            className="whitespace-nowrap rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-200"
          >
            Create
          </NavLink>
          <NavLink
            to="/admin/shows"
            className="whitespace-nowrap rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-200"
          >
            Shows
          </NavLink>
          <NavLink
            to="/admin/bookings"
            className="whitespace-nowrap rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-200"
          >
            Bookings
          </NavLink>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
