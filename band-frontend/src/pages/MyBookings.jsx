import { useCallback, useEffect, useState } from "react";
import API from "../api/axios";
import Toast from "../components/Toast";
import Spinner from "../components/Spinner";
import Modal from "../components/Modal";
import PayPendingBookingModal from "../components/PayPendingBookingModal";
import { extractListFromResponse, getApiErrorMessage } from "../utils/apiEnvelope";
import { storageUrl } from "../config";
import { formatShowSchedule, formatShowScheduleOneLine } from "../utils/showTimeFormat";

function isPaidConfirmed(b) {
  const paid = b.payment_status === "success" || b.payment_status === "paid";
  return paid && b.status === "confirmed";
}

function needsPayment(b) {
  return b.status === "pending";
}

function PaymentBadge({ status }) {
  const ok = status === "success" || status === "paid";
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${
        ok ? "bg-emerald-500/20 text-emerald-200" : "bg-amber-500/20 text-amber-200"
      }`}
    >
      {ok ? "Paid" : "Pending payment"}
    </span>
  );
}

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [qrModalBooking, setQrModalBooking] = useState(null);
  const [payModalBooking, setPayModalBooking] = useState(null);

  const loadBookings = useCallback(() => {
    setIsLoading(true);
    API.get("/my-bookings")
      .then((res) => setBookings(extractListFromResponse(res)))
      .catch((error) => {
        const message =
          error.response?.status === 401
            ? "Please login first to view bookings."
            : getApiErrorMessage(error, "Failed to load bookings.");
        setToast({ type: "error", message });
        console.error(error.response?.data || error.message);
      })
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.14 }
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [bookings, isLoading]);

  const qrHref = qrModalBooking?.qr_code ? storageUrl(qrModalBooking.qr_code) : "";

  return (
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-[calc(var(--site-header-offset)+1.25rem)] sm:px-8">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <PayPendingBookingModal
        booking={payModalBooking}
        isOpen={!!payModalBooking}
        onClose={() => setPayModalBooking(null)}
        onToast={setToast}
        onPaid={loadBookings}
      />
      <Modal
        isOpen={!!qrModalBooking}
        title="Your ticket"
        onClose={() => setQrModalBooking(null)}
        footer={
          <>
            <button
              type="button"
              onClick={() => setQrModalBooking(null)}
              className="rounded-lg border border-white/20 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
            >
              Close
            </button>
            {qrHref ? (
              <a
                href={qrHref}
                download={`jammers-ticket-${qrModalBooking.id}.svg`}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-violet-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-400"
              >
                Download QR
              </a>
            ) : null}
          </>
        }
      >
        {qrModalBooking && (
          <div className="space-y-5">
            <div className="rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-slate-300">
              <p className="text-xs uppercase tracking-wider text-slate-500">Booking</p>
              <p className="mt-1 font-medium text-white">#{qrModalBooking.id}</p>
              <p className="mt-3 text-white">
                {qrModalBooking.show?.title ?? `Show #${qrModalBooking.show_id}`}
              </p>
              <p className="mt-1 text-slate-400">{qrModalBooking.show?.venue}</p>
              {qrModalBooking.show?.show_time ? (
                <p className="mt-1 text-xs text-slate-500">
                  {formatShowScheduleOneLine(qrModalBooking.show.show_time)}
                </p>
              ) : null}
              <p className="mt-3 text-slate-400">
                Tickets: <span className="text-white">{qrModalBooking.tickets_count}</span>
              </p>
            </div>
            {qrHref ? (
              <div className="flex flex-col items-center rounded-xl border border-white/15 bg-white/5 p-6">
                <img
                  src={qrHref}
                  alt={`QR for booking ${qrModalBooking.id}`}
                  className="h-52 w-52 rounded-xl bg-white p-3 shadow-xl"
                />
                <p className="mt-3 text-center text-xs text-slate-400">
                  Show this code at the venue gate. Same file is attached in your confirmation email.
                </p>
              </div>
            ) : null}
          </div>
        )}
      </Modal>
      <section className="reveal mb-9 text-left" data-reveal>
        <p className="premium-heading text-xs text-violet-300">Account</p>
        <h1 className="mt-2 text-3xl font-bold tracking-wide text-white sm:text-4xl">
          My Bookings
        </h1>
        <p className="mt-3 text-slate-300">
          Complete payment on any pending reservation to unlock your QR ticket. Failed payments are
          removed from this list and seats are released.
        </p>
      </section>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner className="h-10 w-10" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {bookings.map((b) => {
            const sched = b.show?.show_time ? formatShowSchedule(b.show.show_time) : null;
            return (
            <div
              key={b.id}
              className="reveal rounded-2xl border-2 border-dashed border-white/25 bg-gradient-to-br from-violet-500/15 to-rose-500/10 p-[1px] shadow-xl shadow-black/40"
              data-reveal
            >
              <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md">
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-violet-400 to-fuchsia-500" />
                <div className="pl-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="premium-heading text-[10px] text-slate-500">
                        E-ticket
                      </p>
                      <h2 className="mt-1 text-xl font-bold text-white">
                        {b.show?.title ?? `Show #${b.show_id}`}
                      </h2>
                      <p className="mt-1 text-sm text-slate-400">{b.show?.venue}</p>
                      {sched ? (
                        <div className="mt-1 space-y-0.5">
                          <p className="text-xs text-slate-300">{sched.line1}</p>
                          {sched.line2 ? (
                            <p className="text-xs text-slate-500">{sched.line2}</p>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                    <PaymentBadge status={b.payment_status} />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-4 border-t border-dashed border-white/15 pt-4 text-sm text-slate-300">
                    <span>
                      Tickets: <strong className="text-white">{b.tickets_count}</strong>
                    </span>
                    <span>
                      Booking:{" "}
                      <strong className="text-white capitalize">{b.status}</strong>
                    </span>
                    {b.is_checked_in && (
                      <span className="text-emerald-300">Checked in</span>
                    )}
                  </div>

                  <div className="mt-6 space-y-3">
                    {needsPayment(b) ? (
                      <button
                        type="button"
                        onClick={() => setPayModalBooking(b)}
                        className="w-full rounded-xl border border-amber-400/50 bg-amber-500/15 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-amber-100 transition hover:border-amber-300/70 hover:bg-amber-500/25"
                      >
                        Complete payment
                      </button>
                    ) : null}
                    {isPaidConfirmed(b) && b.qr_code ? (
                      <button
                        type="button"
                        onClick={() => setQrModalBooking(b)}
                        className="w-full rounded-xl border border-violet-400/40 bg-violet-500/15 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-violet-100 transition hover:border-violet-300/60 hover:bg-violet-500/25"
                      >
                        View ticket &amp; QR
                      </button>
                    ) : null}
                    {isPaidConfirmed(b) && !b.qr_code ? (
                      <p className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-center text-xs text-slate-400">
                        Your QR is being generated — refresh in a moment.
                      </p>
                    ) : null}
                  </div>

                  <p className="mt-4 text-center text-[10px] uppercase tracking-[0.25em] text-violet-300/90">
                    Admit one
                  </p>
                </div>
              </article>
            </div>
          );
          })}
        </div>
      )}

      {!isLoading && bookings.length === 0 && (
        <p className="glass-card rounded-2xl p-8 text-center text-slate-300">
          You do not have any bookings yet.
        </p>
      )}
    </main>
  );
}
