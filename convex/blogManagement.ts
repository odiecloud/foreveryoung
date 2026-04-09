import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// CREATE BLOG POST
export const createBlogPost = mutation({
  args: {
    title: v.string(),
    slug: v.optional(v.string()),
    content: v.string(),
    excerpt: v.optional(v.string()),
    authorId: v.id("users"),
    categoryId: v.optional(v.id("blogCategories")),
    tourId: v.optional(v.id("tours")),
    countryId: v.optional(v.id("countries")),
    featuredImage: v.optional(v.string()),
    gallery: v.optional(v.string()),
    tags: v.optional(v.string()),
    metaTitle: v.optional(v.string()),
    metaDescription: v.optional(v.string()),
    keywords: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const slug =
      args.slug || args.title.toLowerCase().replace(/\s+/g, "-");

    // Get author info
    const author = await ctx.db.get(args.authorId);

    const postId = await ctx.db.insert("blogPosts", {
      title: args.title,
      slug: slug,
      content: args.content,
      excerpt: args.excerpt || args.content.substring(0, 160),
      userId: args.authorId,
      authorName: author?.firstName + " " + author?.lastName,
      authorEmail: author?.email,
      authorAvatar: author?.profileImage,
      categoryId: args.categoryId,
      tourId: args.tourId,
      countryId: args.countryId,
      featuredImage: args.featuredImage,
      gallery: args.gallery,
      status: "draft",
      featured: false,
      views: 0,
      likes: 0,
      rating: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return postId;
  },
});

// UPDATE BLOG POST
export const updateBlogPost = mutation({
  args: {
    postId: v.id("blogPosts"),
    updates: v.object({
      title: v.optional(v.string()),
      content: v.optional(v.string()),
      excerpt: v.optional(v.string()),
      featuredImage: v.optional(v.string()),
      gallery: v.optional(v.string()),
      categoryId: v.optional(v.id("blogCategories")),
      status: v.optional(v.string()),
      featured: v.optional(v.boolean()),
    }),
  },
  handler: async (ctx, args) => {
    const updates: any = {};

    if (args.updates.title) {
      updates.title = args.updates.title;
      updates.slug = args.updates.title.toLowerCase().replace(/\s+/g, "-");
    }
    if (args.updates.content) updates.content = args.updates.content;
    if (args.updates.excerpt) updates.excerpt = args.updates.excerpt;
    if (args.updates.featuredImage) updates.featuredImage = args.updates.featuredImage;
    if (args.updates.gallery) updates.gallery = args.updates.gallery;
    if (args.updates.categoryId) updates.categoryId = args.updates.categoryId;
    if (args.updates.status !== undefined) updates.status = args.updates.status;
    if (args.updates.featured !== undefined) updates.featured = args.updates.featured;

    updates.updatedAt = Date.now();

    await ctx.db.patch(args.postId, updates);
    return args.postId;
  },
});

// PUBLISH BLOG POST
export const publishBlogPost = mutation({
  args: { postId: v.id("blogPosts") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.postId, {
      status: "published",
      publishedAt: Date.now(),
      updatedAt: Date.now(),
    });
    return args.postId;
  },
});

// GET BLOG POST DETAILS
export const getBlogPost = query({
  args: { postId: v.id("blogPosts") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.postId);
  },
});

// GET ALL BLOG POSTS
export const getBlogPosts = query({
  args: {
    category: v.optional(v.string()),
    status: v.optional(v.string()),
    featured: v.optional(v.boolean()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    let query = ctx.db.query("blogPosts");

    if (args.featured) {
      query = query.withIndex("by_featured", (q) =>
        q.eq("featured", args.featured)
      );
    }

    const posts = await query.collect();

    let filtered = posts;
    if (args.status) {
      filtered = filtered.filter((p) => p.status === args.status);
    }
    if (args.category) {
      filtered = filtered.filter((p) => p.categoryId === args.category);
    }

    return filtered.slice(0, args.limit || 20);
  },
});

// ADD BLOG TAG
export const addBlogTag = mutation({
  args: {
    postId: v.id("blogPosts"),
    tagId: v.id("blogTags"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("blogPostTags", {
      postId: args.postId,
      tagId: args.tagId,
    });
  },
});

// INCREMENT BLOG VIEWS
export const incrementBlogViews = mutation({
  args: { postId: v.id("blogPosts") },
  handler: async (ctx, args) => {
    const post = await ctx.db.get(args.postId);
    if (post) {
      await ctx.db.patch(args.postId, {
        views: (post.views || 0) + 1,
      });
    }
    return args.postId;
  },
});
