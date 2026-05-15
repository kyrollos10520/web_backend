import express from "express";
import {
    Checkout,
    getAllOrders,
    updateOrderStatus,
    getMyNotifications,
    markNotificationRead
} from "../controllers/Order.controller.js";
import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";

const router = express.Router();

router.route("/checkout").post(authorize, allowTo("user"), Checkout);

router.route("/notifications").get(authorize, allowTo("user"), getMyNotifications);
router.route("/notifications/:id/read").patch(authorize, allowTo("user"), markNotificationRead);


router.route("/").get(authorize, allowTo("admin"), getAllOrders);
router.route("/:id/status").patch(authorize, allowTo("admin"), updateOrderStatus);

export default router;
