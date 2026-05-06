import { Router } from "express";
import {
    getBrands,
    createBrand,
    updateBrand,
    deleteBrand
} from "../controllers/Brand.controller.js";

const router = Router();

// Endpoint: GET /api/brands (User)
router.route('/').get(getBrands);


// Endpoint: POST /api/brands (Admin)
router.route('/').post(createBrand); 


// Endpoint: PATCH /api/brands/:id (Admin only)
router.route('/:id').patch(updateBrand);


// Endpoint: DELETE /api/brands/:id (Admin only)
router.route('/:id').delete(deleteBrand);


export default router;