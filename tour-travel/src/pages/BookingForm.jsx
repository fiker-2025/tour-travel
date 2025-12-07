import { useState } from "react";
import { bookTour } from "../api";

function BookingForm({ customerId, tours }) {
  const [tourId, setTourId] = useState("");
  const [people, setPeople] = useState(1);

  const handleBooking = async () => {
    await bookTour(customerId, tourId, people);
    alert("Booking confirmed!");
  };

  return (
    <div>
      <h3>Book a Tour</h3>
      <select onChange={e => setTourId(e.target.value)}>
        <option value="">Select Tour</option>
        {tours.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
      </select>
      <input type="number" value={people} onChange={e => setPeople(e.target.value)} min={1} />
      <button onClick={handleBooking}>Book Now</button>
    </div>
  );
}

export default BookingForm;
