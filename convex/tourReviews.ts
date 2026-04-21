import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getByTour = query({
  args: { tourId: v.id("tours"), status: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const reviews = await ctx.db
      .query("tourReviews")
      .withIndex("by_tour", (q) => q.eq("tourId", args.tourId))
      .order("desc")
      .take(50);
    if (args.status) {
      return reviews.filter((r) => r.status === args.status);
    }
    return reviews;
  },
});

export const getAll = query({
  args: { status: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const reviews = await ctx.db.query("tourReviews").order("desc").take(200);
    if (args.status) return reviews.filter((r) => r.status === args.status);
    return reviews;
  },
});

export const create = mutation({
  args: {
    tourId: v.id("tours"),
    customerName: v.string(),
    customerEmail: v.optional(v.string()),
    rating: v.number(),
    reviewTitle: v.optional(v.string()),
    reviewText: v.optional(v.string()),
    travelDate: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("tourReviews", {
      tourId: args.tourId,
      customerName: args.customerName,
      customerEmail: args.customerEmail,
      rating: args.rating,
      reviewTitle: args.reviewTitle,
      reviewText: args.reviewText,
      travelDate: args.travelDate,
      verifiedBooking: false,
      status: "pending",
      helpfulVotes: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    return id;
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("tourReviews"),
    status: v.union(v.literal("pending"), v.literal("approved"), v.literal("rejected")),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status, updatedAt: Date.now() });
    // Recalculate tour average rating from approved reviews
    const review = await ctx.db.get(args.id);
    if (!review) return;
    const approved = await ctx.db
      .query("tourReviews")
      .withIndex("by_tour", (q) => q.eq("tourId", review.tourId))
      .collect();
    const approvedOnly = approved.filter((r) => r.status === "approved");
    const avg = approvedOnly.length
      ? approvedOnly.reduce((s, r) => s + r.rating, 0) / approvedOnly.length
      : 0;
    await ctx.db.patch(review.tourId, {
      averageRating: Math.round(avg * 10) / 10,
      reviewCount: approvedOnly.length,
      updatedAt: Date.now(),
    });
  },
});

export const remove = mutation({
  args: { id: v.id("tourReviews") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
