import Link from "next/link";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/entities", label: "Entities" },
  { href: "/alerts", label: "Alerts" },
  { href: "/admin/import/ratings", label: "Import Ratings" }
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-800 bg-slate-950 px-4 py-6">
      <div className="mb-8">
        <div className="text-xs uppercase tracking-[0.3em] text-cyan-400">Credit</div>
        <div className="text-lg font-semibold text-slate-100">Analysis Hub</div>
        <p className="mt-2 text-[11px] text-slate-500">MVP terminal console</p>
      </div>
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between rounded border border-slate-800 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-500 hover:text-cyan-300"
          >
            <span>{item.label}</span>
            <span className="text-[11px] text-slate-600">/</span>
          </Link>
        ))}
      </nav>
      <div className="mt-6 border-t border-slate-800 pt-4 text-[11px] text-slate-500">
        <div className="flex items-center justify-between">
          <span>Operator</span>
          <span className="text-cyan-400">Active</span>
        </div>
        <div className="mt-2">Session: 18h 24m</div>
      </div>
    </aside>
  );
}
