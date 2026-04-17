import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Charts({ customers, products }) {

  // 🎨 Green color palette
  const colors = [
    "#2e7d32",
    "#43a047",
    "#66bb6a",
    "#81c784",
    "#a5d6a7"
  ];

  // 🥧 Pie Chart (Top Customers)
  const customerData = {
    labels: customers.map(c => c.customer.customer_name),
    datasets: [
      {
        label: "Orders",
        data: customers.map(c => c.total),
        backgroundColor: colors,
        borderWidth: 1
      }
    ]
  };

  // 📊 Bar Chart (Top Products)
  const productData = {
    labels: products.map(p => p.product.product_name),
    datasets: [
      {
        label: "Quantity Sold",
        data: products.map(p => p.total),
        backgroundColor: "#43a047"
      }
    ]
  };

  return (
    <div className="grid">

      <div className="card">
        <h3>Top Customers (Pie)</h3>
        <Pie data={customerData} />
      </div>

      <div className="card">
        <h3>Top Products (Bar)</h3>
        <Bar data={productData} />
      </div>

    </div>
  );
}