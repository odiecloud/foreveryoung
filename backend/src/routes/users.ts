import { Router } from "express";
import {
  getUsers,
  getUserById,
  getUserByEmail,
  registerUser,
  loginUser,
} from "../controllers/users";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/", getUsers);
router.get("/email/:email", getUserByEmail);
router.get("/:id", getUserById);

export default router;
