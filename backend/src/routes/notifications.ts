import { Router } from "express";
import { getNotificationsByUser, createNotification } from "../controllers/notifications";

const router = Router();

router.get("/user/:userId", getNotificationsByUser);
router.post("/", createNotification);

export default router;
