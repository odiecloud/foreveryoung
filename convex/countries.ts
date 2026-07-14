import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({
  args: { 
    regionId: v.optional(v.id("regions")), 
    status: v.optional(v.union(v.literal("active"), v.literal("inactive")))
  },
  handler: async (ctx, args) => {
    const allCountries = await ctx.db.query("countries").take(100);
    let result = allCountries;
    if (args.regionId) result = result.filter((c) => c.regionId === args.regionId);
    if (args.status) result = result.filter((c) => c.status === args.status);
    return result;
  },
});

export const getById = query({
  args: { id: v.id("countries") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const allCountries = await ctx.db.query("countries").collect();
    return allCountries.find((c) => c.slug === args.slug) || null;
  },
});

export const getByCode = query({
  args: { countryCode: v.string() },
  handler: async (ctx, args) => {
    const allCountries = await ctx.db.query("countries").collect();
    return allCountries.find((c) => c.countryCode === args.countryCode) || null;
  },
});

export const getFeatured = query({
  handler: async (ctx) => {
    const allCountries = await ctx.db.query("countries").take(20);
    return allCountries.filter((c) => c.featured === true && c.status === "active");
  },
});

export const getByRegion = query({
  args: { regionId: v.id("regions") },
  handler: async (ctx, args) => {
    const allCountries = await ctx.db.query("countries").take(50);
    return allCountries.filter((c) => c.regionId === args.regionId && c.status === "active");
  },
});

export const create = mutation({
  args: {
    regionId: v.id("regions"),
    name: v.string(),
    slug: v.optional(v.string()),
    countryCode: v.optional(v.string()),
    description: v.optional(v.string()),
    currency: v.optional(v.string()),
    capital: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    status: v.union(v.literal("active"), v.literal("inactive")),
  },
  handler: async (ctx, args) => {
    const slug = args.slug || args.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    const countryCode = args.countryCode || ''
    return await ctx.db.insert("countries", {
      regionId: args.regionId,
      name: args.name,
      slug,
      countryCode,
      description: args.description,
      currency: args.currency,
      capital: args.capital,
      imageUrl: args.imageUrl,
      status: args.status,
      featured: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("countries"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    status: v.optional(v.union(v.literal("active"), v.literal("inactive"))),
    featured: v.optional(v.boolean()),
    imageUrl: v.optional(v.string()),
    coverImage: v.optional(v.string()),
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
  args: { id: v.id("countries") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// One-time migration: set visit-XX slugs on country records
export const migrateSlugsToDIscover = mutation({
  handler: async (ctx) => {
    const nameToSlug: Record<string, string> = {
      'Rwanda':        'visit-rw',
      'Kenya':         'visit-ke',
      'Tanzania':      'visit-tz',
      'Ghana':         'visit-gh',
      'South Africa':  'visit-za',
      'Morocco':       'visit-ma',
      'Uganda':        'visit-ug',
      'Nigeria':       'visit-ng',
      'Egypt':         'visit-eg',
      'Canada':        'visit-ca',
      'United States': 'visit-us',
    }
    const countries = await ctx.db.query('countries').collect()
    let updated = 0
    for (const country of countries) {
      if (country.name && nameToSlug[country.name]) {
        await ctx.db.patch(country._id, { slug: nameToSlug[country.name], updatedAt: Date.now() })
        updated++
      }
    }
    return { updated }
  },
})
