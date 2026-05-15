import { Router } from "express";
import { getDashboardStats } from "../controllers/Dashboard.controller.js";
import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";

const router = Router();


router.route("/stats").get(authorize, allowTo("admin"), getDashboardStats);

export default router;