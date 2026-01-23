const updates = [
  {
    id: "UPD-204",
    title: "Q2 covenants uploaded for Sable Energy",
    time: "18m ago",
    owner: "G. Ortega"
  },
  {
    id: "UPD-203",
    title: "Municipal bond surveillance run complete",
    time: "1h ago",
    owner: "Automated"
  },
  {
    id: "UPD-199",
    title: "New liquidity memo posted for Northwind Logistics",
    time: "3h ago",
    owner: "A. Monroe"
  }
];

const alerts = [
  {
    id: "ALT-77",
    label: "Leverage breach in Orion Telecom",
    severity: "High",
    status: "Open"
  },
  {
    id: "ALT-74",
    label: "Water utility downgrade watch",
    severity: "Medium",
    status: "Monitoring"
  }
];

const docs = [
  {
    id: "DOC-893",
    name: "Evercrest Healthcare - FY24 Audit",
    type: "PDF",
    updated: "Yesterday"
  },
  {
    id: "DOC-878",
    name: "City of Red Harbor - CAFR",
    type: "PDF",
    updated: "2d ago"
  },
  {
    id: "DOC-861",
    name: "Bluewood Housing - Covenant Pack",
    type: "XLSX",
    updated: "4d ago"
  }
];

const ratingChanges = [
  {
    id: "RT-31",
    entity: "Kestrel Utilities",
    change: "BBB+ → BBB",
    driver: "Storm exposure"
  },
  {
    id: "RT-30",
    entity: "Westbridge County",
    change: "AA- → AA",
    driver: "Reserves above plan"
  },
  {
    id: "RT-28",
    entity: "Ivory Coast Shipping",
    change: "BBB → BBB-",
    driver: "Refinancing risk"
  }
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Dashboard</p>
        <h1 className="text-2xl font-semibold text-slate-100">Credit Analysis Hub</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Live snapshot of the credit desk. Recent activity, document intelligence, and
          rating surveillance at a glance.
        </p>
      </header>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-100">Recent Updates</h2>
            <span className="tag">Live</span>
          </div>
          <div className="space-y-3">
            {updates.map((update) => (
              <div key={update.id} className="rounded border border-slate-800 p-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-100">{update.title}</p>
                    <p className="text-[11px] text-slate-500">{update.owner}</p>
                  </div>
                  <span className="text-[11px] text-slate-500">{update.time}</span>
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-wide text-cyan-400">
                  {update.id}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-100">Open Alerts</h2>
            <span className="tag">2 active</span>
          </div>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="rounded border border-slate-800 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-100">{alert.label}</p>
                  <span className="text-[11px] text-slate-400">{alert.severity}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{alert.status}</span>
                  <span className="text-cyan-400">{alert.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-100">Recent Documents</h2>
            <span className="tag">Archive</span>
          </div>
          <div className="space-y-3">
            {docs.map((doc) => (
              <div key={doc.id} className="rounded border border-slate-800 p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-100">{doc.name}</p>
                    <p className="text-[11px] text-slate-500">{doc.type}</p>
                  </div>
                  <span className="text-[11px] text-slate-500">{doc.updated}</span>
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-wide text-cyan-400">
                  {doc.id}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-100">Recent Rating Changes</h2>
            <span className="tag">Last 7 days</span>
          </div>
          <div className="space-y-3">
            {ratingChanges.map((rating) => (
              <div key={rating.id} className="rounded border border-slate-800 p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-100">{rating.entity}</p>
                    <p className="text-[11px] text-slate-500">{rating.driver}</p>
                  </div>
                  <span className="text-xs text-cyan-400">{rating.change}</span>
                </div>
                <div className="mt-2 text-[11px] uppercase tracking-wide text-slate-500">
                  {rating.id}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
