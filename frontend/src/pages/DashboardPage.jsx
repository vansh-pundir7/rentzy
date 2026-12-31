export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Shop Owner Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage your registered rental shop, live vehicle availability, and customer handovers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Total Vehicles</p>
          <p className="mt-2 text-3xl font-bold text-emerald-700">12</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Active Rides</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">5</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Pending Returns</p>
          <p className="mt-2 text-3xl font-bold text-amber-600">2</p>
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-slate-900">
          Shop Profile, Fleet & AI Damage Check Controls
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Live shop updates, handover slips, and REST API connections will be added in Week 4 and Week 5.
        </p>
      </div>
    </div>
  );
}