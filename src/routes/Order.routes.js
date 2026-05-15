import express from "express";

import {
    Checkout,
    getUserOrders,
    trackOrderStatus
} from "../controllers/Order.controller.js";

import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";


const router = express.Router();

router.route("/checkout").post(authorize,allowTo("User"),Checkout);

router.route("/history").get(authorize, allowTo("User"), getUserOrders);

router.route("/:id/status").get(authorize, allowTo("User"), trackOrderStatus);
/**
 * @swagger
 * components:
 *   schemas:
 *     Order:
 *       type: object
 *       properties:
 *         userId:
 *           type: string
 *           description: Reference to the buyer
 *         items:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               productId: { type: string }
 *               quantity: { type: number }
 *         totals:
 *           type: object
 *           properties:
 *             subtotal: { type: number }
 *             tax: { type: number }
 *             shipping: { type: number }
 *             totalPrice: { type: number }
 *         orderStatus:
 *           type: string
 *           enum: [Processing, Shipped, Delivered, Cancelled]
 *           default: Processing
 */

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order processing and tracking
 */

/**
 * @swagger
 * /orders/checkout:
 *   post:
 *     summary: Process checkout and create a new order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [shippingAddress, paymentInfo]
 *             properties:
 *               shippingAddress:
 *                 type: object
 *                 properties:
 *                   firstName: { type: string }
 *                   lastName: { type: string }
 *                   street: { type: string }
 *                   city: { type: string }
 *                   state: { type: string }
 *               paymentInfo:
 *                 type: object
 *                 properties:
 *                   method:
 *                     type: string
 *                     enum: [Credit Card, PayPal]
 *     responses:
 *       201:
 *         description: Order created successfully
 *       400:
 *         description: Cart is empty or stock is insufficient
 */

/**
 * @swagger
 * /orders/history:
 *   get:
 *     summary: View user order history
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Orders retrieved successfully
 */


/**
 * @swagger
 * /orders/{id}/status:
 *   get:
 *     summary: Track order status
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Order ID
 *     responses:
 *       200:
 *         description: Order status retrieved successfully
 *       404:
 *         description: Order not found
 */


export default router;


