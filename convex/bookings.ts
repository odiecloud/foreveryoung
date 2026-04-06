import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({
  args: { 
    status: v.optional(
      v.union(
        v.literal("pending"),
        v.literal("confirmed"),
        v.literal("paid"),
        v.literal("cancelled"),
        v.literal("completed")
      )
    ), 
    limit: v.optional(v.number()) 
  },
  handler: async (ctx, args) => {
    const allBookings = await ctx.db.query("bookings").take(args.limit ?? 100);
    if (args.status) {
      return allBookings.filter((b) => b.status === args.status);
    }
    return allBookings;
  },
});

export const getById = query({
  args: { id: v.id("bookings") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getByReference = query({
  args: { bookingReference: v.string() },
  handler: async (ctx, args) => {
    const allBookings = await ctx.db.query("bookings").collect();
    return allBookings.find((b) => b.bookingReference === args.bookingReference) || null;
  },
});

export const getByUser = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const allBookings = await ctx.db.query("bookings").collect();
    return allBookings.filter((b) => b.userId === args.userId);
  },
});

export const getByAdvisor = query({
  args: { advisorId: v.id("users") },
  handler: async (ctx, args) => {
    const allBookings = await ctx.db.query("bookings").take(100);
    return allBookings.filter((b) => b.advisorId === args.advisorId);
  },
});

export const getByTour = query({
  args: { tourId: v.id("tours") },
  handler: async (ctx, args) => {
    const allBookings = await ctx.db.query("bookings").collect();
    return allBookings.filter((b) => b.tourId === args.tourId && b.status !== "cancelled");
  },
});

export const create = mutation({
  args: {
    tourId: v.id("tours"),
    customerName: v.string(),
    customerEmail: v.string(),
    customerPhone: v.optional(v.string()),
    travelDate: v.number(),
    participants: v.number(),
    totalAmount: v.number(),
    userId: v.optional(v.id("users")),
    advisorId: v.optional(v.id("users")),
    bookingSource: v.optional(
      v.union(
        v.literal("direct"),
        v.literal("advisor"),
        v.literal("mca"),
        v.literal("partner")
      )
    ),
    specialRequests: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("bookings", {
      ...args,
      bookingReference: `FYT${Date.now()}`,
      status: "pending",
      paymentStatus: "pending",
      commissionAmount: 0,
      bookingDate: Date.now(),
      commissionPaid: false,
      followUpSent: false,
      commissionLevel: 1,
      bookingSource: args.bookingSource ?? "direct",
      totalPrice: args.totalAmount,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Increment tour booking count
    const tour = await ctx.db.get(args.tourId);
    if (tour) {
      await ctx.db.patch(args.tourId, {
        bookingCount: (tour.bookingCount ?? 0) + 1,
        lastBookedDate: Date.now(),
        updatedAt: Date.now(),
      });
    }

    return id;
  },
});

export const update = mutation({
  args: {
    id: v.id("bookings"),
    status: v.optional(
      v.union(
        v.literal("pending"),
        v.literal("confirmed"),
        v.literal("paid"),
        v.literal("cancelled"),
        v.literal("completed")
      )
    ),
    paymentStatus: v.optional(
      v.union(
        v.literal("pending"),
        v.literal("partial"),
        v.literal("paid"),
        v.literal("refunded")
      )
    ),
    customerReview: v.optional(v.string()),
    customerRating: v.optional(v.number()),
    notes: v.optional(v.string()),
    participants: v.optional(v.number()),
    travelDate: v.optional(v.number()),
    specialRequests: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, {
      ...updates,
      updatedAt: Date.now(),
    });
    return await ctx.db.get(id);
  },
});

export const updatePaymentStatus = mutation({
  args: { 
    id: v.id("bookings"), 
    paymentStatus: v.union(
      v.literal("pending"),
      v.literal("partial"),
      v.literal("paid"),
      v.literal("refunded")
    ),
    paidAmount: v.number() 
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      paymentStatus: args.paymentStatus,
      status: args.paymentStatus === "paid" ? "confirmed" : "pending",
      updatedAt: Date.now(),
    });
  },
});

export const cancel = mutation({
  args: { id: v.id("bookings"), reason: v.optional(v.string()) },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      status: "cancelled",
      cancelledDate: Date.now(),
      notes: args.reason,
      updatedAt: Date.now(),
    });
  },
});

export const getStatsForAdvisor = query({
  args: { advisorId: v.id("users") },
  handler: async (ctx, args) => {
    const allBookings = await ctx.db.query("bookings").collect();
    const bookings = allBookings.filter((b) => b.advisorId === args.advisorId);

    const stats = {
      totalBookings: bookings.length,
      confirmedBookings: bookings.filter((b) => b.status === "confirmed").length,
      paidBookings: bookings.filter((b) => b.paymentStatus === "paid").length,
      totalRevenue: bookings.reduce((sum, b) => sum + b.totalAmount, 0),
      commissionEarned: bookings.reduce((sum, b) => sum + b.commissionAmount, 0),
    };
    return stats;
  },
});

export const remove = mutation({
  args: { id: v.id("bookings") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
