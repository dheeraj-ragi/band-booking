import { useEffect, useState } from "react";
import API from "../../api/axios";
import Toast from "../../components/Toast";
import Spinner from "../../components/Spinner";
import { extractListFromResponse, getApiErrorMessage } from "../../utils/apiEnvelope";

function badgeClass(ok) {
  return ok
    ? "bg-emerald-500/15 text-emerald-200"
    : "bg-amber-500/15 text-amber-200";
}

export default function AdminBookings() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    API.get("/admin/bookings")
      .then((res) => setRows(extractListFromResponse(res)))
      .catch((e) => setToast({ type: "error", message: getApiErrorMessage(e) }))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Toast toast={toast} onClose={() => setToast(null)} />
      <h1 className="text-2xl font-bold tracking-wide text-white sm:text-3xl">Bookings</h1>
      <p className="mt-1 text-slate-400">All customer reservations and payment state.</p>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner className="h-10 w-10" />
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-black/30">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Show</th>
                <th className="px-4 py-3">Tickets</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Booking</th>
                <th className="px-4 py-3">Check-in</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-200">
              {rows.map((b) => (
                <tr key={b.id} className="hover:bg-white/5">
                  <td className="px-4 py-3 font-mono text-slate-400">#{b.id}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">{b.user?.name ?? "—"}</div>
                    <div className="text-xs text-slate-500">{b.user?.email}</div>
                  </td>
                  <td className="px-4 py-3">{b.show?.title ?? `Show #${b.show_id}`}</td>
                  <td className="px-4 py-3">{b.tickets_count}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${badgeClass(b.payment_status === "success")}`}>
                      {b.payment_status || "pending"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{b.status}</td>
                  <td className="px-4 py-3">
                    {b.is_checked_in ? (
                      <span className="text-emerald-300">Yes</span>
                    ) : (
                      <span className="text-slate-500">No</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            <p className="p-8 text-center text-slate-500">No bookings yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
