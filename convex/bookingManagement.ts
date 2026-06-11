import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// CREATE BOOKING
export const createBooking = mutation({
  args: {
    tourId: v.id("tours"),
    customerName: v.string(),
    customerEmail: v.string(),
    customerPhone: v.optional(v.string()),
    preferredDate: v.number(),
    numberOfTravelers: v.number(),
    totalAmount: v.number(),
    depositPercentage: v.optional(v.number()),
    paymentMethod: v.optional(v.string()),
    specialRequests: v.optional(v.string()),
    dietaryNeeds: v.optional(v.string()),
    advisorId: v.optional(v.id("users")),
    userId: v.optional(v.id("users")),
  },
  handler: async (ctx, args) => {
    // Generate booking reference
    const bookingRef =
      "FYT-" + Date.now().toString().slice(-8) + Math.random().toString(36).substring(7).toUpperCase();

    const bookingId = await ctx.db.insert("bookings", {
      bookingReference: bookingRef,
      tourId: args.tourId,
      customerName: args.customerName,
      customerEmail: args.customerEmail,
      customerPhone: args.customerPhone,
      userId: args.userId,
      advisorId: args.advisorId,
      travelDate: args.preferredDate,
      participants: args.numberOfTravelers,
      totalAmount: args.totalAmount,
      totalPrice: args.totalAmount,
      status: "pending",
      paymentStatus: "pending",
      paymentMethod: args.paymentMethod,
      bookingSource: args.advisorId ? "advisor" : "direct",
      commissionAmount: 0,
      commissionLevel: 0,
      commissionPaid: false,
      followUpSent: false,
      notes: args.specialRequests || "",
      bookingDate: Date.now(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Create booking details
    await ctx.db.insert("bookingDetails", {
      bookingId: bookingId,
      dietaryRequirements: args.dietaryNeeds,
      specialRequests: args.specialRequests,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return {
      bookingId,
      bookingReference: bookingRef,
    };
  },
});

// ADD BOOKING PARTICIPANT
export const addBookingParticipant = mutation({
  args: {
    bookingId: v.id("bookings"),
    fullName: v.string(),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    dateOfBirth: v.optional(v.number()),
    nationality: v.optional(v.string()),
    passportNumber: v.optional(v.string()),
    roomPreference: v.optional(v.string()),
    dietaryRequirements: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("bookingParticipants", {
      bookingId: args.bookingId,
      fullName: args.fullName,
      email: args.email,
      phone: args.phone,
      dateOfBirth: args.dateOfBirth,
      nationality: args.nationality,
      passportNumber: args.passportNumber,
      roomPreference: args.roomPreference,
      dietaryRequirements: args.dietaryRequirements,
      createdAt: Date.now(),
    });
  },
});

// UPDATE BOOKING STATUS
export const updateBookingStatus = mutation({
  args: {
    bookingId: v.id("bookings"),
    newStatus: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const booking = await ctx.db.get(args.bookingId);
    if (!booking) return null;

    const oldStatus = booking.status;

    await ctx.db.patch(args.bookingId, {
      status: args.newStatus,
      confirmedDate: args.newStatus === "confirmed" ? Date.now() : undefined,
      cancelledDate: args.newStatus === "cancelled" ? Date.now() : undefined,
      updatedAt: Date.now(),
    });

    // Record status change in history
    await ctx.db.insert("bookingStatusHistory", {
      bookingId: args.bookingId,
      oldStatus: oldStatus,
      newStatus: args.newStatus,
      notes: args.notes,
      createdAt: Date.now(),
    });

    return args.bookingId;
  },
});

// PROCESS BOOKING PAYMENT
export const processBookingPayment = mutation({
  args: {
    bookingId: v.id("bookings"),
    amount: v.number(),
    paymentMethod: v.string(),
    transactionId: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const booking = await ctx.db.get(args.bookingId);
    if (!booking) return null;

    // Create payment record
    const paymentId = await ctx.db.insert("bookingPayments", {
      bookingId: args.bookingId,
      amount: args.amount,
      paymentMethod: args.paymentMethod,
      transactionId: args.transactionId,
      status: "completed",
      paymentDate: Date.now(),
      refundAmount: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Update booking payment status
    const newPaymentStatus = args.amount >= booking.totalAmount ? "paid" : "partial";

    await ctx.db.patch(args.bookingId, {
      paymentStatus: newPaymentStatus,
      updatedAt: Date.now(),
    });

    return {
      paymentId,
      paymentStatus: newPaymentStatus,
    };
  },
});

// GET BOOKING WITH DETAILS
export const getBookingWithDetails = query({
  args: { bookingId: v.id("bookings") },
  handler: async (ctx, args) => {
    const booking = await ctx.db.get(args.bookingId);
    if (!booking) return null;

    const participants = await ctx.db
      .query("bookingParticipants")
      .withIndex("by_booking", (q) => q.eq("bookingId", args.bookingId))
      .collect();

    const details = await ctx.db
      .query("bookingDetails")
      .withIndex("by_booking", (q) => q.eq("bookingId", args.bookingId))
      .first();

    const tour = await ctx.db.get(booking.tourId);

    return {
      ...booking,
      participants,
      details,
      tourName: tour?.name,
    };
  },
});

// GET USER BOOKINGS
export const getUserBookings = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("bookings")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
  },
});

// GET ADVISOR BOOKINGS
export const getAdvisorBookings = query({
  args: { advisorId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("bookings")
      .withIndex("by_advisor", (q) => q.eq("advisorId", args.advisorId))
      .collect();
  },
});

// CONFIRM BOOKING
export const confirmBooking = mutation({
  args: {
    bookingId: v.id("bookings"),
    confirmNotes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const booking = await ctx.db.get(args.bookingId);
    if (!booking) return null;

    await ctx.db.patch(args.bookingId, {
      status: "confirmed",
      confirmedDate: Date.now(),
      notes: args.confirmNotes || booking.notes,
      updatedAt: Date.now(),
    });

    // Create notification only if there's a user or advisor to notify
    const notifyUserId = booking.userId ?? booking.advisorId;
    if (notifyUserId) {
      await ctx.db.insert("notifications", {
        userId: notifyUserId,
        title: "Booking Confirmed",
        message: `Your booking ${booking.bookingReference} has been confirmed!`,
        type: "booking",
        isRead: false,
        createdAt: Date.now(),
      });
    }

    return args.bookingId;
  },
});

// SEND BOOKING INVOICE
export const sendBookingInvoice = mutation({
  args: {
    bookingId: v.id("bookings"),
  },
  handler: async (ctx, args) => {
    const booking = await ctx.db.get(args.bookingId);
    if (!booking) return null;

    // In a real app, this would integrate with an email service
    // For now, we just mark that the invoice was sent

    await ctx.db.patch(args.bookingId, {
      updatedAt: Date.now(),
    });

    return {
      success: true,
      message: "Invoice sent to " + booking.customerEmail,
    };
  },
});

// CALCULATE BOOKING COMMISSION
export const calculateBookingCommission = mutation({
  args: {
    bookingId: v.id("bookings"),
    advisorId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const booking = await ctx.db.get(args.bookingId);
    const tour = await ctx.db.get(booking!.tourId);
    const advisor = await ctx.db.get(args.advisorId);

    if (!booking || !tour || !advisor) return null;

    // Determine commission rate based on advisor rank
    let commissionRate = (tour as any).advisorCommissionRate || 0.10;
    if (advisor.advisorRank === "senior") {
      commissionRate = 0.12;
    } else if (advisor.advisorRank === "executive") {
      commissionRate = 0.15;
    }

    const commissionAmount = booking.totalAmount * commissionRate;

    // Create commission record
    const commissionId = await ctx.db.insert("commissions", {
      bookingId: args.bookingId,
      userId: args.advisorId,
      commissionType: "direct",
      commissionRate: commissionRate,
      commissionAmount: commissionAmount,
      status: "pending",
      createdAt: Date.now(),
    });

    // Update booking with commission
    await ctx.db.patch(args.bookingId, {
      commissionAmount: commissionAmount,
      commissionLevel: advisor.advisorRank === "senior" ? 1 : advisor.advisorRank === "executive" ? 2 : 0,
      updatedAt: Date.now(),
    });

    return {
      commissionId,
      commissionAmount,
      commissionRate,
    };
  },
});
