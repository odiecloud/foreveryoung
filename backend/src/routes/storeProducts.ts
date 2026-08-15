import { Router } from "express";
import {
  getStoreProducts,
  getFeaturedStoreProducts,
  getStoreProductsOnSale,
  createStoreProduct,
  updateStoreProduct,
  deleteStoreProduct,
} from "../controllers/storeProducts";

const router = Router();

router.get("/products", getStoreProducts);
router.get("/products/featured", getFeaturedStoreProducts);
router.get("/products/on-sale", getStoreProductsOnSale);
router.post("/products", createStoreProduct);
router.put("/products/:id", updateStoreProduct);
router.delete("/products/:id", deleteStoreProduct);

export default router;
