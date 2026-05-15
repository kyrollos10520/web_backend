import { Router } from "express";
import { getAllUsers, getUserById, updateUser } from "../controllers/user.controller.js";
import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";
import { upload } from "../middleware/upload.js";

const router = Router();


router.get("/", authorize, allowTo("admin"), getAllUsers);
router.get("/:id", authorize, getUserById);
router.patch("/:id", authorize, upload.single("profilePicture"), updateUser);


/**
 * @swagger
 * tags:
 *   name: User Management
 *   description: Admin-only operations for managing system users
 */


/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         name:
 *           type: string
 *           description: Full name of the user
 *         email:
 *           type: string
 *           format: email
 *           description: Unique email used for login
 *         password:
 *           type: string
 *           format: password
 *           description: Hashed password using bcrypt
 *         userRole:
 *           type: string
 *           enum: [user, admin]
 *           default: user
 *           description: Permissions level
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Retrieve all users (Admin Only)
 *     tags: [User Management]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of users (passwords excluded)
 *       403:
 *         description: Forbidden - Requires Admin role
 */

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get specific user details
 *     tags: [User Management]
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
 *         description: User found
 *       404:
 *         description: User not found
 *   patch:
 *     summary: Update user profile
 *     tags: [User Management]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *     responses:
 *       200:
 *         description: Profile updated successfully
 */


export default router;