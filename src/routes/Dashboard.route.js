import { Router } from "express";
import { getDashboardStats } from "../controllers/Dashboard.controller.js";
import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Analytical data for business optimization
 */

/**
 * @swagger
 * /dashboard/stats:
 *   get:
 *     summary: Get high-level business statistics (Admin Only)
 *     description: Returns total sales, order count, total users, and low stock alerts.
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistical summary and recent orders
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 summary:
 *                   type: object
 *                   properties:
 *                     totalSales: { type: number }
 *                     totalOrders: { type: number }
 *                     totalUsers: { type: number }
 *                     lowStockAlerts: { type: number }
 *                 latestOrders: { type: array, items: { type: object } }
 */

router.route("/stats").get(authorize, allowTo("Admin"), getDashboardStats);

export default router;