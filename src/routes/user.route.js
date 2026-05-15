import { Router } from "express";
import { getAllUsers, getUserById, updateUser } from "../controllers/user.controller.js";
import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.get("/", authorize, allowTo("admin"), getAllUsers);
router.get("/:id", authorize, getUserById);
router.patch("/:id", authorize, upload.single("profilePicture"), updateUser);

export default router;