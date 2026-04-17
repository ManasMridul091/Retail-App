import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer"
  },
  order_date: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Order", orderSchema);