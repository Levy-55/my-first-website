const overview = {
  name: "Northwind Logistics",
  type: "Corporate",
  sector: "Transportation",
  rating: "BBB",
  outlook: "Stable",
  lastReviewed: "2024-07-15",
  analyst: "G. Ortega"
};

const documents = [
  {
    id: "DOC-892",
    title: "FY24 Covenant Compliance",
    status: "Reviewed",
    updated: "2 days ago"
  },
  {
    id: "DOC-881",
    title: "Liquidity Memo",
    status: "Pending",
    updated: "5 days ago"
  }
];

const notes = [
  {
    id: "NOTE-51",
    title: "Covenant headroom narrowing",
    author: "A. Monroe",
    time: "Yesterday"
  }
];

const metrics = [
  { label: "Net leverage", value: "3.4x" },
  { label: "EBITDA margin", value: "21%" },
  { label: "Liquidity runway", value: "13 months" },
  { label: "Debt maturity", value: "Q1 2026" }
];

const ratings = [
  {
    agency: "Internal",
    grade: "BBB",
    trend: "Stable",
    date: "2024-06-30"
  },
  {
    agency: "Moody's",
    grade: "Baa2",
    trend: "Stable",
    date: "2024-05-12"
  }
];

const alerts = [
  {
    id: "ALT-73",
    message: "Leverage covenant at 4.0x vs 4.5x limit",
    severity: "Medium"
  },
  {
    id: "ALT-68",
    message: "Upcoming maturity review due in 21 days",
    severity: "Low"
  }
];

export default function EntityDetailPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Entity Detail</p>
          <h1 className="text-2xl font-semibold text-slate-100">{overview.name}</h1>
          <p className="text-sm text-slate-400">
            {overview.type} · {overview.sector}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="tag">Rating: {overview.rating}</span>
          <span className="tag">Outlook: {overview.outlook}</span>
          <span className="tag">Analyst: {overview.analyst}</span>
          <span className="tag">Last reviewed: {overview.lastReviewed}</span>
        </div>
      </header>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="card space-y-3 lg:col-span-2">
          <h2 className="text-sm font-semibold text-slate-100">Overview</h2>
          <p className="text-sm text-slate-400">
            Northwind Logistics operates a diversified freight network with exposure to
            consumer demand and fuel pricing. Monitoring focus remains on liquidity buffers
            and covenant compliance through FY24.
          </p>
          <div className="grid gap-2 md:grid-cols-2">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded border border-slate-800 p-3">
                <p className="text-[11px] uppercase tracking-wide text-slate-500">
                  {metric.label}
                </p>
                <p className="text-lg text-cyan-400">{metric.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card space-y-3">
          <h2 className="text-sm font-semibold text-slate-100">Ratings</h2>
          {ratings.map((rating) => (
            <div key={rating.agency} className="rounded border border-slate-800 p-3">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-100">{rating.agency}</p>
                <span className="text-xs text-cyan-400">{rating.grade}</span>
              </div>
              <div className="mt-2 text-[11px] text-slate-500">
                Trend: {rating.trend} · {rating.date}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="card space-y-3">
          <h2 className="text-sm font-semibold text-slate-100">Documents</h2>
          {documents.length === 0 ? (
            <p className="text-sm text-slate-500">No documents uploaded yet.</p>
          ) : (
            documents.map((doc) => (
              <div key={doc.id} className="rounded border border-slate-800 p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-100">{doc.title}</p>
                    <p className="text-[11px] text-slate-500">{doc.status}</p>
                  </div>
                  <span className="text-[11px] text-slate-500">{doc.updated}</span>
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-wide text-cyan-400">
                  {doc.id}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="card space-y-3">
          <h2 className="text-sm font-semibold text-slate-100">Notes</h2>
          {notes.length === 0 ? (
            <p className="text-sm text-slate-500">No analyst notes captured yet.</p>
          ) : (
            notes.map((note) => (
              <div key={note.id} className="rounded border border-slate-800 p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-100">{note.title}</p>
                    <p className="text-[11px] text-slate-500">{note.author}</p>
                  </div>
                  <span className="text-[11px] text-slate-500">{note.time}</span>
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-wide text-cyan-400">
                  {note.id}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="card space-y-3">
          <h2 className="text-sm font-semibold text-slate-100">Alerts</h2>
          {alerts.length === 0 ? (
            <p className="text-sm text-slate-500">No open alerts for this entity.</p>
          ) : (
            alerts.map((alert) => (
              <div key={alert.id} className="rounded border border-slate-800 p-3">
                <p className="text-sm text-slate-100">{alert.message}</p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Severity: {alert.severity}</span>
                  <span className="text-cyan-400">{alert.id}</span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="card space-y-3">
          <h2 className="text-sm font-semibold text-slate-100">Metrics</h2>
          <div className="rounded border border-dashed border-slate-800 p-4 text-sm text-slate-500">
            Metrics history charts will appear here once data pipelines are connected.
          </div>
        </div>
      </section>
    </div>
  );
}
