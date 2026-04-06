import express from "express";
import {
  getProducts,
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  toggleAvailable,
  deleteProduct,
} from "../controllers/productController.js";

import auth from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

// Públicas
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin (protegidas)
router.get("/admin/all", auth, getAllProducts);
router.post("/admin", auth, upload.single("image"), createProduct);
router.put("/admin/:id", auth, upload.single("image"), updateProduct);
router.patch("/admin/:id/toggle", auth, toggleAvailable);
router.delete("/admin/:id", auth, deleteProduct);

export default router;