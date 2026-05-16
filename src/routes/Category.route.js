import { Router } from "express";
import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
} from "../controllers/Category.controller.js";
import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";

const router = Router();

router.route("/").get(getCategories);
router.route("/").post(authorize, allowTo("admin"), createCategory);
router.route("/:id").patch(authorize, allowTo("admin"), updateCategory);
router.route("/:id").delete(authorize, allowTo("admin"), deleteCategory);

export default router;
