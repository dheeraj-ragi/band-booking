import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../api/axios";
import Toast from "../../components/Toast";
import Spinner from "../../components/Spinner";
import { extractEnvelopeData, getApiErrorMessage } from "../../utils/apiEnvelope";

function toDatetimeLocalValue(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function AdminShowForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: "",
    venue: "",
    show_time: "",
    max_seats: 100,
  });

  useEffect(() => {
    if (!isEdit) return;
    API.get(`/admin/shows/${id}`)
      .then((res) => {
        const s = extractEnvelopeData(res);
        if (s) {
          setForm({
            title: s.title || "",
            venue: s.venue || "",
            show_time: toDatetimeLocalValue(s.show_time),
            max_seats: s.max_seats ?? 100,
          });
        }
      })
      .catch((e) => setToast({ type: "error", message: getApiErrorMessage(e) }))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        max_seats: Number(form.max_seats),
        show_time: new Date(form.show_time).toISOString(),
      };
      if (isEdit) {
        await API.put(`/admin/shows/${id}`, payload);
        setToast({ type: "success", message: "Show updated." });
      } else {
        await API.post("/admin/shows", payload);
        setToast({ type: "success", message: "Show created." });
      }
      navigate("/admin/shows", { replace: true });
    } catch (err) {
      setToast({ type: "error", message: getApiErrorMessage(err, "Save failed.") });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner className="h-10 w-10" />
      </div>
    );
  }

  return (
    <div>
      <Toast toast={toast} onClose={() => setToast(null)} />
      <h1 className="text-2xl font-bold tracking-wide text-white sm:text-3xl">
        {isEdit ? "Edit show" : "Create show"}
      </h1>
      <form
        onSubmit={submit}
        className="mt-8 max-w-xl space-y-4 rounded-2xl border border-white/10 bg-black/35 p-6 backdrop-blur-md"
      >
        <label className="block text-sm text-slate-400">
          Title
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="mt-1 w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2.5 text-white outline-none focus:border-violet-400"
          />
        </label>
        <label className="block text-sm text-slate-400">
          Venue
          <input
            required
            value={form.venue}
            onChange={(e) => setForm({ ...form, venue: e.target.value })}
            className="mt-1 w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2.5 text-white outline-none focus:border-violet-400"
          />
        </label>
        <label className="block text-sm text-slate-400">
          Date & time
          <input
            type="datetime-local"
            required
            value={form.show_time}
            onChange={(e) => setForm({ ...form, show_time: e.target.value })}
            className="mt-1 w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2.5 text-white outline-none focus:border-violet-400"
          />
        </label>
        <label className="block text-sm text-slate-400">
          Max seats
          <input
            type="number"
            required
            min={1}
            value={form.max_seats}
            onChange={(e) => setForm({ ...form, max_seats: e.target.value })}
            className="mt-1 w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2.5 text-white outline-none focus:border-violet-400"
          />
        </label>
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {submitting ? "Saving…" : isEdit ? "Update show" : "Create show"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/shows")}
            className="rounded-lg border border-white/20 px-5 py-2.5 text-sm text-slate-200 hover:bg-white/5"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
