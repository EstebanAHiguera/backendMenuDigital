import express from "express";
import {
  getProducts,
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  toggleAvailable,
  deleteProduct,
} from "../controllers/ProductController.js";

import auth from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";

const productRouter = express.Router();

// Públicas
productRouter.get("/", getProducts);
productRouter.get("/:id", getProductById);

// Admin (protegidas)
productRouter.get("/admin/all", auth, getAllProducts);
productRouter.post("/admin", auth, upload.single("image"), createProduct);
productRouter.put("/admin/:id", auth, upload.single("image"), updateProduct);
productRouter.patch("/admin/:id/toggle", auth, toggleAvailable);
productRouter.delete("/admin/:id", auth, deleteProduct);

export {productRouter};