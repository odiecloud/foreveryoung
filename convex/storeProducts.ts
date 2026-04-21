import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({
  args: { status: v.optional(v.string()), limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const products = await ctx.db.query("storeProducts").take(args.limit ?? 50);
    if (args.status) {
      return products.filter((p) => p.status === args.status);
    }
    return products;
  },
});

export const getById = query({
  args: { id: v.id("storeProducts") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const products = await ctx.db.query("storeProducts").collect();
    return products.find((p) => p.slug === args.slug) || null;
  },
});

export const getByCategory = query({
  args: { categoryId: v.id("storeCategories"), limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const products = await ctx.db.query("storeProducts").take(args.limit ?? 20);
    return products.filter((p) => p.categoryId === args.categoryId && p.status === "active");
  },
});

export const getFeatured = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const products = await ctx.db.query("storeProducts").take(args.limit ?? 12);
    return products.filter((p) => p.isFeatured === true && p.status === "active");
  },
});

export const getOnSale = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const products = await ctx.db.query("storeProducts").take(args.limit ?? 12);
    return products.filter((p) => p.isOnSale === true && p.status === "active");
  },
});

export const search = query({
  args: { categoryId: v.optional(v.id("storeCategories")), minPrice: v.optional(v.number()), maxPrice: v.optional(v.number()) },
  handler: async (ctx, args) => {
    let products = await ctx.db.query("storeProducts").take(50);
    products = products.filter((p) => p.status === "active");
    if (args.categoryId) products = products.filter((p) => p.categoryId === args.categoryId);
    if (args.minPrice !== undefined) products = products.filter((p) => p.price >= args.minPrice!);
    if (args.maxPrice !== undefined) products = products.filter((p) => p.price <= args.maxPrice!);
    return products;
  },
});

export const create = mutation({
  args: {
    categoryId: v.optional(v.id("storeCategories")),
    name: v.string(),
    slug: v.optional(v.string()),
    description: v.optional(v.string()),
    price: v.number(),
    salePrice: v.optional(v.number()),
    originalPrice: v.optional(v.number()),
    stockQuantity: v.optional(v.number()),
    stock: v.optional(v.number()),
    imageUrl: v.optional(v.string()),
    category: v.optional(v.string()),
    isFeatured: v.optional(v.boolean()),
    isOnSale: v.optional(v.boolean()),
    status: v.union(v.literal("active"), v.literal("inactive"), v.literal("draft")),
  },
  handler: async (ctx, args) => {
    const slug = args.slug || args.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    const stockQty = args.stockQuantity ?? args.stock ?? 0
    const discountPercentage = args.originalPrice && args.originalPrice > args.price
      ? Math.round(((args.originalPrice - args.price) / args.originalPrice) * 100)
      : 0;
    return await ctx.db.insert("storeProducts", {
      ...args,
      slug,
      stockQuantity: stockQty,
      discountPercentage,
      stockStatus: stockQty > 10 ? "in_stock" : stockQty > 0 ? "low_stock" : "out_of_stock",
      rating: 0,
      reviewCount: 0,
      isFeatured: args.isFeatured ?? false,
      isOnSale: args.isOnSale ?? discountPercentage > 0,
      views: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("storeProducts"),
    name: v.optional(v.string()),
    price: v.optional(v.number()),
    stockQuantity: v.optional(v.number()),
    status: v.optional(v.union(v.literal("active"), v.literal("inactive"), v.literal("draft"))),
    isFeatured: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;

    let stockStatus: "in_stock" | "low_stock" | "out_of_stock" | undefined = undefined;
    if (args.stockQuantity !== undefined) {
      stockStatus =
        args.stockQuantity > 10 ? "in_stock" : args.stockQuantity > 0 ? "low_stock" : "out_of_stock";
    }

    const patchValue: Record<string, any> = {
      ...updates,
      updatedAt: Date.now(),
    };
    if (stockStatus) patchValue.stockStatus = stockStatus;

    await ctx.db.patch(id, patchValue as any);
    return await ctx.db.get(id);
  },
});

export const incrementViews = mutation({
  args: { id: v.id("storeProducts") },
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.id);
    if (product) {
      await ctx.db.patch(args.id, {
        views: (product.views ?? 0) + 1,
      });
    }
  },
});

export const remove = mutation({
  args: { id: v.id("storeProducts") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
