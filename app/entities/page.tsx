import Link from "next/link";

const entities = [
  {
    id: "northwind-logistics",
    name: "Northwind Logistics",
    type: "Corporate",
    sector: "Transportation",
    rating: "BBB",
    outlook: "Stable"
  },
  {
    id: "sable-energy",
    name: "Sable Energy",
    type: "Corporate",
    sector: "Energy",
    rating: "BB+",
    outlook: "Negative"
  },
  {
    id: "red-harbor",
    name: "City of Red Harbor",
    type: "Municipal",
    sector: "General Obligation",
    rating: "AA-",
    outlook: "Positive"
  },
  {
    id: "bluewood-housing",
    name: "Bluewood Housing Authority",
    type: "Municipal",
    sector: "Housing",
    rating: "A+",
    outlook: "Stable"
  }
];

const filters = ["Corporate", "Municipal", "Investment Grade", "High Yield", "Watchlist"];

export default function EntitiesPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Entities</p>
        <h1 className="text-2xl font-semibold text-slate-100">Coverage Universe</h1>
        <p className="mt-2 text-sm text-slate-400">
          Search corporates and municipals with sector, outlook, and rating filters.
        </p>
      </header>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="card space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <input className="input" placeholder="Search entities, tickers, or IDs" />
            <select className="input md:max-w-[220px]">
              <option>Sort: Coverage Priority</option>
              <option>Sort: Rating (High → Low)</option>
              <option>Sort: Rating (Low → High)</option>
              <option>Sort: Last Updated</option>
            </select>
          </div>
          <div className="grid gap-3">
            {entities.map((entity) => (
              <Link
                key={entity.id}
                href={`/entities/${entity.id}`}
                className="rounded border border-slate-800 p-4 transition hover:border-cyan-500"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-100">{entity.name}</h3>
                    <p className="text-[11px] text-slate-500">{entity.type}</p>
                  </div>
                  <span className="text-xs text-cyan-400">{entity.rating}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-slate-400">
                  <span className="tag">{entity.sector}</span>
                  <span className="tag">Outlook: {entity.outlook}</span>
                  <span className="tag">Coverage: Active</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="card space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">Filters</h2>
            <p className="text-[11px] text-slate-500">Quick slices of the universe.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                className="rounded border border-slate-800 px-3 py-1 text-[11px] text-slate-300 hover:border-cyan-500 hover:text-cyan-300"
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="rounded border border-dashed border-slate-800 p-3 text-[11px] text-slate-500">
            Create custom filters once coverage lists are imported.
          </div>
        </div>
      </section>
    </div>
  );
}
