import { Router } from "express";
import { getRecommendedTour, setRecommendedTour } from "../controllers/systemSettings";

const router = Router();

router.get("/recommended-tour", getRecommendedTour);
router.post("/recommended-tour", setRecommendedTour);

export default router;
