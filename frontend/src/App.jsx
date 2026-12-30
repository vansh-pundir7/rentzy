import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import VehicleCard from "./components/VehicleCard.jsx";
import Footer from "./components/Footer.jsx";

const featuredVehicles = [
  {
    id: 1,
    name: "Honda Activa 6G",
    shopName: "Doon Ride Rentals",
    description: "Automatic scooter · Clement Town, Dehradun",
    price: "₹600/day",
    status: "Available",
  },
  {
    id: 2,
    name: "Royal Enfield Classic 350",
    shopName: "Valley Moto Hub",
    description: "Cruiser bike · Rajpur Road, Dehradun",
    price: "₹1,400/day",
    status: "Available",
  },
  {
    id: 3,
    name: "Maruti Swift VXi",
    shopName: "Himalayan Wheels",
    description: "Self-drive hatchback · Rishikesh Road",
    price: "₹2,200/day",
    status: "Available",
  },
];

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-14 px-4 py-10 md:px-8">
        <Hero
          headline="Find your ride,"
          highlight="anywhere you go."
          description="Rent bikes, scooters, and cars from verified local rental shops with photo-backed handovers and transparent security deposit settlements."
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredVehicles.map((vehicle) => (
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
        </section>
      </main>

      <Footer />
    </div>
  );
}
