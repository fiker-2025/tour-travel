import { useEffect, useState } from "react";
import { fetchTours } from "../api";

function TourList() {
  const [tours, setTours] = useState([]);

  useEffect(() => {
    fetchTours().then(setTours);
  }, []);

  return (
    <div>
      <h2>Available Tours</h2>
      {tours.map((tour) => (
        <div key={tour.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h3>{tour.title}</h3>
          <p>{tour.description}</p>
          <p>Location: {tour.location}</p>
          <p>Price: ${tour.price}</p>
          <p>Seats: {tour.available_seats}</p>
        </div>
      ))}
    </div>
  );
}

export default TourList;
