import { Component } from "react";
import { Link } from "react-router-dom";

export default class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-5 py-24 text-center">
          <div className="glass-card rounded-2xl border border-rose-500/30 bg-rose-500/10 px-8 py-10">
            <h1 className="text-xl font-bold tracking-wide text-white">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm text-slate-300">
              This page hit an unexpected error. You can go home or try loading again.
            </p>
            {import.meta.env.DEV && this.state.error?.message && (
              <pre className="mt-4 max-h-32 overflow-auto rounded-lg bg-black/40 p-3 text-left text-xs text-rose-200/90">
                {this.state.error.message}
              </pre>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={this.handleRetry}
                className="rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
              >
                Try again
              </button>
              <Link
                to="/"
                className="rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
              >
                Back home
              </Link>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
