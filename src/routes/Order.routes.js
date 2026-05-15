import express from "express";

import {
    Checkout
} from "../controllers/Order.controller.js";

import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";


const router = express.Router();

router.route("/checkout").post(authorize,allowTo("User"),Checkout);

export default router;


