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

// Endpoint: GET /api/products/sort
router.route('/sort').get(getProducts);


// Endpoint: POST /api/products
router.route('/').post(createProduct);


// Endpoint: PATCH /api/products/:id
router.route('/:id').patch(updateProduct);

// Endpoint: DELETE /api/products/:id
router.route('/:id').delete(deleteProduct);



// Endpoint: GET /api/products/inventory/alerts
router.route('/inventory/alerts').get(getInventoryAlerts);

// Endpoint: GET /api/products/
router.get("/", getAllProducts);

// Endpoint: GET /api/products/search
router.get("/search", searchProducts);

// Endpoint: GET /api/products/filter
router.get("/filter", filterProducts);


// Endpoint: GET /api/products/:id
router.get("/:id", getProductById);

// Endpoint: POST /api/products/:id/review
router.post("/:id/review", addReview);

export default router;