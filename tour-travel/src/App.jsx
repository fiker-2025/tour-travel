import { useEffect, useState } from "react";
import { fetchTours } from "../api";
import CustomerForm from "../components/CustomerForm";
import BookingForm from "../components/BookingForm";
import TourList from "../components/TourList";

function Destinations() {
  const [customerId, setCustomerId] = useState(null);
  const [tours, setTours] = useState([]);

  useEffect(() => {
    fetchTours().then(setTours);
  }, []);

  return (
    <div>
      <h1>Destinations</h1>

      {/* Customer Registration */}
      {!customerId && <CustomerForm onRegistered={setCustomerId} />}

      {/* Booking Form */}
      {customerId && <BookingForm customerId={customerId} tours={tours} />}

      {/* List All Tours */}
      <TourList />
    </div>
  );
}

export default Destinations;
