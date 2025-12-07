const API_URL = "http://127.0.0.1:8000/api";

// Fetch all tours
export const fetchTours = async () => {
  const res = await fetch(`${API_URL}/tours/`);
  return await res.json();
};

// Register a customer
export const registerCustomer = async (name, email, phone) => {
  const res = await fetch(`${API_URL}/customers/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone }),
  });
  return await res.json();
};

// Book a tour
export const bookTour = async (customerId, tourId, people) => {
  const res = await fetch(`${API_URL}/book/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customer: customerId, tour: tourId, people }),
  });
  return await res.json();
};
