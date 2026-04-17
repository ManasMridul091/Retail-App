import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <h3 style={{marginRight: "40px"}}>Retail System</h3>
      <Link to="/">Dashboard</Link>
      <Link to="/customers">Customers</Link>
      <Link to="/products">Products</Link>
      <Link to="/orders">Orders</Link>
    </div>
  );
}