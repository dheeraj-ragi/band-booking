import { useEffect } from "react";

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timeout = setTimeout(onClose, 2800);
    return () => clearTimeout(timeout);
  }, [toast, onClose]);

  if (!toast) return null;

  const tone =
    toast.type === "error"
      ? "border-rose-400/60 bg-rose-500/10 text-rose-100"
      : "border-emerald-400/60 bg-emerald-500/10 text-emerald-100";

  return (
    <div className="fixed right-4 top-[calc(var(--site-header-offset)+0.5rem)] z-50 sm:right-6">
      <div
        className={`glass-card min-w-64 rounded-xl border px-4 py-3 shadow-2xl shadow-black/40 ${tone}`}
      >
        <p className="text-sm tracking-wide">{toast.message}</p>
      </div>
    </div>
  );
}
