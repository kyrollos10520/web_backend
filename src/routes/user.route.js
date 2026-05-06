import {Router} from "express";
import { getAllUsers, getUserById } from "../controllers/user.controller.js";

const router = Router();

// Endpoint: GET /api/users/:id
router.route('/:id').get(getUserById);

// Endpoint: GET /api/users/
router.route('/').get(getAllUsers);

export default router;