import { Router } from "express";
import {
  getCountries,
  getCountryById,
  getCountryBySlug,
  getCountryByCode,
  getFeaturedCountries,
  getCountriesByRegion,
  createCountry,
  updateCountry,
  deleteCountry,
} from "../controllers/countries";

const router = Router();

router.get("/", getCountries);
router.get("/featured", getFeaturedCountries);
router.get("/region/:regionId", getCountriesByRegion);
router.get("/slug/:slug", getCountryBySlug);
router.get("/code/:countryCode", getCountryByCode);
router.get("/:id", getCountryById);
router.post("/", createCountry);
router.put("/:id", updateCountry);
router.delete("/:id", deleteCountry);

export default router;
