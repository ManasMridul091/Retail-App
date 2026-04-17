import { useEffect, useState } from "react";
import API from "../services/api";

export default function CustomerPage() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");

  const fetchData = async () => {
    const res = await API.get("/customers");
    setCustomers(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addCustomer = async () => {
    await API.post("/customers", {
      customer_name: name,
      customer_city: city
    });
    setName(""); setCity("");
    fetchData();
  };

  const deleteCustomer = async (id) => {
    await API.delete(`/customers/${id}`);
    fetchData();
  };

  return (
  <div>
    <h2>Customers</h2>

    <div className="card">
      <input value={name} placeholder="Customer Name" onChange={(e)=>setName(e.target.value)} />
      <input value={city} placeholder="City" onChange={(e)=>setCity(e.target.value)} />
      <button onClick={addCustomer}>Add Customer</button>
    </div>

    <div className="grid">
      {customers.map(c => (
        <div className="card" key={c._id}>
          <h4>{c.customer_name}</h4>
          <p>{c.customer_city}</p>
          <button onClick={()=>deleteCustomer(c._id)}>Delete</button>
        </div>
      ))}
    </div>
  </div>
  );
}