import express from "express";
import {
    Checkout,
    getUserOrders,
    trackOrderStatus,
    getAllOrders,
    updateOrderStatus,
    getMyNotifications,
    markNotificationRead
} from "../controllers/Order.controller.js";
import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Order:
 *       type: object
 *       properties:
 *         userId: { type: string }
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
 *         description: Cart is empty or stock insufficient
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
 * /orders/notifications:
 *   get:
 *     summary: Get user notifications
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: unreadOnly
 *         schema: { type: boolean }
 *     responses:
 *       200:
 *         description: Notifications retrieved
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
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Order status retrieved
 *       404:
 *         description: Order not found
 */

// User routes
router.post("/checkout", authorize, allowTo("user"), Checkout);
router.get("/history", authorize, allowTo("user"), getUserOrders);
router.get("/notifications", authorize, allowTo("user"), getMyNotifications);
router.patch("/notifications/:id/read", authorize, allowTo("user"), markNotificationRead);
router.get("/:id/status", authorize, allowTo("user"), trackOrderStatus);

// Admin routes
router.get("/", authorize, allowTo("admin"), getAllOrders);
router.patch("/:id/status", authorize, allowTo("admin"), updateOrderStatus);

export default router;