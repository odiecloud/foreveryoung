import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getPending = query({
  handler: async (ctx) => {
    const docs = await ctx.db
      .query("userDocuments")
      .order("desc")
      .take(100);
    
    // Filter pending status safely
    return docs.filter(doc => doc.status === "pending");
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

export const getAll = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    return await ctx.db.query("userDocuments").order("desc").take(args.limit ?? 100);
  },
});

export const create = mutation({
  args: {
    userId: v.id("users"),
    title: v.string(),
    type: v.string(),
    fileUrl: v.optional(v.string()),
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
    status: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    await ctx.db.patch(id, { ...updates, updatedAt: Date.now() });
  },
});
