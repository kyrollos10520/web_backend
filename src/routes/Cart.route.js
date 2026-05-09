import express from "express";

import {
    addProductToCart,
    viewCartProduct,
    removeProductFromCart,
    updateProductQuantity,
    getOrderSummary
} from "../controllers/Cart.controller.js";

const router = express.Router();

router.route("/summary/:userId").get(getOrderSummary);
router.route('/').post(addProductToCart);
router.route('/:userId').get(viewCartProduct);
router.route('/:userId/:productId').delete(removeProductFromCart);
router.route('/').put(updateProductQuantity);


export default router;