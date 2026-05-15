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


/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - description
 *         - category
 *         - price
 *         - brand
 *       properties:
 *         name:
 *           type: string
 *         description:
 *           type: string
 *         category:
 *           type: string
 *         price:
 *           type: number
 *         inventory:
 *           type: object
 *           properties:
 *             stockQuantity:
 *               type: number
 *             lowStockThreshold:
 *               type: number
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all active products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of products
 */

/**
 * @swagger
 * /api/products/sort:
 *   get:
 *     summary: Get products with sorting and search
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *       - in: query
 *         name: sort
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Sorted list of products
 */

/**
 * @swagger
 * /api/products/inventory/alerts:
 *   get:
 *     summary: Get products below stock threshold (Admin only)
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of low stock products
 */

/**
 * @swagger
 * /api/products/search:
 *   get:
 *     summary: Search products by name
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: name
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Search results
 */

/**
 * @swagger
 * /api/products/filter:
 *   get:
 *     summary: Filter products by category
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: category
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Filtered products
 */

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Product details
 */

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Create a new product (Admin only)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       201:
 *         description: Product created
 */

/**
 * @swagger
 * /api/products/{id}/review:
 *   post:
 *     summary: Add a review to a product
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - in: body
 *         name: review
 *         schema:
 *           type: object
 *           properties:
 *             rating: { type: number }
 *             comment: { type: string }
 *     responses:
 *       200:
 *         description: Review added
 */

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: Update product details (Admin only)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Product updated
 */

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Archive a product (Admin only)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Product archived
 */

router.get("/sort", getProducts);
router.get("/inventory/alerts", authorize, allowTo("admin"), getInventoryAlerts);
router.get("/search", searchProducts);
router.get("/filter", filterProducts);
router.get("/", getAllProducts);

router.post("/", authorize, allowTo("admin"), upload.single('image'), createProduct);



router.get("/:id", getProductById);
router.patch("/:id", authorize, allowTo("admin"), upload.single('image'), updateProduct);
router.delete("/:id", authorize, allowTo("admin"), deleteProduct);
router.post("/:id/review", authorize, addReview); // any logged-in user who purchased

export default router;