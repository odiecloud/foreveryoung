import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

const numericToDate = (value: any) => {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "number") return new Date(value);
  return new Date(value);
};

export const getBookings = async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  const limit = Number(req.query.limit ?? 100);

  const where: any = {};
  if (status) where.status = status;

  const bookings = await prisma.booking.findMany({
    where,
    take: Math.min(limit, 200),
    orderBy: {
      bookingDate: "desc",
    },
  });

  res.json(bookings.map((b) => ({ ...b, _id: b.id })));
};

export const getBookingById = async (req: Request, res: Response) => {
  const booking = await prisma.booking.findUnique({
    where: { id: req.params.id },
  });
  res.json(booking ? { ...booking, _id: booking.id } : null);
};

export const getBookingByReference = async (req: Request, res: Response) => {
  const booking = await prisma.booking.findFirst({
    where: { bookingReference: req.params.bookingReference },
  });
  res.json(booking ? { ...booking, _id: booking.id } : null);
};

export const getBookingsByUser = async (req: Request, res: Response) => {
  const bookings = await prisma.booking.findMany({
    where: { userId: req.params.userId },
    orderBy: { bookingDate: "desc" },
  });
  res.json(bookings.map((b) => ({ ...b, _id: b.id })));
};

export const getBookingsByAdvisor = async (req: Request, res: Response) => {
  const bookings = await prisma.booking.findMany({
    where: { advisorId: req.params.advisorId },
    take: 100,
    orderBy: { bookingDate: "desc" },
  });
  res.json(bookings.map((b) => ({ ...b, _id: b.id })));
};

export const getBookingsByTour = async (req: Request, res: Response) => {
  const bookings = await prisma.booking.findMany({
    where: {
      tourId: req.params.tourId,
      status: { not: "cancelled" },
    },
    orderBy: { bookingDate: "desc" },
  });
  res.json(bookings.map((b) => ({ ...b, _id: b.id })));
};

export const createBooking = async (req: Request, res: Response) => {
  const body = req.body;
  const bookingReference = `FYT${Date.now()}`;
  const travelDate = numericToDate(body.travelDate) ?? new Date();
  const bookingDate = new Date();

  const booking = await prisma.booking.create({
    data: {
      tourId: body.tourId,
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerPhone: body.customerPhone,
      travelDate,
      participants: body.participants,
      totalAmount: body.totalAmount,
      userId: body.userId,
      advisorId: body.advisorId,
      bookingSource: body.bookingSource ?? "direct",
      specialRequests: body.specialRequests,
      bookingReference,
      status: "pending",
      paymentStatus: "pending",
      commissionAmount: 0,
      bookingDate,
      commissionPaid: false,
      followUpSent: false,
      commissionLevel: 1,
      totalPrice: body.totalAmount,
      createdAt: bookingDate,
      updatedAt: bookingDate,
    },
  });

  if (body.tourId) {
    const tour = await prisma.tour.findUnique({ where: { id: body.tourId } });
    if (tour) {
      await prisma.tour.update({
        where: { id: body.tourId },
        data: {
          bookingCount: (tour.bookingCount ?? 0) + 1,
          lastBookedDate: new Date(),
          updatedAt: new Date(),
        },
      });
    }
  }

  res.json({ ...booking, _id: booking.id });
};

export const updateBooking = async (req: Request, res: Response) => {
  const updates = { ...req.body };
  delete updates.id;

  if (updates.travelDate) {
    updates.travelDate = numericToDate(updates.travelDate);
  }

  updates.updatedAt = new Date();

  const booking = await prisma.booking.update({
    where: { id: req.params.id },
    data: updates,
  });

  res.json({ ...booking, _id: booking.id });
};

export const updatePaymentStatus = async (req: Request, res: Response) => {
  const status = req.body.paymentStatus as string;
  const booking = await prisma.booking.update({
    where: { id: req.params.id },
    data: {
      paymentStatus: status,
      status: status === "paid" ? "confirmed" : "pending",
      updatedAt: new Date(),
    },
  });
  res.json({ ...booking, _id: booking.id });
};

export const cancelBooking = async (req: Request, res: Response) => {
  const reason = req.body.reason as string | undefined;
  const booking = await prisma.booking.update({
    where: { id: req.params.id },
    data: {
      status: "cancelled",
      cancelledDate: new Date(),
      notes: reason,
      updatedAt: new Date(),
    },
  });
  res.json({ ...booking, _id: booking.id });
};
