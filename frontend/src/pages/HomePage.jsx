import { useState } from "react";
import Hero from "../components/Hero.jsx";
import VehicleCard from "../components/VehicleCard.jsx";

const featuredVehicles = [
  {
    id: 1,
    name: "Honda Activa 6G",
    shopName: "Doon Ride Rentals",
    description: "Automatic scooter · Clement Town, Dehradun",
    type: "scooter",
    price: "₹600/day",
    status: "Available",
  },
  {
    id: 2,
    name: "Royal Enfield Classic 350",
    shopName: "Valley Moto Hub",
    description: "Cruiser bike · Rajpur Road, Dehradun",
    type: "bike",
    price: "₹1,400/day",
    status: "Available",
  },
  {
    id: 3,
    name: "Maruti Swift VXi",
    shopName: "Himalayan Wheels",
    description: "Self-drive hatchback · Rishikesh Road",
    type: "car",
    price: "₹2,200/day",
    status: "Available",
  },
];

export default function HomePage() {
  const [search, setSearch] = useState({ location: "", vehicleType: "" });

  const filteredVehicles = featuredVehicles.filter((vehicle) => {
    const locationMatches =
      search.location === "" ||
      vehicle.description.toLowerCase().includes(search.location.toLowerCase());
    const typeMatches =
      search.vehicleType === "" || vehicle.type === search.vehicleType;

    return locationMatches && typeMatches;
  });

  return (
    <div className="space-y-14">
      <Hero
        headline="Find your ride,"
        highlight="anywhere you go."
        description="Rent bikes, scooters, and cars from verified local rental shops with photo-backed handovers and transparent security deposit settlements."
        onSearch={setSearch}
      />

      <section>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Available Vehicles from Local Rental Shops
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Compare verified rental shops and inspect live availability before booking.
          </p>
        </div>

        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                name={vehicle.name}
                shopName={vehicle.shopName}
                description={vehicle.description}
                price={vehicle.price}
                status={vehicle.status}
                imageText={vehicle.name}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            No vehicles match your search. Try another location or vehicle type.
          </div>
        )}
      </section>
    </div>
  );
}