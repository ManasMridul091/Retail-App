import { useEffect, useState } from "react";
import API from "../services/api";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const fetchData = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addProduct = async () => {
    await API.post("/products", { product_name: name, price });
    setName(""); setPrice("");
    fetchData();
  };

  return (
  <div>
    <h2>Products</h2>

    <div className="card">
      <input value={name} placeholder="Product Name" onChange={(e)=>setName(e.target.value)} />
      <input value={price} placeholder="Price" onChange={(e)=>setPrice(e.target.value)} />
      <button onClick={addProduct}>Add Product</button>
    </div>

    <div className="grid">
      {products.map(p => (
        <div className="card" key={p._id}>
          <h4>{p.product_name}</h4>
          <p>₹{p.price}</p>
        </div>
      ))}
    </div>
  </div>
  );
}