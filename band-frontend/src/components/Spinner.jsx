export default function Spinner({ className = "h-8 w-8" }) {
  return (
    <div
      className={`inline-block animate-spin rounded-full border-2 border-violet-500/30 border-t-violet-400 ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
