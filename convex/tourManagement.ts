import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// CREATE TOUR
export const createTour = mutation({
  args: {
    tourTitle: v.string(),
    tourCode: v.string(),
    country: v.string(),
    countryId: v.id("countries"),
    city: v.string(),
    category: v.string(),
    duration: v.number(),
    minGroupSize: v.number(),
    maxGroupSize: v.number(),
    basePrice: v.number(),
    currency: v.string(),
    depositPercentage: v.number(),
    description: v.string(),
    itinerary: v.optional(v.string()),
    heroImage: v.optional(v.string()),
    gallery: v.optional(v.string()),
    inclusions: v.optional(v.string()),
    exclusions: v.optional(v.string()),
    createdBy: v.id("users"),
  },
  handler: async (ctx, args) => {
    const slug = args.tourTitle.toLowerCase().replace(/\s+/g, '-');
    
    const tourId = await ctx.db.insert("tours", {
      name: args.tourTitle,
      slug: slug,
      tourCode: args.tourCode,
      destinationCountry: args.country,
      countryId: args.countryId,
      destination: args.city,
      category: args.category as any,
      durationDays: args.duration,
      minParticipants: args.minGroupSize,
      maxParticipants: args.maxGroupSize,
      basePrice: args.basePrice,
      price: args.basePrice,
      currency: args.currency || "USD",
      description: args.description,
      longDescription: args.description,
      itinerary: args.itinerary,
      imageUrl: args.heroImage,
      gallery: args.gallery,
      inclusions: args.inclusions,
      exclusions: args.exclusions,
      status: "draft",
      featured: false,
      createdBy: args.createdBy,
      advisorCommissionRate: 0.10,
      mcaCommissionRate: 0.15,
      bookingCount: 0,
      averageRating: 0,
      reviewCount: 0,
      popularityScore: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Create pricing details
    await ctx.db.insert("tourPricingDetails", {
      tourId: tourId,
      currency: args.currency || "USD",
      basePrice: args.basePrice,
      depositPercentage: args.depositPercentage,
      depositAmount: args.basePrice * (args.depositPercentage / 100),
      commissionAdvisor: 0.10,
      commissionSenior: 0.12,
      commissionExecutive: 0.15,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return tourId;
  },
});

// UPDATE TOUR
export const updateTour = mutation({
  args: {
    tourId: v.id("tours"),
    updates: v.object({
      tourTitle: v.optional(v.string()),
      description: v.optional(v.string()),
      itinerary: v.optional(v.string()),
      heroImage: v.optional(v.string()),
      gallery: v.optional(v.string()),
      inclusions: v.optional(v.string()),
      exclusions: v.optional(v.string()),
      basePrice: v.optional(v.number()),
      maxGroupSize: v.optional(v.number()),
      minGroupSize: v.optional(v.number()),
      status: v.optional(v.string()),
    }),
  },
  handler: async (ctx, args) => {
    const updates: any = {};

    if (args.updates.tourTitle) {
      updates.name = args.updates.tourTitle;
      updates.slug = args.updates.tourTitle.toLowerCase().replace(/\s+/g, '-');
    }
    if (args.updates.description) {
      updates.description = args.updates.description;
      updates.longDescription = args.updates.description;
    }
    if (args.updates.itinerary) updates.itinerary = args.updates.itinerary;
    if (args.updates.heroImage) updates.imageUrl = args.updates.heroImage;
    if (args.updates.gallery) updates.gallery = args.updates.gallery;
    if (args.updates.inclusions) updates.inclusions = args.updates.inclusions;
    if (args.updates.exclusions) updates.exclusions = args.updates.exclusions;
    if (args.updates.basePrice) {
      updates.basePrice = args.updates.basePrice;
      updates.price = args.updates.basePrice;
    }
    if (args.updates.maxGroupSize) updates.maxParticipants = args.updates.maxGroupSize;
    if (args.updates.minGroupSize) updates.minParticipants = args.updates.minGroupSize;
    if (args.updates.status) updates.status = args.updates.status;

    updates.updatedAt = Date.now();

    await ctx.db.patch(args.tourId, updates);
    return args.tourId;
  },
});

// ADD ITINERARY DAY
export const addItineraryDay = mutation({
  args: {
    tourId: v.id("tours"),
    dayNumber: v.number(),
    title: v.string(),
    description: v.string(),
    activities: v.optional(v.string()),
    locations: v.optional(v.string()),
    mealPlan: v.optional(v.string()),
    accommodation: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const itineraryId = await ctx.db.insert("tourItineraries", {
      tourId: args.tourId,
      dayNumber: args.dayNumber,
      title: args.title,
      description: args.description,
      activities: args.activities,
      locations: args.locations,
      mealPlan: args.mealPlan,
      accommodation: args.accommodation,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    return itineraryId;
  },
});

// GET TOUR WITH FULL DETAILS
export const getTourWithDetails = query({
  args: { tourId: v.id("tours") },
  handler: async (ctx, args) => {
    const tour = await ctx.db.get(args.tourId);
    if (!tour) return null;

    const itinerary = await ctx.db
      .query("tourItineraries")
      .withIndex("by_tour", (q) => q.eq("tourId", args.tourId))
      .collect();

    const accommodations = await ctx.db
      .query("tourAccommodations")
      .withIndex("by_tour", (q) => q.eq("tourId", args.tourId))
      .collect();

    const pricing = await ctx.db
      .query("tourPricingDetails")
      .withIndex("by_tour", (q) => q.eq("tourId", args.tourId))
      .first();

    return {
      ...tour,
      itinerary,
      accommodations,
      pricing,
    };
  },
});

// GET ALL TOURS WITH FILTERS
export const getTours = query({
  args: {
    status: v.optional(v.string()),
    category: v.optional(v.string()),
    country: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    let query = ctx.db.query("tours");

    if (args.status) {
      query = query.withIndex("by_status", (q) => q.eq("status", args.status));
    }

    const tours = await query.collect();

    let filtered = tours;
    if (args.category) {
      filtered = filtered.filter((t) => t.category === args.category);
    }
    if (args.country) {
      filtered = filtered.filter((t) => t.destinationCountry === args.country);
    }

    return filtered.slice(0, args.limit || 20);
  },
});

// PUBLISH TOUR
export const publishTour = mutation({
  args: { tourId: v.id("tours") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.tourId, {
      status: "active",
      updatedAt: Date.now(),
    });
    return args.tourId;
  },
});
