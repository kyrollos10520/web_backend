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


router.route('/').post(authorize,allowTo("user"),addProductToCart);
router.route('/').get(authorize,allowTo("user"),viewCartProduct);
router.route('/:productId').delete(authorize,allowTo("user"),removeProductFromCart);
router.route('/:productId').put(authorize,allowTo("user"),updateProductQuantity);
router.route("/summary").get(authorize,allowTo("user"),getOrderSummary);


export default router;