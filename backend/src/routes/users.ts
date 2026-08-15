import { Router } from "express";
import {
  getUsers,
  getUserById,
  getUserByEmail,
  registerUser,
  loginUser,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/users";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/", getUsers);
router.get("/email/:email", getUserByEmail);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
