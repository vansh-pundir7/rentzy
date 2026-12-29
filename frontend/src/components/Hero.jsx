import VehicleCard from "./VehicleCard.jsx";

export default function Hero({ headline, highlight, description }) {
    return (
        <section className="hero">
            <div className="hero__content">
                <span className="badge">Vehicle rentals made simple</span>

                <h1>
                    {headline} 
                    <span>{highlight}</span>
                </h1>

                <p className="hero__text">{description}</p>

                <div className="search-box">
                    <label>
                        <span>Location</span>
                        <input
                            type="text"
                            placeholder="Enter a city or area"
                        />
                    </label>

                    <label>
                        <span>Vehicle</span>
                        <select defaultValue="">
                            <option value="" disabled>
                                Select a vehicle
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
                <VehicleCard
                    name="Honda Activa"
                    description="Automatic scooter"
                    price="₹600/day"
                />
            </div>
        </section>
    );
}