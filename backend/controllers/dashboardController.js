import Order from "../models/Order.js";
import OrderDetails from "../models/OrderDetails.js";
import Customer from "../models/Customer.js";
import Product from "../models/Product.js";

export const topCustomers = async (req, res) => {
  const data = await Order.aggregate([
    { $group: { _id: "$customer_id", total: { $sum: 1 } } },
    { $sort: { total: -1 } },
    { $limit: 5 },
    {
      $lookup: {
        from: "customers",
        localField: "_id",
        foreignField: "_id",
        as: "customer"
      }
    },
    { $unwind: "$customer" }
  ]);
  res.json(data);
};

export const topProducts = async (req, res) => {
  const data = await OrderDetails.aggregate([
    { $group: { _id: "$product_id", total: { $sum: "$quantity" } } },
    { $sort: { total: -1 } },
    { $limit: 5 },
    {
      $lookup: {
        from: "products",
        localField: "_id",
        foreignField: "_id",
        as: "product"
      }
    },
    { $unwind: "$product" }
  ]);
  res.json(data);
};

export const topCity = async (req, res) => {
  const data = await Customer.aggregate([
    { $group: { _id: "$customer_city", total: { $sum: 1 } } },
    { $sort: { total: -1 } },
    { $limit: 1 }
  ]);
  res.json(data);
};