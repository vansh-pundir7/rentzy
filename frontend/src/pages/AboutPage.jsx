export default function AboutPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">About Rentzy</h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Rentzy connects local two-wheeler and car rental shops with daily renters through
          photo-verified handovers and transparent deposit settlements.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-emerald-700">For Renters & Customers</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Browse verified shops in your city, compare daily pricing, and inspect pickup and
            return condition photos so security deposits are settled fairly.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-emerald-700">For Rental Shop Owners</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Register your shop, update live vehicle availability, track servicing and PUC alerts,
            and use AI photo comparison to avoid return damage disputes.
          </p>
        </div>
      </div>
    </div>
  );
}