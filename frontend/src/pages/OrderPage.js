import { useEffect, useState } from "react";
import API from "../services/api";

export default function OrderPage() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    API.get("/customers").then(res => setCustomers(res.data));
    API.get("/products").then(res => setProducts(res.data));
  }, []);

  // 🔢 Calculate Total
  const calculateTotal = (itemsList) => {
    const t = itemsList.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0
    );
    setTotal(t);
  };

  // ➕ Add Item
  const addItem = (product) => {
    setItems(prevItems => {
      const existing = prevItems.find(i => i._id === product._id);

      let updated;

      if (existing) {
        updated = prevItems.map(i =>
          i._id === product._id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      } else {
        updated = [...prevItems, { ...product, quantity: 1 }];
      }

      calculateTotal(updated);
      return updated;
    });
  };

  // ➖ Decrease Quantity
  const decreaseQty = (id) => {
    setItems(prevItems => {
      const updated = prevItems
        .map(i =>
          i._id === id
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
        .filter(i => i.quantity > 0);

      calculateTotal(updated);
      return updated;
    });
  };

  // ❌ Remove Item
  const removeItem = (id) => {
    setItems(prevItems => {
      const updated = prevItems.filter(i => i._id !== id);
      calculateTotal(updated);
      return updated;
    });
  };

  // 🛒 Place Order
  const placeOrder = async () => {
    if (!selectedCustomer) {
      alert("Please select a customer");
      return;
    }

    if (items.length === 0) {
      alert("Cart is empty");
      return;
    }

    await API.post("/orders/place", {
      customer_id: selectedCustomer,
      items: items.map(i => ({
        product_id: i._id,
        quantity: i.quantity
      }))
    });

    alert("Order placed successfully!");
    setItems([]);
    setTotal(0);
  };

  return (
    <div>
      <h2>Place Order</h2>

      {/* 👤 Customer Selection */}
      <div className="card">
        <select
          onChange={(e) => {
            setSelectedCustomer(e.target.value);

            // 🔥 Clear cart when customer changes
            setItems([]);
            setTotal(0);
          }}
        >
          <option>Select Customer</option>
          {customers.map(c => (
            <option key={c._id} value={c._id}>
              {c.customer_name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: "flex", gap: "20px" }}>

        {/* 📦 LEFT: Products */}
        <div style={{ flex: 2 }}>
          <h3>Products</h3>
          <div className="grid">
            {products.map(p => (
              <div className="card" key={p._id}>
                <h4>{p.product_name}</h4>
                <p>₹{p.price}</p>
                <button onClick={() => addItem(p)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>

        {/* 🛒 RIGHT: Cart */}
        <div style={{ flex: 1 }}>
          <h3>Cart</h3>

          <div className="cart-container">
            {items.length === 0 ? (
              <div className="card">
                <p>Your cart is empty</p>
              </div>
            ) : (
              items.map(item => (
                <div className="card" key={item._id}>
                  <h4>{item.product_name}</h4>
                  <p>Price: ₹{item.price}</p>

                  {/* Quantity Controls */}
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <button onClick={() => decreaseQty(item._id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => addItem(item)}>+</button>
                  </div>

                  {/* Subtotal */}
                  <p><b>Subtotal: ₹{item.price * item.quantity}</b></p>

                  <button onClick={() => removeItem(item._id)}>Remove</button>
                </div>
              ))
            )}
          </div>

          {/* 💰 Total */}
          <div className="card">
            <h3>Total: ₹{total}</h3>
            <button onClick={placeOrder}>Place Order</button>
          </div>
        </div>

      </div>
    </div>
  );
}