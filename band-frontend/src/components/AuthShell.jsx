import { Link } from "react-router-dom";

export default function AuthShell({
  title,
  subtitle,
  altActionText,
  altActionLabel,
  altActionTo,
  children,
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 pt-[calc(var(--site-header-offset)+1.25rem)] sm:px-8">
      <div className="w-full max-w-md rounded-2xl bg-gradient-to-br from-violet-500/50 via-rose-500/15 to-transparent p-[1px]">
        <section className="glass-card rounded-2xl p-7 sm:p-8">
          <p className="premium-heading text-xs text-violet-300">Member Access</p>
          <h1 className="mt-2 text-3xl font-bold tracking-wide text-white">{title}</h1>
          <p className="mt-2 text-sm text-slate-300">{subtitle}</p>
          <div className="mt-6">{children}</div>
          <p className="mt-6 text-sm text-slate-400">
            {altActionText}{" "}
            <Link to={altActionTo} className="text-violet-300 hover:text-violet-200">
              {altActionLabel}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
