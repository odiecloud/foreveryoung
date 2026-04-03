import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getByUser = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const allNotifs = await ctx.db.query("notifications").take(50);
    return allNotifs.filter((n) => n.userId === args.userId);
  },
});

export const getUnread = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const allNotifs = await ctx.db.query("notifications").collect();
    return allNotifs.filter((n) => n.userId === args.userId && n.isRead === false);
  },
});

export const create = mutation({
  args: {
    userId: v.id("users"),
    title: v.string(),
    message: v.string(),
    type: v.union(
      v.literal("booking"),
      v.literal("commission"),
      v.literal("system"),
      v.literal("promotion")
    ),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("notifications", {
      ...args,
      isRead: false,
      createdAt: Date.now(),
    });
  },
});

export const markAsRead = mutation({
  args: { id: v.id("notifications") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { isRead: true });
  },
});

export const markAllAsRead = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const allNotifs = await ctx.db.query("notifications").collect();
    const userNotifs = allNotifs.filter((n) => n.userId === args.userId);

    for (const notif of userNotifs) {
      await ctx.db.patch(notif._id, { isRead: true });
    }
  },
});
