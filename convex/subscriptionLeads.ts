import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    whatsapp: v.optional(v.string()),
    country: v.string(),
    host: v.optional(v.string()),
    tourId: v.optional(v.id("tours")),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("subscriptionLeads", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

export const getAll = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 200;
    return await ctx.db
      .query("subscriptionLeads")
      .withIndex("by_createdAt")
      .order("desc")
      .take(limit);
  },
});
