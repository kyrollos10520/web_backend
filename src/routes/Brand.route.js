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

/**
 * @swagger
 * components:
 *   schemas:
 *     Brand:
 *       type: object
 *       required:
 *         - name
 *         - description
 *       properties:
 *         name:
 *           type: string
 *           unique: true
 *         description:
 *           type: string
 *         isActive:
 *           type: boolean
 *           default: true
 */


/**
 * @swagger
 * tags:
 *   name: Brands
 *   description: Brand and Manufacturer management for the E-Commerce catalog
 */

/**
 * @swagger
 * /api/brands:
 *   get:
 *     summary: Retrieve all brands
 *     description: Fetches a list of all brands. Can be filtered by search term or active status.
 *     tags: [Brands]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search brands by name
 *       - in: query
 *         name: activeOnly
 *         schema:
 *           type: boolean
 *         description: Filter only active brands
 *     responses:
 *       200:
 *         description: A list of brands
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Brand'
 *
 *   post:
 *     summary: Create a new brand (Admin Only)
 *     tags: [Brands]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *             properties:
 *               name:
 *                 type: string
 *                 example: "LuxElectronics"
 *               description:
 *                 type: string
 *                 example: "Premium electronic manufacturer"
 *     responses:
 *       201:
 *         description: Brand created successfully
 *       400:
 *         description: Validation failed or brand already exists
 *       403:
 *         description: Forbidden - Admin access required
 */

/**
 * @swagger
 * /api/brands/{id}:
 *   patch:
 *     summary: Update an existing brand (Admin Only)
 *     tags: [Brands]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The brand ID
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Brand updated successfully
 *       404:
 *         description: Brand not found
 *
 *   delete:
 *     summary: Remove a brand (Admin Only)
 *     description: Deletes the brand if no products are currently linked to it.
 *     tags: [Brands]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Brand deleted successfully
 *       400:
 *         description: Cannot delete brand - products are still linked
 *       404:
 *         description: Brand not found
 */

// Endpoint: GET /api/brands
router.route('/').get(authorize, getBrands);


// Endpoint: POST /api/brands
router.route('/').post(authorize, allowTo('Admin'), createBrand); 


// Endpoint: PATCH /api/brands/:id
router.route('/:id').patch(authorize, allowTo('Admin'), updateBrand);


// Endpoint: DELETE /api/brands/:id
router.route('/:id').delete(authorize, allowTo('Admin'), deleteBrand);


export default router;