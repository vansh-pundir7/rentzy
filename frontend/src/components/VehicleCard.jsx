export default function VehicleCard({
  name,
  shopName,
  description,
  price,
  status = "Available",
  imageText = "Vehicle Photo",
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex h-44 items-center justify-center bg-emerald-50 text-sm font-medium text-slate-500">
        {imageText}
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-emerald-700">
            {shopName}
          </span>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
            {status}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900">{name}</h3>
        <p className="mt-1 text-sm text-slate-600">{description}</p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <strong className="text-base font-bold text-emerald-700">{price}</strong>
          <button
            type="button"
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
