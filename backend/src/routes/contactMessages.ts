import { Router } from "express";
import {
  getContactMessages,
  createContactMessage,
  updateContactMessage,
} from "../controllers/contactMessages";

const router = Router();

router.get("/", getContactMessages);
router.post("/", createContactMessage);
router.put("/:id", updateContactMessage);

export default router;
