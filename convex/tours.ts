import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({
  args: { status: v.optional(v.string()), limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const tours = await ctx.db.query("tours").take(args.limit ?? 50);
    if (args.status) {
      return tours.filter((t) => t.status === args.status);
    }
    return tours;
  },
});

export const getById = query({
  args: { id: v.id("tours") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const tours = await ctx.db.query("tours").collect();
    return tours.find((t) => t.slug === args.slug) || null;
  },
});

export const getByCountry = query({
  args: { countryId: v.id("countries") },
  handler: async (ctx, args) => {
    const tours = await ctx.db.query("tours").take(50);
    return tours.filter((t) => t.countryId === args.countryId && t.status === "active");
  },
});

export const getByRegion = query({
  args: { regionId: v.id("regions") },
  handler: async (ctx, args) => {
    const tours = await ctx.db.query("tours").take(50);
    return tours.filter((t) => t.regionId === args.regionId && t.status === "active");
  },
});

export const getFeatured = query({
  handler: async (ctx) => {
    const tours = await ctx.db.query("tours").take(50);
    const activeTours = tours.filter((t) => t.status === "active");
    
    // First try to get tours marked as featured
    const featuredTours = activeTours.filter((t) => t.featured === true);
    if (featuredTours.length > 0) {
      return featuredTours.slice(0, 12);
    }
    
    // If no featured tours, return the most recent/popular active tours
    return activeTours
      .sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0))
      .slice(0, 12);
  },
});

export const search = query({
  args: { category: v.optional(v.string()), minPrice: v.optional(v.number()), maxPrice: v.optional(v.number()) },
  handler: async (ctx, args) => {
    let tours = await ctx.db.query("tours").take(50);
    tours = tours.filter((t) => t.status === "active");
    if (args.category) tours = tours.filter((t) => t.category === args.category);
    if (args.minPrice !== undefined) tours = tours.filter((t) => t.price >= args.minPrice!);
    if (args.maxPrice !== undefined) tours = tours.filter((t) => t.price <= args.maxPrice!);
    return tours;
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    slug: v.string(),
    description: v.optional(v.string()),
    destination: v.string(),
    destinationCountry: v.string(),
    countryId: v.optional(v.id("countries")),
    regionId: v.optional(v.id("regions")),
    category: v.union(
      v.literal("motorcoach_tours"),
      v.literal("rail_tours"),
      v.literal("cruises_tours"),
      v.literal("city_break_tours"),
      v.literal("agro_tours"),
      v.literal("adventure_tours"),
      v.literal("sports_tours"),
      v.literal("cultural_tours"),
      v.literal("conference_tours")
    ),
    price: v.number(),
    basePrice: v.optional(v.number()),
    duration: v.string(),
    durationDays: v.number(),
    maxParticipants: v.optional(v.number()),
    minParticipants: v.optional(v.number()),
    imageUrl: v.optional(v.string()),
    startDate: v.optional(v.string()),
    tourType: v.optional(v.string()),
    createdBy: v.id("users"),
    status: v.union(v.literal("active"), v.literal("inactive"), v.literal("draft")),
    inclusions: v.optional(v.string()),
    exclusions: v.optional(v.string()),
    itinerary: v.optional(v.string()),
    availableDates: v.optional(v.string()),
    difficultyLevel: v.optional(v.union(
      v.literal("easy"),
      v.literal("moderate"),
      v.literal("challenging"),
      v.literal("extreme")
    )),
  },
  handler: async (ctx, args) => {
    const insertData: Record<string, any> = {
      ...args,
      price: args.price,
      basePrice: args.basePrice ?? args.price,
      maxParticipants: args.maxParticipants ?? 0,
      minParticipants: args.minParticipants ?? 1,
      tourType: args.tourType ?? "group",
      bookingCount: 0,
      averageRating: 0,
      reviewCount: 0,
      popularityScore: 0,
      advisorCommissionRate: 10,
      mcaCommissionRate: 5,
      featured: false,
      difficultyLevel: args.difficultyLevel ?? "moderate",
      bookingDeadline: 7,
      minAge: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    return await ctx.db.insert("tours", insertData as any);
  },
});

export const update = mutation({
  args: {
    id: v.id("tours"),
    name: v.optional(v.string()),
    slug: v.optional(v.string()),
    description: v.optional(v.string()),
    destination: v.optional(v.string()),
    destinationCountry: v.optional(v.string()),
    countryId: v.optional(v.id("countries")),
    regionId: v.optional(v.id("regions")),
    category: v.optional(v.union(
      v.literal("motorcoach_tours"), v.literal("rail_tours"), v.literal("cruises_tours"),
      v.literal("city_break_tours"), v.literal("agro_tours"), v.literal("adventure_tours"),
      v.literal("sports_tours"), v.literal("cultural_tours"), v.literal("conference_tours")
    )),
    price: v.optional(v.number()),
    basePrice: v.optional(v.number()),
    duration: v.optional(v.string()),
    durationDays: v.optional(v.number()),
    maxParticipants: v.optional(v.number()),
    minParticipants: v.optional(v.number()),
    imageUrl: v.optional(v.string()),
    startDate: v.optional(v.string()),
    tourType: v.optional(v.string()),
    status: v.optional(v.union(v.literal("active"), v.literal("inactive"), v.literal("draft"))),
    featured: v.optional(v.boolean()),
    inclusions: v.optional(v.string()),
    exclusions: v.optional(v.string()),
    itinerary: v.optional(v.string()),
    availableDates: v.optional(v.string()),
    difficultyLevel: v.optional(v.union(
      v.literal("easy"),
      v.literal("moderate"),
      v.literal("challenging"),
      v.literal("extreme")
    )),
  },
  handler: async (ctx, args) => {
    const { id, ...rest } = args;
    // Strip any undefined values so Convex doesn't complain
    const updates: Record<string, any> = { updatedAt: Date.now() };
    const ALLOWED_FIELDS = [
      'name', 'slug', 'description', 'destination', 'destinationCountry',
      'countryId', 'regionId', 'category', 'price', 'basePrice', 'duration',
      'durationDays', 'maxParticipants', 'minParticipants', 'imageUrl',
      'startDate', 'tourType', 'status', 'featured', 'inclusions',
      'exclusions', 'itinerary', 'availableDates', 'difficultyLevel'
    ];
    for (const [k, v] of Object.entries(rest)) {
      if (v !== undefined && ALLOWED_FIELDS.includes(k)) {
        updates[k] = v;
      }
    }
    await ctx.db.patch(id, updates);
    return await ctx.db.get(id);
  },
});

export const incrementBookingCount = mutation({
  args: { id: v.id("tours") },
  handler: async (ctx, args) => {
    const tour = await ctx.db.get(args.id);
    if (!tour) throw new Error("Tour not found");
    await ctx.db.patch(args.id, {
      bookingCount: (tour.bookingCount ?? 0) + 1,
      lastBookedDate: Date.now(),
      updatedAt: Date.now(),
    });
  },
});

export const updateRating = mutation({
  args: { id: v.id("tours"), rating: v.number(), reviewCount: v.number() },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      averageRating: args.rating,
      reviewCount: args.reviewCount,
      updatedAt: Date.now(),
    });
  },
});

export const remove = mutation({
  args: { id: v.id("tours") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
