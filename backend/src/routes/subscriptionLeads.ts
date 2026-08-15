import { Router } from "express";
import { getSubscriptionLeads, createSubscriptionLead } from "../controllers/subscriptionLeads";

const router = Router();

router.get("/", getSubscriptionLeads);
router.post("/", createSubscriptionLead);

export default router;
