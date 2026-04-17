import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  product_name: String,
  price: Number
});

export default mongoose.model("Product", productSchema);