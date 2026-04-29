import { useState } from "react";
import API from "../api/axios";
import { useNavigate, useLocation } from "react-router-dom";
import Toast from "../components/Toast";
import AuthShell from "../components/AuthShell";
import { extractAuthToken, getApiErrorMessage } from "../utils/apiEnvelope";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { loginFromResponse } = useAuth();

  const from = location.state?.from || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      const res = await API.post("/login", form);
      const token = extractAuthToken(res);
      if (!token) {
        setToast({ type: "error", message: "No token in response. Check API format." });
        return;
      }
      loginFromResponse(res);
      setToast({ type: "success", message: "Welcome back." });
      navigate(from === "/login" ? "/" : from, { replace: true });
    } catch (error) {
      setToast({ type: "error", message: getApiErrorMessage(error, "Login failed") });
      console.error(error.response?.data || error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Toast toast={toast} onClose={() => setToast(null)} />
      <AuthShell
        title="Login"
        subtitle="Sign in to access bookings and tickets."
        altActionText="Need an account?"
        altActionLabel="Register"
        altActionTo="/register"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-white/20 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none transition focus:border-violet-400"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-lg border border-white/20 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none transition focus:border-violet-400"
            required
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-violet-900/35 transition hover:scale-[1.02] hover:shadow-violet-500/40 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Signing In..." : "Login"}
          </button>
        </form>
      </AuthShell>
    </>
  );
}
