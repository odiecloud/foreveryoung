import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({
  args: { status: v.optional(v.string()), limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const regions = await ctx.db.query("regions").take(args.limit ?? 50);
    if (args.status) {
      return regions.filter((r) => r.status === args.status);
    }
    return regions;
  },
});

export const getById = query({
  args: { id: v.id("regions") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const regions = await ctx.db.query("regions").collect();
    return regions.find((r) => r.slug === args.slug) || null;
  },
});

export const getFeatured = query({
  handler: async (ctx) => {
    const regions = await ctx.db.query("regions").take(10);
    return regions.filter((r) => r.featured === true && r.status === "active");
  },
});

export const getWithCountries = query({
  args: { id: v.id("regions") },
  handler: async (ctx, args) => {
    const region = await ctx.db.get(args.id);
    if (!region) return null;

    const allCountries = await ctx.db.query("countries").collect();
    const countries = allCountries.filter((c) => c.regionId === args.id && c.status === "active");

    return { ...region, countries };
  },
});

export const getAllWithCountries = query({
  args: { status: v.optional(v.string()) },
  handler: async (ctx, args) => {
    let regions = await ctx.db.query("regions").take(50);
    if (args.status) {
      regions = regions.filter((r) => r.status === args.status);
    }

    const allCountries = await ctx.db.query("countries").collect();

    return regions.map((region) => {
      const countries = allCountries
        .filter((c) => c.regionId === region._id && c.status === "active")
        .slice(0, 10);
      return { ...region, countries };
    });
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    slug: v.optional(v.string()),
    code: v.optional(v.string()),
    description: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    status: v.union(v.literal("active"), v.literal("inactive")),
  },
  handler: async (ctx, args) => {
    const slug = args.slug || args.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    return await ctx.db.insert("regions", {
      ...args,
      slug,
      featured: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("regions"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    status: v.optional(v.union(v.literal("active"), v.literal("inactive"))),
    featured: v.optional(v.boolean()),
    imageUrl: v.optional(v.string()),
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

export const remove = mutation({
  args: { id: v.id("regions") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
