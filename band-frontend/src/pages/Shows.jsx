import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Toast from "../components/Toast";
import BookingModal from "../components/BookingModal";
import { useAuth } from "../context/AuthContext";
import { extractListFromResponse } from "../utils/apiEnvelope";
import { formatShowSchedule } from "../utils/showTimeFormat";

export default function Shows() {
  const [shows, setShows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [modalShow, setModalShow] = useState(null);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoading(true);
    API.get("/shows")
      .then((res) => setShows(extractListFromResponse(res)))
      .catch((error) => {
        console.error(error.response?.data || error.message);
        setToast({ type: "error", message: "Failed to load shows." });
      })
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.14 }
    );

    // Rebind reveals after async show cards render.
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [shows, isLoading]);

  const openBook = (show) => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/" } });
      return;
    }
    setModalShow(show);
  };

  return (
    <main className="relative z-10 pb-20">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <BookingModal
        show={modalShow}
        isOpen={Boolean(modalShow)}
        onClose={() => setModalShow(null)}
        onToast={setToast}
      />

      <section className="relative flex min-h-[100dvh] min-h-screen items-center px-5 pt-[calc(var(--site-header-offset)+1.25rem)] sm:px-8">
        <div className="mx-auto w-full max-w-6xl text-left">
          <p className="premium-heading mb-5 text-xs font-semibold text-violet-200 [text-shadow:0_1px_12px_rgba(0,0,0,0.9)]">
            Hyderabad's Multi-Genre Powerhouse
          </p>
          <h1 className="premium-heading max-w-4xl text-4xl font-black leading-tight text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.85)] sm:text-6xl lg:text-7xl">
            JAMMERS
          </h1>
          <p className="mt-5 max-w-2xl text-base text-slate-100/95 [text-shadow:0_1px_16px_rgba(0,0,0,0.85)] sm:text-lg">
            Feel the music live with Telugu, Bollywood, and fusion sounds at full
            intensity. Jammers brings bold stage energy through every set.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#shows-section"
              className="rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-violet-900/40 transition hover:scale-[1.03] hover:shadow-violet-500/30"
            >
              Book Tickets
            </a>
            <a
              href="#about-section"
              className="rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold tracking-wide text-slate-100 transition hover:scale-[1.03] hover:bg-white/10"
            >
              About Jammers
            </a>
          </div>
        </div>
      </section>

      <section id="about-section" className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <div
          className="reveal overflow-hidden rounded-3xl bg-gradient-to-r from-violet-500/35 via-fuchsia-500/12 to-rose-500/20 p-[1px]"
          data-reveal
        >
          <article className="glass-card p-7 text-left sm:p-10">
            <p className="premium-heading text-xs text-violet-300">About The Band</p>
            <h2 className="mt-3 text-3xl font-bold tracking-wide text-white sm:text-4xl">
              Jamming Truly Since Day One
            </h2>
            <p className="mt-5 max-w-4xl text-slate-300">
              Jammers is a five-piece regional band from Hyderabad led by vocalist
              Krishna Tejasvi. Known for high-energy performances, the band blends
              Telugu roots with Bollywood, blues, rock, and folk to create a fresh,
              unmistakable sound.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-sm">
                <p className="text-xs tracking-[0.2em] text-slate-400">GIGS</p>
                <p className="mt-2 text-2xl font-bold text-white">1000+</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-sm">
                <p className="text-xs tracking-[0.2em] text-slate-400">BASED IN</p>
                <p className="mt-2 text-2xl font-bold text-white">Hyderabad</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-sm">
                <p className="text-xs tracking-[0.2em] text-slate-400">SIGNATURE</p>
                <p className="mt-2 text-lg font-bold text-white">The Quiet Set</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-sm">
                <p className="text-xs tracking-[0.2em] text-slate-400">TOURS</p>
                <p className="mt-2 text-lg font-bold text-white">Borderless Tour</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-black/30 p-5 backdrop-blur-sm">
                <p className="premium-heading text-[11px] text-slate-400">Members</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-200">
                  <li>Krishna Tejasvi - Vocals</li>
                  <li>Shashank Bhaskaruni - Drums</li>
                  <li>Naren RKS - Keyboard</li>
                  <li>Chinna Swamy - Guitar</li>
                  <li>Jagadish Chintala - Bass</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-white/15 bg-black/30 p-5 backdrop-blur-sm">
                <p className="premium-heading text-[11px] text-slate-400">Highlights</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-200">
                  <li>Top performances at Rangbhoomi Spaces and major venues</li>
                  <li>Popular "Jamming Truly" event experiences</li>
                  <li>Corporate and public gigs across India and abroad</li>
                  <li>
                    Follow: @Jammers.official on Instagram and Band Jammers on YouTube
                  </li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="shows-section" className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
        <div className="reveal mb-10 text-left" data-reveal>
          <p className="premium-heading text-xs text-violet-300">Upcoming Shows</p>
          <h2 className="mt-2 text-3xl font-bold tracking-wide text-white sm:text-4xl">
            Reserve your spot
          </h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, idx) => (
              <div
                key={idx}
                className="glass-card h-56 animate-pulse rounded-2xl border border-white/10"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shows.map((show) => {
              const sched = formatShowSchedule(show.show_time);
              return (
              <div
                key={show.id}
                className="reveal rounded-2xl bg-gradient-to-br from-violet-500/50 via-rose-500/20 to-transparent p-[1px] shadow-xl shadow-black/30 transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-violet-500/20"
                data-reveal
              >
                <article className="glass-card h-full rounded-2xl p-6 text-left">
                  <p className="premium-heading text-[11px] text-slate-400">Live Set</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-wide text-white">
                    {show.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-300">{show.venue}</p>
                  {sched ? (
                    <div className="mt-2 space-y-0.5">
                      <p className="text-sm font-medium text-slate-200">{sched.line1}</p>
                      {sched.line2 ? (
                        <p className="text-sm text-slate-400">{sched.line2}</p>
                      ) : null}
                    </div>
                  ) : null}
                  <p className="mt-5 text-sm text-slate-200">
                    Seats left:{" "}
                    <span className="font-semibold text-violet-300">
                      {show.available_seats}
                    </span>
                  </p>

                  {show.status === "sold_out" ? (
                    <button
                      disabled
                      className="mt-7 w-full cursor-not-allowed rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold tracking-wide text-slate-400"
                    >
                      Sold Out
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openBook(show)}
                      className="mt-7 w-full rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-violet-900/30 transition hover:scale-[1.02] hover:shadow-violet-500/35"
                    >
                      Book now
                    </button>
                  )}
                </article>
              </div>
            );
            })}
          </div>
        )}
        {!isLoading && shows.length === 0 && (
          <p className="glass-card rounded-2xl p-8 text-center text-slate-300">
            No shows announced yet. Check back soon.
          </p>
        )}
      </section>
    </main>
  );
}