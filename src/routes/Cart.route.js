import express from "express";
import {
    addProductToCart,
    viewCartProduct,
    removeProductFromCart,
    updateProductQuantity,
    getOrderSummary
} from "../controllers/Cart.controller.js";

import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     CartItem:
 *       type: object
 *       required:
 *         - productId
 *         - price
 *         - quantity
 *       properties:
 *         productId:
 *           type: string
 *           description: The unique ID of the product
 *         price:
 *           type: number
 *           description: Price of the product at the time it was added to cart
 *         quantity:
 *           type: number
 *           minimum: 1
 *           default: 1
 *           description: Number of units the user wants to purchase
 *         taxRate:
 *           type: number
 *           default: 0
 *           description: The applicable tax rate for this specific item
 *
 *     Cart:
 *       type: object
 *       required:
 *         - userId
 *         - items
 *       properties:
 *         userId:
 *           type: string
 *           description: Reference to the User who owns this cart
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CartItem'
 *           description: List of products currently in the user's shopping cart
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Shopping cart management for customers
 */

/**
 * @swagger
 * /carts:
 *   get:
 *     summary: View current user's cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success - Returns cart items with populated product details
 *       404:
 *         description: Cart not found
 *   post:
 *     summary: Add a product to the cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: string
 *               quantity:
 *                 type: number
 *                 minimum: 1
 *     responses:
 *       200:
 *         description: Product added successfully
 *       400:
 *         description: Insufficient stock or invalid quantity
 */

/**
 * @swagger
 * /carts/summary:
 *   get:
 *     summary: Get order totals (Subtotal, Tax, Shipping)
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Calculation summary based on cart items
 */

/**
 * @swagger
 * /api/carts/{productId}:
 *   put:
 *     summary: Update product quantity in cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the product to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 example: 3
 *     responses:
 *       200:
 *         description: Quantity updated successfully
 *       400:
 *         description: Insufficient stock or invalid quantity
 *       404:
 *         description: Cart or Product not found
 *   delete:
 *     summary: Remove a product from the cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the product to remove
 *     responses:
 *       200:
 *         description: Product removed from cart successfully
 *       404:
 *         description: Item not found in cart
 */

// lowercase roles to match user.model.js enum: "user" | "admin"
router.route('/').post(authorize, allowTo("user", "admin"), addProductToCart);
router.route('/').get(authorize, allowTo("user", "admin"), viewCartProduct);
router.route('/:productId').delete(authorize, allowTo("user", "admin"), removeProductFromCart);
router.route('/:productId').put(authorize, allowTo("user", "admin"), updateProductQuantity);
router.route("/summary").get(authorize, allowTo("user", "admin"), getOrderSummary);

export default router;