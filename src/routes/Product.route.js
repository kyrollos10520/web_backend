import {Router} from "express";

import { 
    getProducts, 
    createProduct, 
    updateProduct,
    deleteProduct, 
    getInventoryAlerts 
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

export default router;