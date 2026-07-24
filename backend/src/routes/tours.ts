import { Router } from "express";
import {
  getTours,
  getTourById,
  getTourBySlug,
  getToursByCountry,
  getToursByRegion,
  getToursByDestinationCountry,
  getToursByDestinationCountries,
  getFeaturedTours,
  searchTours,
  createTour,
  updateTour,
  deleteTour,
} from "../controllers/tours";

const router = Router();

router.get("/", getTours);
router.get("/featured", getFeaturedTours);
router.get("/search", searchTours);
router.get("/country/:countryId", getToursByCountry);
router.get("/region/:regionId", getToursByRegion);
router.get("/destination/:countryName", getToursByDestinationCountry);
router.post("/destinations", getToursByDestinationCountries);
router.get("/slug/:slug", getTourBySlug);
router.get("/:id", getTourById);

// Admin CRUD
router.post("/", createTour);
router.put("/:id", updateTour);
router.delete("/:id", deleteTour);

export default router;
