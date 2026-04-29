import { useEffect, useState } from "react";
import API from "../../api/axios";
import { extractEnvelopeData } from "../../utils/apiEnvelope";
import { getApiErrorMessage } from "../../utils/apiEnvelope";
import Spinner from "../../components/Spinner";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get("/admin/analytics")
      .then((res) => setStats(extractEnvelopeData(res)))
      .catch((e) => setError(getApiErrorMessage(e, "Failed to load analytics.")))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner className="h-10 w-10" />
      </div>
    );
  }

  if (error) {
    return <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-200">{error}</p>;
  }

  const cards = [
    { label: "Total shows", value: stats?.total_shows ?? 0 },
    { label: "Total bookings", value: stats?.total_bookings ?? 0 },
    { label: "Confirmed bookings", value: stats?.confirmed_bookings ?? 0 },
    { label: "Sold out shows", value: stats?.sold_out_shows ?? 0 },
    {
      label: "Revenue (simulated)",
      value: `₹${Number(stats?.revenue ?? 0).toLocaleString("en-IN")}`,
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-wide text-white sm:text-3xl">Dashboard</h1>
      <p className="mt-2 text-slate-400">Overview of your booking platform.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-2xl border border-white/10 bg-black/35 p-5 backdrop-blur-md"
          >
            <p className="text-xs uppercase tracking-wider text-slate-500">{c.label}</p>
            <p className="mt-2 text-2xl font-bold text-white">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
