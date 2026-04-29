import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <main className="mx-auto max-w-lg px-5 pb-20 pt-[calc(var(--site-header-offset)+1.25rem)] sm:px-8">
      <p className="premium-heading text-xs text-violet-300">Account</p>
      <h1 className="mt-2 text-3xl font-bold tracking-wide text-white">Profile</h1>

      <div className="mt-8 rounded-2xl border border-white/15 bg-black/40 p-6 backdrop-blur-xl">
        <dl className="space-y-4 text-sm">
          <div>
            <dt className="text-slate-500">Name</dt>
            <dd className="mt-1 font-medium text-white">{user.name}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Email</dt>
            <dd className="mt-1 font-medium text-white">{user.email}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Role</dt>
            <dd className="mt-1">
              <span className="rounded-full bg-violet-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-200">
                {user.role || "user"}
              </span>
            </dd>
          </div>
        </dl>
      </div>

      <Link
        to="/"
        className="mt-8 inline-block text-sm text-violet-300 hover:text-violet-200"
      >
        ← Back to shows
      </Link>
    </main>
  );
}
