import { useState } from "react";
import { registerCustomer } from "../api";

function CustomerForm({ onRegistered }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const customer = await registerCustomer(name, email, phone);
    onRegistered(customer.id); 
    alert("Customer registered!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} required />
      <button type="submit">Register</button>
    </form>
  );
}

export default CustomerForm;
