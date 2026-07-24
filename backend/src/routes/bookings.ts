import { Router } from "express";
import {
  getBookings,
  getBookingById,
  getBookingByReference,
  getBookingsByUser,
  getBookingsByAdvisor,
  getBookingsByTour,
  createBooking,
  updateBooking,
  updatePaymentStatus,
  cancelBooking,
} from "../controllers/bookings";

const router = Router();

router.get("/", getBookings);
router.get("/reference/:bookingReference", getBookingByReference);
router.get("/user/:userId", getBookingsByUser);
router.get("/advisor/:advisorId", getBookingsByAdvisor);
router.get("/tour/:tourId", getBookingsByTour);
router.post("/", createBooking);
router.put("/:id", updateBooking);
router.put("/:id/payment-status", updatePaymentStatus);
router.post("/:id/cancel", cancelBooking);
router.get("/:id", getBookingById);

export default router;
