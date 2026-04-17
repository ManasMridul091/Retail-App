import mongoose from "mongoose";

const orderDetailsSchema = new mongoose.Schema({
  order_id: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  quantity: Number
});

export default mongoose.model("OrderDetails", orderDetailsSchema);