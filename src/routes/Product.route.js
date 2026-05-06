import {Router} from "express";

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

// Endpoint: GET /api/products
router.route('/').get(getProducts);


// Endpoint: POST /api/products
router.route('/').post(createProduct);


// Endpoint: PATCH /api/products/:id
router.route('/:id').patch(updateProduct);

// Endpoint: DELETE /api/products/:id
router.route('/:id').delete(deleteProduct);



// Endpoint: GET /api/products/inventory/alerts
router.route('/inventory/alerts').get(getInventoryAlerts);

router.get("/", getAllProducts);
router.get("/search", searchProducts);
router.get("/filter", filterProducts);
router.get("/:id", getProductById);
router.post("/:id/review", addReview);
export default router;