import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/axios";
import Toast from "../../components/Toast";
import Spinner from "../../components/Spinner";
import { extractListFromResponse, getApiErrorMessage } from "../../utils/apiEnvelope";
import { formatShowSchedule } from "../../utils/showTimeFormat";

export default function AdminShows() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const load = () => {
    setLoading(true);
    API.get("/admin/shows")
      .then((res) => setShows(extractListFromResponse(res)))
      .catch((e) => setToast({ type: "error", message: getApiErrorMessage(e) }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete this show? Bookings may be affected.")) return;
    setDeletingId(id);
    try {
      await API.delete(`/admin/shows/${id}`);
      setToast({ type: "success", message: "Show deleted." });
      load();
    } catch (e) {
      setToast({ type: "error", message: getApiErrorMessage(e, "Delete failed.") });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <Toast toast={toast} onClose={() => setToast(null)} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-wide text-white sm:text-3xl">All shows</h1>
          <p className="mt-1 text-slate-400">Manage venues, capacity, and schedule.</p>
        </div>
        <Link
          to="/admin/shows/new"
          className="rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-lg"
        >
          + New show
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner className="h-10 w-10" />
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-black/30">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Venue</th>
                <th className="px-4 py-3">When</th>
                <th className="px-4 py-3">Seats</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              {shows.map((s) => {
                const soldOut = s.booked_seats >= s.max_seats;
                const sched = formatShowSchedule(s.show_time);
                return (
                  <tr key={s.id} className="hover:bg-white/5">
                    <td className="px-4 py-3 font-medium text-white">{s.title}</td>
                    <td className="px-4 py-3">{s.venue}</td>
                    <td className="px-4 py-3 text-sm text-slate-400">
                      {sched ? (
                        <span className="block">
                          <span className="block text-slate-300">{sched.line1}</span>
                          {sched.line2 ? (
                            <span className="block text-xs text-slate-500">{sched.line2}</span>
                          ) : null}
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {s.booked_seats} / {s.max_seats}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          soldOut ? "bg-rose-500/20 text-rose-200" : "bg-emerald-500/15 text-emerald-200"
                        }`}
                      >
                        {soldOut ? "Sold out" : "Open"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        to={`/admin/shows/${s.id}/edit`}
                        className="mr-3 text-violet-300 hover:text-violet-200"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        disabled={deletingId === s.id}
                        onClick={() => remove(s.id)}
                        className="text-rose-300 hover:text-rose-200 disabled:opacity-50"
                      >
                        {deletingId === s.id ? "…" : "Delete"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {shows.length === 0 && (
            <p className="p-8 text-center text-slate-500">No shows yet. Create one.</p>
          )}
        </div>
      )}
    </div>
  );
}
