import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getInventoryAlerts,
    getAllProducts,
    getProductById,
    searchProducts,
    filterProducts,
    addReview
} from '../controllers/Product.controller.js';
import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";
const router = Router();

// Static routes first
router.get("/sort", getProducts);
router.get("/inventory/alerts", getInventoryAlerts);
router.get("/search", searchProducts);
router.get("/filter", filterProducts);
router.get("/", getAllProducts);

// router.post("/", upload.single('image'), createProduct);

// Dynamic routes last
router.get("/:id", getProductById);
// router.patch("/:id", upload.single('image'), updateProduct);
// router.delete("/:id", deleteProduct);
router.post("/:id/review", addReview);
router.post("/", authorize, allowTo('Admin'), upload.single('image'), createProduct);
router.patch("/:id", authorize, allowTo('Admin'), upload.single('image'), updateProduct);
router.delete("/:id", authorize, allowTo('Admin'), deleteProduct);

export default router; // ← this was missing