import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  res.json(await Product.find());
};

export const addProduct = async (req, res) => {
  res.json(await Product.create(req.body));
};