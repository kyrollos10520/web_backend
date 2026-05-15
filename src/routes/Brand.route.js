import { Router } from "express";

import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";

import {
    getBrands,
    createBrand,
    updateBrand,
    deleteBrand
} from "../controllers/Brand.controller.js";

const router = Router();

// Endpoint: GET /api/brands
router.route('/').get(authorize, getBrands);


// Endpoint: POST /api/brands
router.route('/').post(authorize, allowTo('admin'), createBrand); 


// Endpoint: PATCH /api/brands/:id
router.route('/:id').patch(authorize, allowTo('admin'), updateBrand);


// Endpoint: DELETE /api/brands/:id
router.route('/:id').delete(authorize, allowTo('admin'), deleteBrand);


export default router;