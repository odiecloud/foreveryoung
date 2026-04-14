import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({
  args: { 
    status: v.optional(
      v.union(
        v.literal("draft"),
        v.literal("pending"),
        v.literal("published"),
        v.literal("rejected"),
        v.literal("all")
      )
    ), 
    limit: v.optional(v.number()) 
  },
  handler: async (ctx, args) => {
    const allPosts = await ctx.db.query("blogPosts").take(args.limit ?? 50);
    if (!args.status || args.status === "all") {
      return allPosts;
    }
    return allPosts.filter((p) => p.status === args.status);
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

// Fields the form sends that are NOT in the schema — stripped before DB write
const STRIP = ["category","tags","ctaType","ctaValue","ctaText","keywords","metaTitle","metaDescription"];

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
    category: v.optional(v.string()),
    tags: v.optional(v.string()),
    ctaType: v.optional(v.string()),
    ctaValue: v.optional(v.string()),
    ctaText: v.optional(v.string()),
    keywords: v.optional(v.string()),
    metaTitle: v.optional(v.string()),
    metaDescription: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("blogPosts", {
      title: args.title,
      slug: args.slug,
      content: args.content,
      excerpt: args.excerpt,
      categoryId: args.categoryId,
      userId: args.userId,
      status: args.status,
      authorName: args.authorName,
      authorEmail: args.authorEmail,
      authorAvatar: args.authorAvatar,
      featuredImage: args.featuredImage,
      featured: args.featured ?? false,
      publishedAt: args.publishedAt,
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
    category: v.optional(v.string()),
    tags: v.optional(v.string()),
    ctaType: v.optional(v.string()),
    ctaValue: v.optional(v.string()),
    ctaText: v.optional(v.string()),
    keywords: v.optional(v.string()),
    metaTitle: v.optional(v.string()),
    metaDescription: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, category, tags, ctaType, ctaValue, ctaText, keywords, metaTitle, metaDescription, ...rest } = args;
    const updates: Record<string, any> = { updatedAt: Date.now() };
    for (const [k, val] of Object.entries(rest)) {
      if (val !== undefined) updates[k] = val;
    }
    await ctx.db.patch(id, updates);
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
