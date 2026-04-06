import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({
  args: { 
    status: v.optional(
      v.union(
        v.literal("draft"),
        v.literal("pending"),
        v.literal("published"),
        v.literal("rejected")
      )
    ), 
    limit: v.optional(v.number()) 
  },
  handler: async (ctx, args) => {
    const allPosts = await ctx.db.query("blogPosts").take(args.limit ?? 50);
    if (args.status) {
      return allPosts.filter((p) => p.status === args.status);
    } else {
      return allPosts.filter((p) => p.status === "published");
    }
  },
});

export const getById = query({
  args: { id: v.id("blogPosts") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const allPosts = await ctx.db.query("blogPosts").collect();
    return allPosts.find((p) => p.slug === args.slug) || null;
  },
});

export const getByCategory = query({
  args: { categoryId: v.id("blogCategories"), limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const allPosts = await ctx.db.query("blogPosts").take(args.limit ?? 20);
    return allPosts.filter((p) => p.categoryId === args.categoryId && p.status === "published");
  },
});

export const getFeatured = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const allPosts = await ctx.db.query("blogPosts").take(args.limit ?? 6);
    return allPosts.filter((p) => p.featured === true && p.status === "published");
  },
});

export const getRecent = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const allPosts = await ctx.db.query("blogPosts").take(args.limit ?? 10);
    return allPosts.filter((p) => p.status === "published");
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    slug: v.string(),
    content: v.string(),
    excerpt: v.optional(v.string()),
    categoryId: v.optional(v.id("blogCategories")),
    userId: v.optional(v.id("users")),
    status: v.union(
      v.literal("draft"),
      v.literal("pending"),
      v.literal("published"),
      v.literal("rejected")
    ),
    authorName: v.optional(v.string()),
    authorEmail: v.optional(v.string()),
    authorAvatar: v.optional(v.string()),
    featuredImage: v.optional(v.string()),
    featured: v.optional(v.boolean()),
    publishedAt: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("blogPosts", {
      ...args,
      featured: args.featured ?? false,
      views: 0,
      likes: 0,
      rating: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("blogPosts"),
    title: v.optional(v.string()),
    slug: v.optional(v.string()),
    content: v.optional(v.string()),
    excerpt: v.optional(v.string()),
    status: v.optional(
      v.union(
        v.literal("draft"),
        v.literal("pending"),
        v.literal("published"),
        v.literal("rejected")
      )
    ),
    featured: v.optional(v.boolean()),
    authorName: v.optional(v.string()),
    authorEmail: v.optional(v.string()),
    authorAvatar: v.optional(v.string()),
    featuredImage: v.optional(v.string()),
    publishedAt: v.optional(v.number()),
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

export const incrementViews = mutation({
  args: { id: v.id("blogPosts") },
  handler: async (ctx, args) => {
    const post = await ctx.db.get(args.id);
    if (post) {
      await ctx.db.patch(args.id, {
        views: (post.views ?? 0) + 1,
      });
    }
  },
});

export const incrementLikes = mutation({
  args: { id: v.id("blogPosts") },
  handler: async (ctx, args) => {
    const post = await ctx.db.get(args.id);
    if (post) {
      await ctx.db.patch(args.id, {
        likes: (post.likes ?? 0) + 1,
      });
    }
  },
});

export const remove = mutation({
  args: { id: v.id("blogPosts") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
