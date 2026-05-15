import express from "express";
import {
    addProductToCart,
    viewCartProduct,
    removeProductFromCart,
    updateProductQuantity,
    getOrderSummary
} from "../controllers/Cart.controller.js";
import { authorize } from "../middleware/authorize.js";

const router = express.Router();
router.use((req, res, next) => {
    console.log('Cart route hit:', req.method, req.path);
    next();
});
router.use(authorize);

router.get("/summary", getOrderSummary);  // ← must be before "/"
router.get("/", viewCartProduct);
router.post("/", addProductToCart);
router.put("/", updateProductQuantity);
router.delete("/:productId", removeProductFromCart);

export default router;