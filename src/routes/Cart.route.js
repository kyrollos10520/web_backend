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


router.route('/').post(authorize,allowTo("User"),addProductToCart);
router.route('/').get(authorize,allowTo("User"),viewCartProduct);
router.route('/:productId').delete(authorize,allowTo("User"),removeProductFromCart);
router.route('/:productId').put(authorize,allowTo("User"),updateProductQuantity);
router.route("/summary").get(authorize,allowTo("User"),getOrderSummary);

export default router;