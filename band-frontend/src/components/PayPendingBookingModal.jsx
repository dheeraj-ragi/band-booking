import { useState } from "react";
import API from "../api/axios";
import { extractEnvelopeData, getApiErrorMessage } from "../utils/apiEnvelope";
import Modal from "./Modal";
import Spinner from "./Spinner";
import { formatShowScheduleOneLine } from "../utils/showTimeFormat";

export default function PayPendingBookingModal({ booking, isOpen, onClose, onToast, onPaid }) {
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setLoading(false);
    onClose?.();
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
          message: "Payment successful. Your QR ticket will appear shortly.",
        });
        handleClose();
        onPaid?.();
      } else {
        onToast?.({
          type: "error",
          message: "Payment did not complete. This reservation was released.",
        });
        handleClose();
        onPaid?.();
      }
    } catch (err) {
      onToast?.({ type: "error", message: getApiErrorMessage(err, "Payment failed.") });
    } finally {
      setLoading(false);
    }
  };

  if (!booking) return null;

  const show = booking.show;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Complete payment"
      footer={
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
      }
    >
      <div className="space-y-3 text-sm text-slate-300">
        <p>
          Booking <span className="font-mono text-violet-200">#{booking.id}</span> —{" "}
          <span className="text-white">{booking.tickets_count}</span> ticket(s)
        </p>
        {show && (
          <div className="rounded-lg border border-white/10 bg-black/35 px-3 py-2">
            <p className="font-semibold text-white">{show.title}</p>
            <p className="mt-1 text-xs text-slate-400">
              {show.venue} · {formatShowScheduleOneLine(show.show_time)}
            </p>
          </div>
        )}
        <p className="text-xs text-slate-500">
          Simulated payment. After success you will see your QR on My Bookings and receive a
          confirmation email.
        </p>
      </div>
    </Modal>
  );
}
