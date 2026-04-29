import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { extractEnvelopeData, getApiErrorMessage } from "../utils/apiEnvelope";
import Modal from "./Modal";
import Spinner from "./Spinner";
import { formatShowScheduleOneLine } from "../utils/showTimeFormat";

const TICKET_PRICE = 500;

export default function BookingModal({ show, isOpen, onClose, onToast }) {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState(1);
  const [step, setStep] = useState("pick");
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);

  const total = tickets * TICKET_PRICE;

  const reset = () => {
    setTickets(1);
    setStep("pick");
    setBooking(null);
    setLoading(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const createBooking = async () => {
    if (!show) return;
    setLoading(true);
    try {
      const res = await API.post("/book", {
        show_id: show.id,
        tickets_count: tickets,
      });
      const b = extractEnvelopeData(res);
      if (!b?.id) throw new Error("Invalid booking response");
      setBooking(b);
      setStep("pay");
      onToast?.({ type: "success", message: "Booking created. Complete payment to confirm." });
    } catch (err) {
      onToast?.({ type: "error", message: getApiErrorMessage(err, "Could not create booking.") });
    } finally {
      setLoading(false);
    }
  };

  const pay = async () => {
    if (!booking?.id) return;
    setLoading(true);
    try {
      const res = await API.post(`/pay/${booking.id}`);
      const b = extractEnvelopeData(res);
      if (b?.payment_status === "success") {
        onToast?.({
          type: "success",
          message: "Payment successful. Ticket sent to your email.",
        });
        handleClose();
        navigate("/my-bookings", { replace: true });
      } else {
        onToast?.({
          type: "error",
          message: "Payment did not complete. Please try booking again.",
        });
        handleClose();
        navigate("/my-bookings", { replace: true });
      }
    } catch (err) {
      onToast?.({ type: "error", message: getApiErrorMessage(err, "Payment failed.") });
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={step === "pick" ? "Book tickets" : "Pay now"}
      footer={
        step === "pick" ? (
          <>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-white/20 px-4 py-2 text-sm text-slate-200 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={loading || show.status === "sold_out"}
              onClick={createBooking}
              className="rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-2 text-sm font-semibold text-white shadow-lg disabled:opacity-60"
            >
              {loading ? "Processing…" : "Continue to payment"}
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-white/20 px-4 py-2 text-sm text-slate-200 hover:bg-white/5"
            >
              Later
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={pay}
              className="rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-2 text-sm font-semibold text-white shadow-lg disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <Spinner className="h-4 w-4" /> Paying…
                </span>
              ) : (
                "Pay now"
              )}
            </button>
          </>
        )
      }
    >
      {step === "pick" ? (
        <div className="space-y-4">
          <p className="text-sm text-slate-300">
            <span className="font-semibold text-white">{show.title}</span>
            <br />
            {show.venue} · {formatShowScheduleOneLine(show.show_time)}
          </p>
          <label className="block text-sm text-slate-400">
            Number of tickets
            <select
              value={tickets}
              onChange={(e) => setTickets(Number(e.target.value))}
              className="mt-2 w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2.5 text-white outline-none focus:border-violet-400"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm">
            Total:{" "}
            <span className="font-semibold text-violet-200">
              ₹{total.toLocaleString("en-IN")}
            </span>{" "}
            <span className="text-slate-500">(demo pricing)</span>
          </p>
        </div>
      ) : (
        <div className="space-y-3 text-sm">
          <p>
            Booking <span className="font-mono text-violet-200">#{booking?.id}</span> —{" "}
            {tickets} ticket(s)
          </p>
          <p className="text-slate-400">
            Simulated payment. On success you will receive a confirmation email with your QR
            ticket.
          </p>
        </div>
      )}
    </Modal>
  );
}
