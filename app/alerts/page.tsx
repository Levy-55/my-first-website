const alerts = [
  {
    id: "ALT-77",
    entity: "Orion Telecom",
    summary: "Leverage covenant breach detected",
    sentiment: "Bad",
    severity: "High",
    status: "Open"
  },
  {
    id: "ALT-75",
    entity: "City of Red Harbor",
    summary: "Budget variance trending favorable",
    sentiment: "Good",
    severity: "Low",
    status: "Monitoring"
  },
  {
    id: "ALT-71",
    entity: "Sable Energy",
    summary: "Liquidity drawdown requested",
    sentiment: "Neutral",
    severity: "Medium",
    status: "Open"
  }
];

const sentiments = ["Good", "Neutral", "Bad"];
const severities = ["Low", "Medium", "High"];
const statuses = ["Open", "Monitoring", "Closed"];

export default function AlertsPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Alerts Center</p>
        <h1 className="text-2xl font-semibold text-slate-100">Alerts & Actions</h1>
        <p className="mt-2 text-sm text-slate-400">
          Prioritize emerging credit signals with filters and acknowledgements.
        </p>
      </header>

      <section className="grid gap-4 lg:grid-cols-[1fr_2fr]">
        <div className="card space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">Filters</h2>
            <p className="text-[11px] text-slate-500">Slice by sentiment, severity, or status.</p>
          </div>
          <div className="space-y-3">
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-wide text-slate-500">Sentiment</p>
              <div className="flex flex-wrap gap-2">
                {sentiments.map((item) => (
                  <button
                    key={item}
                    className="rounded border border-slate-800 px-3 py-1 text-[11px] text-slate-300 hover:border-cyan-500 hover:text-cyan-300"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-wide text-slate-500">Severity</p>
              <div className="flex flex-wrap gap-2">
                {severities.map((item) => (
                  <button
                    key={item}
                    className="rounded border border-slate-800 px-3 py-1 text-[11px] text-slate-300 hover:border-cyan-500 hover:text-cyan-300"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-wide text-slate-500">Status</p>
              <div className="flex flex-wrap gap-2">
                {statuses.map((item) => (
                  <button
                    key={item}
                    className="rounded border border-slate-800 px-3 py-1 text-[11px] text-slate-300 hover:border-cyan-500 hover:text-cyan-300"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded border border-dashed border-slate-800 p-3 text-[11px] text-slate-500">
            Alerts filters will sync with saved views once accounts are linked.
          </div>
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <div key={alert.id} className="card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-100">{alert.entity}</p>
                  <p className="text-[11px] text-slate-500">{alert.summary}</p>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="tag">{alert.sentiment}</span>
                  <span className="tag">{alert.severity}</span>
                  <span className="tag">{alert.status}</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[11px]">
                <span className="text-slate-500">Alert ID: {alert.id}</span>
                <div className="flex gap-2">
                  <button className="rounded border border-slate-800 px-3 py-1 text-slate-300 hover:border-cyan-500 hover:text-cyan-300">
                    Acknowledge
                  </button>
                  <button className="rounded border border-slate-800 px-3 py-1 text-slate-300 hover:border-cyan-500 hover:text-cyan-300">
                    Close
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
