import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getAll = query({
  args: { status: v.optional(v.string()), limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    // Use index for better performance when filtering by status
    if (args.status) {
      const tours = await ctx.db
        .query("tours")
        .filter((q) => q.eq(q.field("status"), args.status))
        .take(args.limit ?? 100);
      return tours;
    }
    
    // For all tours without status filter, still limit but get more results
    const tours = await ctx.db
      .query("tours")
      .order("desc")
      .take(args.limit ?? 100);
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
    const tour = await ctx.db
      .query("tours")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
    return tour ?? null;
  },
});

export const getByCountry = query({
  args: { countryId: v.id("countries") },
  handler: async (ctx, args) => {
    const tours = await ctx.db
      .query("tours")
      .withIndex("by_country", (q) => q.eq("countryId", args.countryId))
      .take(200);

    return tours.filter((t) => t.status === "active");
  },
});

export const getByRegion = query({
  args: { regionId: v.id("regions") },
  handler: async (ctx, args) => {
    const tours = await ctx.db
      .query("tours")
      .withIndex("by_region", (q) => q.eq("regionId", args.regionId))
      .take(200);

    return tours.filter((t) => t.status === "active");
  },
});

export const getByDestinationCountry = query({
  args: { countryName: v.string() },
  handler: async (ctx, args) => {
    const name = args.countryName.toLowerCase()
    const all = await ctx.db.query("tours").take(500)
    return all.filter(
      (t) => t.status === "active" &&
        t.destinationCountry?.toLowerCase().includes(name)
    )
  },
})

export const getByDestinationCountries = query({
  args: { countryNames: v.array(v.string()) },
  handler: async (ctx, args) => {
    const lowerNames = args.countryNames.map((n) => n.toLowerCase())
    const all = await ctx.db.query("tours").take(500)
    return all.filter(
      (t) =>
        t.status === "active" &&
        lowerNames.some((n) => t.destinationCountry?.toLowerCase().includes(n))
    )
  },
})

export const backfillCountryRegionLinks = mutation({
  args: {},
  handler: async (ctx) => {
    const [tours, countries, regions] = await Promise.all([
      ctx.db.query("tours").take(1000),
      ctx.db.query("countries").collect(),
      ctx.db.query("regions").collect(),
    ])

    let updated = 0
    for (const tour of tours) {
      if (tour.countryId && tour.regionId) continue
      const dc = tour.destinationCountry?.toLowerCase() ?? ""
      const match = countries.find((c) => dc.includes(c.name.toLowerCase()))
      if (!match) continue
      const region = match.regionId
        ? regions.find((r) => r._id === match.regionId)
        : null
      await ctx.db.patch(tour._id, {
        countryId: tour.countryId ?? match._id,
        regionId: tour.regionId ?? (region?._id ?? undefined),
        updatedAt: Date.now(),
      })
      updated++
    }
    return { updated, total: tours.length }
  },
})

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
    shortDescription: v.optional(v.string()),
    longDescription: v.optional(v.string()),
    heroEyebrow: v.optional(v.string()),
    heroTitle: v.optional(v.string()),
    heroDescription: v.optional(v.string()),
    itinerarySubtitle: v.optional(v.string()),
    destination: v.string(),
    destinationCountry: v.string(),
    travelStyle: v.optional(v.string()),
    bestFor: v.optional(v.string()),
    inclusionsSummary: v.optional(v.string()),
    supportLevel: v.optional(v.string()),
    bookingType: v.optional(v.string()),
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
    durationNights: v.optional(v.number()),
    startDay: v.optional(v.string()),
    endDay: v.optional(v.string()),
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
    // Additional fields from tour form
    tourCode: v.optional(v.string()),
    currency: v.optional(v.string()),
    depositPercent: v.optional(v.number()),
    paymentPlan: v.optional(v.string()),
    commissionStructure: v.optional(v.string()),
    discounts: v.optional(v.string()),
    transport: v.optional(v.string()),
    meals: v.optional(v.string()),
    permits: v.optional(v.string()),
    experiences: v.optional(v.string()),
    flights: v.optional(v.string()),
    insurance: v.optional(v.string()),
    personalExpenses: v.optional(v.string()),
    gallery: v.optional(v.string()),
    videos: v.optional(v.string()),
    endDate: v.optional(v.string()),
    seatsRemaining: v.optional(v.number()),
    tourManager: v.optional(v.string()),
    emergencyContact: v.optional(v.string()),
    riskLevel: v.optional(v.string()),
    accommodationPerDay: v.optional(v.string()),
    activitiesPerDay: v.optional(v.string()),
    metaTitle: v.optional(v.string()),
    metaDescription: v.optional(v.string()),
    keywords: v.optional(v.string()),
    // groupSizeMin/Max are accepted but mapped to minParticipants/maxParticipants
    groupSizeMin: v.optional(v.number()),
    groupSizeMax: v.optional(v.number()),
    featured: v.optional(v.boolean()),

    // Structured payloads (JSON strings)
    tourFeaturesJson: v.optional(v.string()),
    tourHighlightsJson: v.optional(v.string()),
    itineraryDaysJson: v.optional(v.string()),
    pricingTiersJson: v.optional(v.string()),
    requirementsJson: v.optional(v.string()),
    benefitsJson: v.optional(v.string()),
    tourImagesJson: v.optional(v.string()),
    reviewsJson: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Only pick fields that exist in the schema — extra fields cause validation errors
    const insertData: Record<string, any> = {
      name: args.name,
      slug: args.slug,
      description: args.description,
      shortDescription: args.shortDescription,
      longDescription: args.longDescription,
      heroEyebrow: args.heroEyebrow,
      heroTitle: args.heroTitle,
      heroDescription: args.heroDescription,
      itinerarySubtitle: args.itinerarySubtitle,
      destination: args.destination,
      destinationCountry: args.destinationCountry,
      travelStyle: args.travelStyle,
      bestFor: args.bestFor,
      inclusionsSummary: args.inclusionsSummary,
      supportLevel: args.supportLevel,
      bookingType: args.bookingType,
      countryId: args.countryId,
      regionId: args.regionId,
      category: args.category,
      price: args.price,
      basePrice: args.basePrice ?? args.price,
      currency: args.currency,
      depositPercent: args.depositPercent,
      duration: args.duration,
      durationDays: args.durationDays,
      durationNights: args.durationNights,
      startDay: args.startDay,
      endDay: args.endDay,
      maxParticipants: args.maxParticipants ?? args.groupSizeMax ?? 0,
      minParticipants: args.minParticipants ?? args.groupSizeMin ?? 1,
      imageUrl: args.imageUrl,
      startDate: args.startDate,
      endDate: args.endDate,
      seatsRemaining: args.seatsRemaining,
      tourType: args.tourType ?? "group",
      status: args.status,
      featured: args.featured ?? false,
      createdBy: args.createdBy,
      inclusions: args.inclusions,
      exclusions: args.exclusions,
      transport: args.transport,
      meals: args.meals,
      permits: args.permits,
      experiences: args.experiences,
      flights: args.flights,
      insurance: args.insurance,
      personalExpenses: args.personalExpenses,
      itinerary: args.itinerary,
      availableDates: args.availableDates,
      difficultyLevel: args.difficultyLevel ?? "moderate",
      accommodationPerDay: args.accommodationPerDay,
      activitiesPerDay: args.activitiesPerDay,
      tourCode: args.tourCode,
      paymentPlan: args.paymentPlan,
      commissionStructure: args.commissionStructure,
      discounts: args.discounts,
      gallery: args.gallery,
      videos: args.videos,
      tourManager: args.tourManager,
      emergencyContact: args.emergencyContact,
      riskLevel: args.riskLevel,
      metaTitle: args.metaTitle,
      metaDescription: args.metaDescription,
      keywords: args.keywords,

      tourFeaturesJson: args.tourFeaturesJson,
      tourHighlightsJson: args.tourHighlightsJson,
      itineraryDaysJson: args.itineraryDaysJson,
      pricingTiersJson: args.pricingTiersJson,
      requirementsJson: args.requirementsJson,
      benefitsJson: args.benefitsJson,
      tourImagesJson: args.tourImagesJson,
      reviewsJson: args.reviewsJson,
      // Required schema fields with defaults
      bookingCount: 0,
      averageRating: 0,
      reviewCount: 0,
      popularityScore: 0,
      advisorCommissionRate: 10,
      mcaCommissionRate: 5,
      bookingDeadline: 7,
      minAge: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    // Strip undefined values so Convex doesn't reject optional fields
    Object.keys(insertData).forEach(k => insertData[k] === undefined && delete insertData[k]);
    return await ctx.db.insert("tours", insertData as any);
  },
});

export const update = mutation({
  args: {
    id: v.id("tours"),
    name: v.optional(v.string()),
    slug: v.optional(v.string()),
    description: v.optional(v.string()),
    shortDescription: v.optional(v.string()),
    longDescription: v.optional(v.string()),
    heroEyebrow: v.optional(v.string()),
    heroTitle: v.optional(v.string()),
    heroDescription: v.optional(v.string()),
    itinerarySubtitle: v.optional(v.string()),
    destination: v.optional(v.string()),
    destinationCountry: v.optional(v.string()),
    travelStyle: v.optional(v.string()),
    bestFor: v.optional(v.string()),
    inclusionsSummary: v.optional(v.string()),
    supportLevel: v.optional(v.string()),
    bookingType: v.optional(v.string()),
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
    durationNights: v.optional(v.number()),
    startDay: v.optional(v.string()),
    endDay: v.optional(v.string()),
    maxParticipants: v.optional(v.number()),
    minParticipants: v.optional(v.number()),
    imageUrl: v.optional(v.string()),
    startDate: v.optional(v.string()),
    tourType: v.optional(v.union(v.literal("group"), v.literal("private"), v.literal("custom"))),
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
    // Additional fields from tour form
    tourCode: v.optional(v.string()),
    currency: v.optional(v.string()),
    depositPercent: v.optional(v.number()),
    paymentPlan: v.optional(v.string()),
    commissionStructure: v.optional(v.string()),
    discounts: v.optional(v.string()),
    transport: v.optional(v.string()),
    meals: v.optional(v.string()),
    permits: v.optional(v.string()),
    experiences: v.optional(v.string()),
    flights: v.optional(v.string()),
    insurance: v.optional(v.string()),
    personalExpenses: v.optional(v.string()),
    gallery: v.optional(v.string()),
    videos: v.optional(v.string()),
    endDate: v.optional(v.string()),
    seatsRemaining: v.optional(v.number()),
    tourManager: v.optional(v.string()),
    emergencyContact: v.optional(v.string()),
    riskLevel: v.optional(v.string()),
    accommodationPerDay: v.optional(v.string()),
    activitiesPerDay: v.optional(v.string()),
    metaTitle: v.optional(v.string()),
    metaDescription: v.optional(v.string()),
    keywords: v.optional(v.string()),
    // Accepted from form but mapped to minParticipants/maxParticipants
    groupSizeMin: v.optional(v.number()),
    groupSizeMax: v.optional(v.number()),

    // Structured payloads (JSON strings)
    tourFeaturesJson: v.optional(v.string()),
    tourHighlightsJson: v.optional(v.string()),
    itineraryDaysJson: v.optional(v.string()),
    pricingTiersJson: v.optional(v.string()),
    requirementsJson: v.optional(v.string()),
    benefitsJson: v.optional(v.string()),
    tourImagesJson: v.optional(v.string()),
    reviewsJson: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, groupSizeMin, groupSizeMax, ...rest } = args;
    const ALLOWED_FIELDS = new Set([
      'name', 'slug', 'description', 'shortDescription', 'longDescription',
      'heroEyebrow', 'heroTitle', 'heroDescription', 'itinerarySubtitle',
      'destination', 'destinationCountry', 'travelStyle', 'bestFor',
      'inclusionsSummary', 'supportLevel', 'bookingType',
      'countryId', 'regionId', 'category', 'price', 'basePrice', 'duration',
      'durationDays', 'durationNights', 'startDay', 'endDay',
      'maxParticipants', 'minParticipants', 'imageUrl',
      'startDate', 'tourType', 'status', 'featured', 'inclusions',
      'exclusions', 'itinerary', 'availableDates', 'difficultyLevel',
      'tourCode', 'currency', 'depositPercent', 'paymentPlan',
      'commissionStructure', 'discounts', 'transport', 'meals', 'permits',
      'experiences', 'flights', 'insurance', 'personalExpenses', 'gallery',
      'videos', 'endDate', 'seatsRemaining', 'tourManager', 'emergencyContact',
      'riskLevel', 'accommodationPerDay', 'activitiesPerDay', 'metaTitle',
      'metaDescription', 'keywords',
      'tourFeaturesJson', 'tourHighlightsJson', 'itineraryDaysJson',
      'pricingTiersJson', 'requirementsJson', 'benefitsJson', 'tourImagesJson',
      'reviewsJson'
    ]);
    const updates: Record<string, any> = { updatedAt: Date.now() };
    for (const [k, v] of Object.entries(rest)) {
      if (v !== undefined && ALLOWED_FIELDS.has(k)) updates[k] = v;
    }
    // Map groupSize fields to schema fields
    if (groupSizeMax !== undefined) updates.maxParticipants = groupSizeMax;
    if (groupSizeMin !== undefined) updates.minParticipants = groupSizeMin;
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
