import { useState } from "react";

export default function LoginPage() {
  const [role, setRole] = useState("customer");

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Sign In to Rentzy</h1>
      <p className="mt-1 text-sm text-slate-600">
        Select your account type to continue.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => setRole("customer")}
          className={`rounded-md py-2 text-sm font-semibold ${
            role === "customer" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-600"
          }`}
        >
          Customer
        </button>

        <button
          type="button"
          onClick={() => setRole("owner")}
          className={`rounded-md py-2 text-sm font-semibold ${
            role === "owner" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-600"
          }`}
        >
          Rental Shop Owner
        </button>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-4">
        {role === "owner" && (
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Rental Shop Name
            </label>
            <input
              type="text"
              placeholder="e.g., Doon Ride Rentals"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Email Address
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-emerald-700 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          {role === "owner" ? "Continue as Shop Partner" : "Continue as Customer"}
        </button>
      </form>
    </div>
  );
}