import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { authorize } from '../middleware/authorize.js';
import { allowTo } from '../middleware/allowTo.js';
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

const router = Router();

// Static routes first
router.get("/sort", getProducts);
router.get("/inventory/alerts", authorize, allowTo("admin"), getInventoryAlerts);
router.get("/search", searchProducts);
router.get("/filter", filterProducts);
router.get("/", getAllProducts);

router.post("/", authorize, allowTo("admin"), upload.single('image'), createProduct);

// Dynamic routes last
router.get("/:id", getProductById);
router.patch("/:id", authorize, allowTo("admin"), upload.single('image'), updateProduct);
router.delete("/:id", authorize, allowTo("admin"), deleteProduct);
router.post("/:id/review", authorize, addReview); // any logged-in user who purchased

export default router;