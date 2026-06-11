import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getNewCount = query({
  handler: async (ctx) => {
    const messages = await ctx.db
      .query("contactMessages")
      .order("desc")
      .take(100);
    
    const unread = messages.filter(
      (m) => !m.isRead && (!m.status || (m.status !== "archived" && m.status !== "read"))
    );
    
    return unread.length;
  },
});

export const getAll = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("contactMessages")
      .order("desc")
      .take(args.limit ?? 100);
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    subject: v.optional(v.string()),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("contactMessages", {
      ...args,
      isRead: false,
      createdAt: Date.now(),
    });
  },
});

export const markAsRead = mutation({
  args: { id: v.id("contactMessages") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { isRead: true, readAt: Date.now() });
  },
});

export const markAllAsRead = mutation({
  args: {},
  handler: async (ctx) => {
    const all = await ctx.db.query("contactMessages").collect();
    const unread = all.filter((m) => !m.isRead && m.status !== "archived");
    for (const msg of unread) {
      await ctx.db.patch(msg._id, { isRead: true, readAt: Date.now() });
    }
    return { updated: unread.length };
  },
});
