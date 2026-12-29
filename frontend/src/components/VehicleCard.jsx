export default function VehicleCard({
  name,
  description,
  price,
  imageText = "Vehicle Image",
}) {
  return (
    <div className="vehicle-card">
      <div className="vehicle-card__image">{imageText}</div>

      <div className="vehicle-card__details">
        <div>
          <h3>{name}</h3>
          <p>{description}</p>
        </div>

        <strong>{price}</strong>
      </div>
    </div>
  );
}
