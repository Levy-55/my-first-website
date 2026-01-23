export default function RatingsImportPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Admin</p>
        <h1 className="text-2xl font-semibold text-slate-100">Ratings Import</h1>
        <p className="mt-2 text-sm text-slate-400">
          Upload agency ratings to populate baseline coverage. CSV parsing will be wired
          once ingestion is connected.
        </p>
      </header>

      <section className="card space-y-4">
        <div className="rounded border border-dashed border-slate-800 p-6 text-center">
          <p className="text-sm text-slate-200">Drop ratings CSV here</p>
          <p className="mt-1 text-[11px] text-slate-500">
            Accepts: entity_id, agency, rating, outlook, effective_date
          </p>
          <input
            type="file"
            accept=".csv"
            className="mt-4 w-full text-[11px] text-slate-400 file:mr-4 file:rounded file:border-0 file:bg-cyan-500 file:px-4 file:py-2 file:text-[11px] file:font-semibold file:text-slate-950"
          />
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded border border-slate-800 p-3">
            <p className="text-[11px] uppercase tracking-wide text-slate-500">Last import</p>
            <p className="text-sm text-slate-100">2024-07-12 14:45 UTC</p>
          </div>
          <div className="rounded border border-slate-800 p-3">
            <p className="text-[11px] uppercase tracking-wide text-slate-500">Records processed</p>
            <p className="text-sm text-slate-100">1,402</p>
          </div>
          <div className="rounded border border-slate-800 p-3">
            <p className="text-[11px] uppercase tracking-wide text-slate-500">Status</p>
            <p className="text-sm text-cyan-400">Ready for upload</p>
          </div>
        </div>

        <div className="rounded border border-slate-800 p-4 text-[11px] text-slate-500">
          Tip: Include a header row and ISO dates to streamline validation.
        </div>
      </section>
    </div>
  );
}
