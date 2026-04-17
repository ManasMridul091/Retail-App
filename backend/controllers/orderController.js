import Order from "../models/Order.js";
import OrderDetails from "../models/OrderDetails.js";
import Product from "../models/Product.js";

export const placeOrder = async (req, res) => {
  try {
    const { customer_id, items } = req.body;

    let total = 0;

    const order = await Order.create({ customer_id });

    for (let item of items) {
      const product = await Product.findById(item.product_id);

      total += product.price * item.quantity;

      await OrderDetails.create({
        order_id: order._id,
        product_id: item.product_id,
        quantity: item.quantity
      });
    }

    res.json({ message: "Order placed", total_price: total });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};