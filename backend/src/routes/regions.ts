import { Router } from "express";
import {
  getRegions,
  getRegionById,
  getRegionBySlug,
  getFeaturedRegions,
  getRegionWithCountries,
  getRegionsWithCountries,
} from "../controllers/regions";

const router = Router();

router.get("/", getRegions);
router.get("/featured", getFeaturedRegions);
router.get("/slug/:slug", getRegionBySlug);
router.get("/with-countries/:id", getRegionWithCountries);
router.get("/with-countries", getRegionsWithCountries);
router.get("/:id", getRegionById);

export default router;
