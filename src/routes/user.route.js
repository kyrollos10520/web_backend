// user.route.js
import { Router } from "express";
import { getAllUsers, getUserById , updateUser} from "../controllers/user.controller.js";
import { authorize } from "../middleware/authorize.js";
import { allowTo } from "../middleware/allowTo.js";

const router = Router();

router.route('/').get(authorize, allowTo('admin'), getAllUsers);
router.route('/:id').get(authorize, getUserById); 
router.route('/:id').get(authorize, getUserById).patch(authorize, updateUser);
export default router;