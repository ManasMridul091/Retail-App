import express from "express";
import {
  topCustomers,
  topProducts,
  topCity
} from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/customers", topCustomers);
router.get("/products", topProducts);
router.get("/city", topCity);

export default router;