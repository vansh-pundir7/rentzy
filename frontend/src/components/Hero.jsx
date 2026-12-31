import { useState } from "react";
import VehicleCard from "./VehicleCard.jsx";

export default function Hero({ headline, highlight, description, onSearch }) {
  const [location, setLocation] = useState("");
  const [vehicleType, setVehicleType] = useState("");

  function handleSearch() {
    onSearch({ location, vehicleType });
  }

  function handleReset() {
    setLocation("");
    setVehicleType("");
    onSearch({ location: "", vehicleType: "" });
  }

  return (
    <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
      <div>
        <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          Tamper-Proof Vehicle Rentals
        </span>

        <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
          {headline} <span className="text-emerald-700">{highlight}</span>
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
          {description}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Location
            </label>
            <input
              type="text"
              placeholder="e.g., Dehradun"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Vehicle Type
            </label>
            <select
              value={vehicleType}
              onChange={(event) => setVehicleType(event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            >
              <option value="" disabled>
                Select vehicle
              </option>
              <option value="scooter">Scooter</option>
              <option value="bike">Bike</option>
              <option value="car">Car</option>
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button
              type="button"
              onClick={handleSearch}
              className="w-full rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Search Vehicles
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-sm">
        <VehicleCard
          name="Honda Activa 6G"
          shopName="Doon Ride Rentals"
          description="Automatic scooter with helmet and pickup proof slip"
          price="₹600/day"
          status="Available"
          imageText="Honda Activa 6G"
        />
      </div>
    </section>
  );
}
