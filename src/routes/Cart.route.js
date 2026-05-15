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


router.route('/').post(authorize, allowTo("user", "admin"), addProductToCart);

router.route('/').get(authorize, allowTo("user", "admin"), viewCartProduct);

router.route('/:productId').delete(authorize, allowTo("user", "admin"), removeProductFromCart);

router.route('/:productId').put(authorize, allowTo("user", "admin"), updateProductQuantity);

router.route("/summary").get(authorize, allowTo("user", "admin"), getOrderSummary);

export default router;