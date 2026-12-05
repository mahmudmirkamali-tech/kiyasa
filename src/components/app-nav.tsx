import { Link } from "@tanstack/react-router";

export function AppNav() {
  return (
    <nav className="mb-6 flex items-center justify-between gap-3">
      <p className="text-sm font-semibold text-accent">دستیار محمود</p>
      <div className="flex rounded-full border border-line bg-surface p-1 text-sm">
        <Link
          to="/"
          className="rounded-full px-4 py-2 text-ink"
          activeProps={{ className: "rounded-full bg-accent px-4 py-2 text-accent-ink" }}
          activeOptions={{ exact: true }}
        >
          فرم
        </Link>
        <Link
          to="/tasks"
          className="rounded-full px-4 py-2 text-ink"
          activeProps={{ className: "rounded-full bg-accent px-4 py-2 text-accent-ink" }}
        >
          وظایف
        </Link>
      </div>
    </nav>
  );
}
