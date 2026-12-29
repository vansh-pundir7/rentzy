import Navbar from "./components/Navbar.jsx";
export default function App() {
  return (
    <>
      <Navbar />

      <main className="page">
        <section className="hero">
          <div className="hero__content">
            
            <span className="badge">Vehicle rentals made simple</span>

          <h1>
            Find your ride,
            <span> anywhere you go.</span>
          </h1>

          <p className="hero__text">
            Rent cars, bikes, and scooters from trusted local rental shops. With our easy-to-use platform, you can book your ride in just a few clicks and enjoy the freedom of exploring your destination at your own pace.
          </p>

          <div className="search-box">
            <label>
              <span>Location</span>
              <input 
              type="text"
              placeholder="Enter a city or area"
              />
            </label>

            <label>
              <span>Vehicle </span>
              <select defaultValue="">
                <option value="" disabled>
                  Select vehicle
                </option>
                <option value="car">Car</option>
                <option value="bike">Bike</option>
                <option value="scooter">Scooter</option>
              </select>
            </label>

            <button type="button">Search vehicles</button>
          </div>
        </div>

        <div className="hero__visual">
          <div className="vehicle-card">
            <div className="vehicle-card__image">Vehicle Image</div>
            <div className="vehicle-card__details">
            <div>
              <h2>Honda Activa</h2>
              <p>Automatic scooter</p>
            </div>
            <strong>₹600/day</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  </>
  );
}
