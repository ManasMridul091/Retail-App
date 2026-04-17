import Customer from "../models/Customer.js";

export const getCustomers = async (req, res) => {
  const data = await Customer.find();
  res.json(data);
};

export const addCustomer = async (req, res) => {
  const data = await Customer.create(req.body);
  res.json(data);
};

export const updateCustomer = async (req, res) => {
  const data = await Customer.findByIdAndUpdate(req.params.id, req.body);
  res.json(data);
};

export const deleteCustomer = async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};