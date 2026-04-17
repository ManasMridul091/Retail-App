import { useEffect, useState } from "react";
import API from "../services/api";
import Charts from "../components/Charts";

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [city, setCity] = useState("");
  const [cityCount, setCityCount] = useState(0);

  useEffect(() => {
    API.get("/dashboard/customers").then(res => setCustomers(res.data));
    API.get("/dashboard/products").then(res => setProducts(res.data));
    API.get("/dashboard/city").then(res => {
      setCity(res.data[0]?._id);
      setCityCount(res.data[0]?.total);
    });
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      {/* KPI CARDS */}
      <div className="grid">
        <div className="card">
          <h3>Top City</h3>
          <p><b>{city || "N/A"}</b></p>
          <p>{cityCount || 0} customers</p>
        </div>

        <div className="card">
          <h3>Total Top Customers</h3>
          <p><b>{customers.length}</b></p>
        </div>

        <div className="card">
          <h3>Total Top Products</h3>
          <p><b>{products.length}</b></p>
        </div>
      </div>

      {/* TOP CUSTOMERS */}
      <h3>Top Customers</h3>
      <div className="grid">
        {customers.length === 0 ? (
          <p>No data available</p>
        ) : (
          customers.map(c => (
            <div className="card" key={c._id}>
              <h4>{c.customer?.customer_name}</h4>
              <p>Orders: {c.total}</p>
            </div>
          ))
        )}
      </div>

      {/* TOP PRODUCTS */}
      <h3>Top Products</h3>
      <div className="grid">
        {products.length === 0 ? (
          <p>No data available</p>
        ) : (
          products.map(p => (
            <div className="card" key={p._id}>
              <h4>{p.product?.product_name}</h4>
              <p>Sold: {p.total}</p>
            </div>
          ))
        )}
      </div>

      {/* CHARTS SECTION */}
      <h3>Analytics</h3>
      <Charts customers={customers} products={products} />
    </div>
  );
}