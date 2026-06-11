import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

const documentTypeValidator = v.union(
  v.literal("passport"),
  v.literal("visa"),
  v.literal("insurance"),
  v.literal("vaccination"),
  v.literal("flight_ticket"),
  v.literal("hotel_voucher"),
  v.literal("itinerary"),
  v.literal("other")
);

const documentStatusValidator = v.union(
  v.literal("pending"),
  v.literal("verified"),
  v.literal("expired")
);

export const getPending = query({
  handler: async (ctx) => {
    const docs = await ctx.db
      .query("userDocuments")
      .order("desc")
      .take(100);
    return docs.filter((doc) => doc.status === "pending");
  },
});

export const getByUser = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("userDocuments")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
  },
});

export const getByBooking = query({
  args: { bookingId: v.id("bookings") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("userDocuments")
      .withIndex("by_booking", (q) => q.eq("bookingId", args.bookingId))
      .collect();
  },
});

export const getAll = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("userDocuments")
      .order("desc")
      .take(args.limit ?? 100);
  },
});

export const create = mutation({
  args: {
    userId: v.id("users"),
    bookingId: v.optional(v.id("bookings")),
    documentName: v.string(),
    documentType: documentTypeValidator,
    documentUrl: v.string(),
    fileSize: v.optional(v.number()),
    mimeType: v.optional(v.string()),
    expiryDate: v.optional(v.number()),
    issuedDate: v.optional(v.number()),
    notes: v.optional(v.string()),
    uploadedBy: v.union(v.literal("user"), v.literal("admin")),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("userDocuments", {
      ...args,
      status: "pending",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("userDocuments"),
    status: documentStatusValidator,
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, { ...updates, updatedAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id("userDocuments") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
