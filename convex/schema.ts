import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // User Management
  users: defineTable({
    email: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    phone: v.optional(v.string()),
    password: v.optional(v.string()),
    role: v.union(
      v.literal("super_admin"),
      v.literal("mca"),
      v.literal("advisor"),
      v.literal("client")
    ),
    advisorRank: v.optional(
      v.union(
        v.literal("certified"),
        v.literal("senior"),
        v.literal("executive")
      )
    ),
    status: v.union(v.literal("active"), v.literal("inactive")),
    profileImage: v.optional(v.string()),
    bio: v.optional(v.string()),
    country: v.optional(v.string()),
    city: v.optional(v.string()),
    uplineId: v.optional(v.id("users")),
    mcaId: v.optional(v.id("users")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_email", ["email"])
    .index("by_role", ["role"])
    .index("by_status", ["status"]),

  // Tours & Destinations
  regions: defineTable({
    name: v.string(),
    slug: v.string(),
    description: v.optional(v.string()),
    heroImage: v.optional(v.string()),
    aboutText: v.optional(v.string()),
    tourismHighlights: v.optional(v.string()),
    popularActivities: v.optional(v.string()),
    bestTimeToVisit: v.optional(v.string()),
    visaRequirements: v.optional(v.string()),
    currency: v.optional(v.string()),
    languagesSpoken: v.optional(v.string()),
    metaTitle: v.optional(v.string()),
    metaDescription: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    featured: v.boolean(),
    status: v.union(v.literal("active"), v.literal("inactive")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_status", ["status"]),

  countries: defineTable({
    regionId: v.id("regions"),
    name: v.string(),
    slug: v.string(),
    countryCode: v.string(),
    description: v.optional(v.string()),
    heroImage: v.optional(v.string()),
    aboutText: v.optional(v.string()),
    tourismHighlights: v.optional(v.string()),
    popularDestinations: v.optional(v.string()),
    tourismDescription: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    coverImage: v.optional(v.string()),
    gallery: v.optional(v.string()),
    highlights: v.optional(v.string()),
    bestTimeToVisit: v.optional(v.string()),
    currency: v.optional(v.string()),
    languagesSpoken: v.optional(v.string()),
    capital: v.optional(v.string()),
    population: v.optional(v.string()),
    area: v.optional(v.string()),
    timezone: v.optional(v.string()),
    callingCode: v.optional(v.string()),
    metaTitle: v.optional(v.string()),
    metaDescription: v.optional(v.string()),
    featured: v.boolean(),
    status: v.union(v.literal("active"), v.literal("inactive")),
    visaRequirements: v.optional(v.string()),
    climateInfo: v.optional(v.string()),
    safetyInfo: v.optional(v.string()),
    healthRequirements: v.optional(v.string()),
    transportationInfo: v.optional(v.string()),
    cuisineInfo: v.optional(v.string()),
    culturalInfo: v.optional(v.string()),
    attractions: v.optional(v.string()),
    activities: v.optional(v.string()),
    accommodationInfo: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_region", ["regionId"])
    .index("by_slug", ["slug"])
    .index("by_status", ["status"])
    .index("by_country_code", ["countryCode"])
    .index("by_featured", ["featured"])
    .index("by_featured_status", ["featured", "status"]),

  tours: defineTable({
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
    basePrice: v.number(),
    currency: v.optional(v.string()),
    depositPercent: v.optional(v.number()),
    duration: v.string(),
    durationDays: v.number(),
    durationNights: v.optional(v.number()),
    startDay: v.optional(v.string()),
    endDay: v.optional(v.string()),
    maxParticipants: v.number(),
    minAge: v.number(),
    minParticipants: v.number(),
    imageUrl: v.optional(v.string()),
    coverimagae: v.optional(v.string()),
    gallery: v.optional(v.string()),
    videos: v.optional(v.string()),
    itinerary: v.optional(v.string()),
    includedServices: v.optional(v.string()),
    excludedServices: v.optional(v.string()),
    meetingPoint: v.optional(v.string()),
    departureTime: v.optional(v.string()),
    returnTime: v.optional(v.string()),
    inclusions: v.optional(v.string()),
    exclusions: v.optional(v.string()),
    transport: v.optional(v.string()),
    meals: v.optional(v.string()),
    permits: v.optional(v.string()),
    experiences: v.optional(v.string()),
    flights: v.optional(v.string()),
    insurance: v.optional(v.string()),
    personalExpenses: v.optional(v.string()),
    requirements: v.optional(v.string()),
    availableDates: v.optional(v.string()),
    status: v.union(v.literal("active"), v.literal("inactive"), v.literal("draft")),
    featured: v.boolean(),
    createdBy: v.id("users"),
    detailedDescription: v.optional(v.string()),
    highlights: v.optional(v.string()),
    difficultyLevel: v.union(
      v.literal("easy"),
      v.literal("moderate"),
      v.literal("challenging"),
      v.literal("extreme")
    ),
    bestTimeToVisit: v.optional(v.string()),
    whatToBring: v.optional(v.string()),
    cancellationPolicy: v.optional(v.string()),
    tourType: v.union(v.literal("group"), v.literal("private"), v.literal("custom")),
    languages: v.optional(v.string()),
    ageRestriction: v.optional(v.string()),
    physicalRequirements: v.optional(v.string()),
    accommodationType: v.optional(v.string()),
    accommodationPerDay: v.optional(v.string()),
    activitiesPerDay: v.optional(v.string()),
    mealPlan: v.optional(v.string()),
    transportationDetails: v.optional(v.string()),
    bookingDeadline: v.number(),
    refundPolicy: v.optional(v.string()),
    emergencyContact: v.optional(v.string()),
    tourGuideInfo: v.optional(v.string()),
    tourManager: v.optional(v.string()),
    riskLevel: v.optional(v.string()),
    specialOffers: v.optional(v.string()),
    seasonalPricing: v.optional(v.string()),
    groupDiscounts: v.optional(v.string()),
    addonServices: v.optional(v.string()),
    safetyMeasures: v.optional(v.string()),
    insuranceInfo: v.optional(v.string()),
    culturalNotes: v.optional(v.string()),
    weatherInfo: v.optional(v.string()),
    localCustoms: v.optional(v.string()),
    photographyPolicy: v.optional(v.string()),
    sustainabilityInfo: v.optional(v.string()),
    accessibilityInfo: v.optional(v.string()),
    tourTags: v.optional(v.string()),
    metaTitle: v.optional(v.string()),
    metaDescription: v.optional(v.string()),
    keywords: v.optional(v.string()),
    shareUrl: v.optional(v.string()),
    advisorCommissionRate: v.number(),
    mcaCommissionRate: v.number(),
    bookingCount: v.number(),
    averageRating: v.number(),
    reviewCount: v.number(),
    lastBookedDate: v.optional(v.number()),
    popularityScore: v.number(),
    videoUrl: v.optional(v.string()),
    virtualTourUrl: v.optional(v.string()),
    brochureUrl: v.optional(v.string()),
    termsConditions: v.optional(v.string()),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    seatsRemaining: v.optional(v.number()),
    paymentPlan: v.optional(v.string()),
    commissionStructure: v.optional(v.string()),
    discounts: v.optional(v.string()),
    tourCode: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),

    // Structured data captured from admin form as JSON strings
    tourFeaturesJson: v.optional(v.string()),
    tourHighlightsJson: v.optional(v.string()),
    itineraryDaysJson: v.optional(v.string()),
    pricingTiersJson: v.optional(v.string()),
    requirementsJson: v.optional(v.string()),
    benefitsJson: v.optional(v.string()),
    tourImagesJson: v.optional(v.string()),
    reviewsJson: v.optional(v.string()),
  })
    .index("by_country", ["countryId"])
    .index("by_region", ["regionId"])
    .index("by_category", ["category"])
    .index("by_status", ["status"])
    .index("by_slug", ["slug"]),

  tourAvailability: defineTable({
    tourId: v.id("tours"),
    availableDate: v.number(),
    availableSpots: v.number(),
    priceOverride: v.optional(v.number()),
    status: v.union(
      v.literal("available"),
      v.literal("limited"),
      v.literal("full"),
      v.literal("unavailable")
    ),
    notes: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_tour_date", ["tourId", "availableDate"]),

  // Bookings
  bookings: defineTable({
    bookingReference: v.string(),
    userId: v.optional(v.id("users")),
    tourId: v.id("tours"),
    advisorId: v.optional(v.id("users")),
    customerName: v.string(),
    customerEmail: v.string(),
    customerPhone: v.optional(v.string()),
    travelDate: v.number(),
    participants: v.number(),
    totalAmount: v.number(),
    commissionAmount: v.number(),
    status: v.union(
      v.literal("pending"),
      v.literal("confirmed"),
      v.literal("paid"),
      v.literal("cancelled"),
      v.literal("completed")
    ),
    paymentStatus: v.union(
      v.literal("pending"),
      v.literal("partial"),
      v.literal("paid"),
      v.literal("refunded")
    ),
    paymentMethod: v.optional(v.string()),
    notes: v.optional(v.string()),
    bookingDate: v.number(),
    confirmedDate: v.optional(v.number()),
    cancelledDate: v.optional(v.number()),
    totalPrice: v.number(),
    advisorReference: v.optional(v.string()),
    sharedLinkId: v.optional(v.string()),
    bookingSource: v.union(
      v.literal("direct"),
      v.literal("advisor"),
      v.literal("mca"),
      v.literal("partner")
    ),
    commissionPaid: v.boolean(),
    customerRating: v.optional(v.number()),
    customerReview: v.optional(v.string()),
    followUpSent: v.boolean(),
    referredBy: v.optional(v.id("users")),
    commissionLevel: v.number(),
    emergencyContact: v.optional(v.string()),
    accommodationType: v.optional(v.string()),
    transportType: v.optional(v.string()),
    specialRequests: v.optional(v.string()),
    paymentIntentId: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_tour", ["tourId"])
    .index("by_user", ["userId"])
    .index("by_advisor", ["advisorId"])
    .index("by_status", ["status"])
    .index("by_reference", ["bookingReference"])
    .index("by_payment_status", ["paymentStatus"])
    .index("by_tour_status", ["tourId", "status"]),

  bookingPayments: defineTable({
    bookingId: v.id("bookings"),
    amount: v.number(),
    paymentMethod: v.optional(v.string()),
    transactionId: v.optional(v.string()),
    stripePaymentIntentId: v.optional(v.string()),
    stripeChargeId: v.optional(v.string()),
    status: v.union(
      v.literal("pending"),
      v.literal("completed"),
      v.literal("failed"),
      v.literal("refunded")
    ),
    paymentDate: v.optional(v.number()),
    refundAmount: v.number(),
    refundDate: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_booking", ["bookingId"]),

  bookingModifications: defineTable({
    bookingId: v.id("bookings"),
    modificationType: v.union(
      v.literal("date_change"),
      v.literal("guest_change"),
      v.literal("package_change"),
      v.literal("cancellation")
    ),
    oldData: v.optional(v.string()),
    newData: v.optional(v.string()),
    reason: v.optional(v.string()),
    requestedBy: v.id("users"),
    status: v.union(v.literal("pending"), v.literal("approved"), v.literal("rejected")),
    processedBy: v.optional(v.id("users")),
    processedAt: v.optional(v.number()),
    feeAmount: v.number(),
    createdAt: v.number(),
  })
    .index("by_booking", ["bookingId"]),

  bookingStatusHistory: defineTable({
    bookingId: v.id("bookings"),
    oldStatus: v.optional(v.string()),
    newStatus: v.string(),
    changedBy: v.optional(v.id("users")),
    notes: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_booking", ["bookingId"]),

  // Blog Management
  blogCategories: defineTable({
    name: v.string(),
    slug: v.string(),
    description: v.optional(v.string()),
    color: v.optional(v.string()),
    status: v.union(v.literal("active"), v.literal("inactive")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"]),

  blogTags: defineTable({
    name: v.string(),
    slug: v.string(),
    createdAt: v.number(),
  })
    .index("by_slug", ["slug"]),

  blogPosts: defineTable({
    title: v.string(),
    slug: v.string(),
    excerpt: v.optional(v.string()),
    content: v.string(),
    featuredImage: v.optional(v.string()),
    gallery: v.optional(v.string()),
    authorName: v.optional(v.string()),
    authorEmail: v.optional(v.string()),
    authorAvatar: v.optional(v.string()),
    userId: v.optional(v.id("users")),
    categoryId: v.optional(v.id("blogCategories")),
    tourId: v.optional(v.id("tours")),
    countryId: v.optional(v.id("countries")),
    status: v.union(
      v.literal("draft"),
      v.literal("pending"),
      v.literal("published"),
      v.literal("rejected")
    ),
    featured: v.boolean(),
    views: v.number(),
    likes: v.number(),
    rating: v.number(),
    tripDate: v.optional(v.number()),
    publishedAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_category", ["categoryId"])
    .index("by_user", ["userId"])
    .index("by_tour", ["tourId"])
    .index("by_status", ["status"])
    .index("by_slug", ["slug"])
    .index("by_featured", ["featured"])
    .index("by_featured_status", ["featured", "status"])
    .index("by_category_status", ["categoryId", "status"]),

  blogPostTags: defineTable({
    postId: v.id("blogPosts"),
    tagId: v.id("blogTags"),
  })
    .index("by_post", ["postId"])
    .index("by_tag", ["tagId"]),

  blogComments: defineTable({
    postId: v.id("blogPosts"),
    parentId: v.optional(v.id("blogComments")),
    authorName: v.string(),
    authorEmail: v.string(),
    content: v.string(),
    status: v.union(v.literal("pending"), v.literal("approved"), v.literal("rejected")),
    createdAt: v.number(),
  })
    .index("by_post", ["postId"]),

  blogLikes: defineTable({
    postId: v.id("blogPosts"),
    userIp: v.string(),
    userEmail: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_post", ["postId"]),

  // Store Management
  storeCategories: defineTable({
    name: v.string(),
    slug: v.string(),
    description: v.optional(v.string()),
    icon: v.optional(v.string()),
    color: v.optional(v.string()),
    status: v.union(v.literal("active"), v.literal("inactive")),
    displayOrder: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"]),

  storeProducts: defineTable({
    categoryId: v.id("storeCategories"),
    name: v.string(),
    slug: v.string(),
    description: v.optional(v.string()),
    shortDescription: v.optional(v.string()),
    price: v.number(),
    originalPrice: v.optional(v.number()),
    discountPercentage: v.number(),
    imageUrl: v.optional(v.string()),
    galleryImages: v.optional(v.string()),
    stockQuantity: v.number(),
    stockStatus: v.union(v.literal("in_stock"), v.literal("out_of_stock"), v.literal("low_stock")),
    sku: v.optional(v.string()),
    rating: v.number(),
    reviewCount: v.number(),
    isFeatured: v.boolean(),
    isOnSale: v.boolean(),
    tags: v.optional(v.string()),
    specifications: v.optional(v.string()),
    status: v.union(v.literal("active"), v.literal("inactive"), v.literal("draft")),
    views: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_category", ["categoryId"])
    .index("by_slug", ["slug"])
    .index("by_status", ["status"])
    .index("by_featured", ["isFeatured"])
    .index("by_on_sale", ["isOnSale"])
    .index("by_featured_status", ["isFeatured", "status"]),

  storeOrders: defineTable({
    orderNumber: v.string(),
    customerName: v.string(),
    customerEmail: v.string(),
    customerPhone: v.optional(v.string()),
    shippingAddress: v.string(),
    billingAddress: v.optional(v.string()),
    subtotal: v.number(),
    tax: v.number(),
    shippingCost: v.number(),
    total: v.number(),
    paymentMethod: v.optional(v.string()),
    paymentStatus: v.union(v.literal("pending"), v.literal("paid"), v.literal("failed"), v.literal("refunded")),
    orderStatus: v.union(
      v.literal("pending"),
      v.literal("processing"),
      v.literal("shipped"),
      v.literal("delivered"),
      v.literal("cancelled")
    ),
    notes: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_order_number", ["orderNumber"]),

  storeOrderItems: defineTable({
    orderId: v.id("storeOrders"),
    productId: v.id("storeProducts"),
    productName: v.string(),
    productSku: v.optional(v.string()),
    quantity: v.number(),
    price: v.number(),
    subtotal: v.number(),
    createdAt: v.number(),
  })
    .index("by_order", ["orderId"]),

  storeWishlist: defineTable({
    customerEmail: v.string(),
    productId: v.id("storeProducts"),
    createdAt: v.number(),
  })
    .index("by_email", ["customerEmail"]),

  shoppingCart: defineTable({
    userId: v.id("users"),
    productId: v.id("storeProducts"),
    quantity: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"]),

  // Reviews & Ratings
  tourReviews: defineTable({
    tourId: v.id("tours"),
    bookingId: v.optional(v.id("bookings")),
    customerName: v.string(),
    customerEmail: v.optional(v.string()),
    rating: v.number(),
    reviewTitle: v.optional(v.string()),
    reviewText: v.optional(v.string()),
    travelDate: v.optional(v.number()),
    verifiedBooking: v.boolean(),
    status: v.union(v.literal("pending"), v.literal("approved"), v.literal("rejected")),
    helpfulVotes: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_tour", ["tourId"]),

  storeReviews: defineTable({
    productId: v.id("storeProducts"),
    customerName: v.string(),
    customerEmail: v.string(),
    rating: v.number(),
    title: v.optional(v.string()),
    comment: v.optional(v.string()),
    status: v.union(v.literal("pending"), v.literal("approved"), v.literal("rejected")),
    helpfulCount: v.number(),
    createdAt: v.number(),
  })
    .index("by_product", ["productId"]),

  // Commission Management
  commissions: defineTable({
    bookingId: v.id("bookings"),
    userId: v.id("users"),
    commissionType: v.union(
      v.literal("direct"),
      v.literal("level2"),
      v.literal("level3"),
      v.literal("mca_override"),
      v.literal("performance_bonus")
    ),
    commissionRate: v.number(),
    commissionAmount: v.number(),
    status: v.union(v.literal("pending"), v.literal("approved"), v.literal("paid")),
    paidDate: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_booking", ["bookingId"]),

  commissionSettings: defineTable({
    rank: v.string(),
    directRate: v.number(),
    level2Rate: v.number(),
    level3Rate: v.number(),
    mcaOverrideRate: v.number(),
    updatedAt: v.number(),
  })
    .index("by_rank", ["rank"]),

  // Shared Links & Portals
  sharedLinks: defineTable({
    tourId: v.id("tours"),
    userId: v.id("users"),
    linkCode: v.string(),
    fullUrl: v.string(),
    clicks: v.number(),
    conversions: v.number(),
    isActive: v.boolean(),
    expiresAt: v.optional(v.number()),
    createdAt: v.number(),
    lastClickedAt: v.optional(v.number()),
  })
    .index("by_link_code", ["linkCode"])
    .index("by_user", ["userId"]),

  // Notifications
  notifications: defineTable({
    userId: v.id("users"),
    title: v.string(),
    message: v.string(),
    type: v.union(
      v.literal("booking"),
      v.literal("commission"),
      v.literal("system"),
      v.literal("promotion")
    ),
    isRead: v.boolean(),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"]),

  // System Settings
  systemSettings: defineTable({
    settingKey: v.string(),
    settingValue: v.optional(v.string()),
    settingType: v.union(v.literal("string"), v.literal("number"), v.literal("boolean"), v.literal("json")),
    updatedAt: v.number(),
  })
    .index("by_key", ["settingKey"]),

  // Subscription / Lead capture
  subscriptionLeads: defineTable({
    name: v.string(),
    email: v.string(),
    whatsapp: v.optional(v.string()),
    country: v.string(),
    host: v.optional(v.string()),
    tourId: v.optional(v.id("tours")),
    createdAt: v.number(),
  })
    .index("by_email", ["email"])
    .index("by_createdAt", ["createdAt"])
    .index("by_tourId", ["tourId"]),

  storeSettings: defineTable({
    settingKey: v.string(),
    settingValue: v.optional(v.string()),
    settingType: v.optional(v.string()),
    updatedAt: v.number(),
  })
    .index("by_key", ["settingKey"]),

  discountCoupons: defineTable({
    code: v.string(),
    description: v.optional(v.string()),
    discountType: v.union(v.literal("percentage"), v.literal("fixed")),
    discountValue: v.number(),
    minPurchase: v.number(),
    maxDiscount: v.optional(v.number()),
    usageLimit: v.optional(v.number()),
    usedCount: v.number(),
    validFrom: v.number(),
    validUntil: v.optional(v.number()),
    isActive: v.boolean(),
    createdAt: v.number(),
  })
    .index("by_code", ["code"]),

  // MLM & Team Management
  mlmHierarchy: defineTable({
    userId: v.id("users"),
    parentId: v.optional(v.id("users")),
    level: v.number(),
    path: v.optional(v.string()),
    leftNode: v.optional(v.number()),
    rightNode: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_parent", ["parentId"]),

  advisorTeam: defineTable({
    advisorId: v.id("users"),
    teamMemberId: v.id("users"),
    level: v.number(),
    joinedAt: v.number(),
    status: v.union(v.literal("active"), v.literal("inactive")),
  })
    .index("by_advisor", ["advisorId"]),

  mcaAssignments: defineTable({
    mcaId: v.id("users"),
    countryId: v.id("countries"),
    assignedAt: v.number(),
    status: v.union(v.literal("active"), v.literal("inactive")),
  })
    .index("by_mca", ["mcaId"]),

  // Membership
  membershipTiers: defineTable({
    name: v.string(),
    slug: v.string(),
    price: v.number(),
    durationMonths: v.number(),
    benefits: v.optional(v.string()),
    discountPercentage: v.number(),
    priorityBooking: v.boolean(),
    freeCancellations: v.number(),
    status: v.union(v.literal("active"), v.literal("inactive")),
    createdAt: v.number(),
  })
    .index("by_slug", ["slug"]),

  // Tour Itineraries
  tourItineraries: defineTable({
    tourId: v.id("tours"),
    dayNumber: v.number(),
    title: v.string(),
    description: v.string(),
    activities: v.optional(v.string()), // JSON array
    locations: v.optional(v.string()), // JSON array
    mealPlan: v.optional(v.string()), // breakfast/lunch/dinner included
    accommodation: v.optional(v.string()),
    notes: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_tour", ["tourId"]),

  // Tour Accommodations
  tourAccommodations: defineTable({
    tourId: v.id("tours"),
    dayNumber: v.number(),
    hotelName: v.string(),
    city: v.string(),
    roomType: v.optional(v.string()), // single/double/family
    mealPlan: v.optional(v.string()), // B, B&B, HB, FB, AI
    checkInDate: v.number(),
    checkOutDate: v.number(),
    notes: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_tour", ["tourId"]),

  // Booking Meta/Details
  bookingDetails: defineTable({
    bookingId: v.id("bookings"),
    passportNumber: v.optional(v.string()),
    passportExpiry: v.optional(v.number()),
    dietaryRequirements: v.optional(v.string()),
    mobilityAssistance: v.optional(v.boolean()),
    emergencyContactName: v.optional(v.string()),
    emergencyContactPhone: v.optional(v.string()),
    emergencyContactRelation: v.optional(v.string()),
    medicalConditions: v.optional(v.string()),
    preferredRoom: v.optional(v.string()),
    travelInsurance: v.optional(v.boolean()),
    insuranceProvider: v.optional(v.string()),
    specialRequests: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_booking", ["bookingId"]),

  // Booking Participants
  bookingParticipants: defineTable({
    bookingId: v.id("bookings"),
    fullName: v.string(),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    dateOfBirth: v.optional(v.number()),
    nationality: v.optional(v.string()),
    passportNumber: v.optional(v.string()),
    roomPreference: v.optional(v.string()),
    dietaryRequirements: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_booking", ["bookingId"]),

  // Tour Pricing Details
  tourPricingDetails: defineTable({
    tourId: v.id("tours"),
    currency: v.string(),
    basePrice: v.number(),
    childPrice: v.optional(v.number()),
    singleSupplement: v.optional(v.number()),
    depositPercentage: v.number(),
    depositAmount: v.number(),
    installmentPlan: v.optional(v.string()), // JSON
    discountStructure: v.optional(v.string()), // JSON for group discounts
    commissionAdvisor: v.number(),
    commissionSenior: v.number(),
    commissionExecutive: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_tour", ["tourId"]),

  // USER DASHBOARD - Travel Documents
  userDocuments: defineTable({
    userId: v.id("users"),
    bookingId: v.optional(v.id("bookings")),
    documentType: v.union(
      v.literal("passport"),
      v.literal("visa"),
      v.literal("insurance"),
      v.literal("vaccination"),
      v.literal("flight_ticket"),
      v.literal("hotel_voucher"),
      v.literal("itinerary"),
      v.literal("other")
    ),
    documentName: v.string(),
    documentUrl: v.optional(v.string()), // Cloudflare R2 URL (optional for legacy docs)
    fileSize: v.optional(v.number()),
    mimeType: v.optional(v.string()),
    expiryDate: v.optional(v.number()),
    issuedDate: v.optional(v.number()),
    notes: v.optional(v.string()),
    uploadedBy: v.optional(v.union(v.literal("user"), v.literal("admin"))),
    status: v.union(v.literal("pending"), v.literal("verified"), v.literal("expired")),
    // Legacy field names from old schema
    fileType: v.optional(v.string()),
    fileUrl: v.optional(v.string()),
    title: v.optional(v.string()),
    type: v.optional(v.string()),
    // Admin verification metadata
    verifiedAt: v.optional(v.number()),
    verifiedBy: v.optional(v.id("users")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_booking", ["bookingId"])
    .index("by_type", ["documentType"])
    .index("by_user_type", ["userId", "documentType"]),

  // USER DASHBOARD - Travel Companions
  travelCompanions: defineTable({
    bookingId: v.id("bookings"),
    userId: v.id("users"), // Owner of the booking
    companionName: v.string(),
    companionEmail: v.string(),
    companionPhone: v.optional(v.string()),
    relationship: v.optional(v.string()), // friend, family, spouse, colleague
    dateOfBirth: v.optional(v.number()),
    nationality: v.optional(v.string()),
    passportNumber: v.optional(v.string()),
    dietaryRequirements: v.optional(v.string()),
    roomingPreference: v.optional(v.string()),
    invitationStatus: v.union(
      v.literal("pending"),
      v.literal("accepted"),
      v.literal("declined")
    ),
    invitedAt: v.number(),
    respondedAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_booking", ["bookingId"])
    .index("by_user", ["userId"])
    .index("by_email", ["companionEmail"]),

  // USER DASHBOARD - Wishlists
  tourWishlists: defineTable({
    userId: v.id("users"),
    tourId: v.id("tours"),
    notes: v.optional(v.string()),
    priceAlertEnabled: v.boolean(),
    lastPriceChecked: v.optional(v.number()),
    targetPrice: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_tour", ["tourId"])
    .index("by_user_tour", ["userId", "tourId"]),

  // USER DASHBOARD - User Rewards & Loyalty
  userRewards: defineTable({
    userId: v.id("users"),
    pointsBalance: v.number(),
    lifetimePoints: v.number(),
    currentTier: v.union(
      v.literal("bronze"),
      v.literal("silver"),
      v.literal("gold"),
      v.literal("platinum")
    ),
    tierExpiresAt: v.optional(v.number()),
    referralCount: v.number(),
    bookingCount: v.number(),
    reviewCount: v.number(),
    lastActivityAt: v.number(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_tier", ["currentTier"]),

  // USER DASHBOARD - Points Transactions
  rewardTransactions: defineTable({
    userId: v.id("users"),
    transactionType: v.union(
      v.literal("earned_booking"),
      v.literal("earned_review"),
      v.literal("earned_referral"),
      v.literal("redeemed_discount"),
      v.literal("redeemed_upgrade"),
      v.literal("bonus"),
      v.literal("expired")
    ),
    points: v.number(), // positive for earned, negative for redeemed
    bookingId: v.optional(v.id("bookings")),
    description: v.string(),
    expiresAt: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_date", ["userId", "createdAt"]),

  // USER DASHBOARD - Referrals
  userReferrals: defineTable({
    referrerId: v.id("users"),
    referredEmail: v.string(),
    referredUserId: v.optional(v.id("users")),
    referralCode: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("registered"),
      v.literal("completed")
    ),
    bonusPoints: v.number(),
    bonusPaid: v.boolean(),
    firstBookingId: v.optional(v.id("bookings")),
    createdAt: v.number(),
    completedAt: v.optional(v.number()),
  })
    .index("by_referrer", ["referrerId"])
    .index("by_code", ["referralCode"])
    .index("by_email", ["referredEmail"]),

  // USER DASHBOARD - Travel Stats & Achievements
  userTravelStats: defineTable({
    userId: v.id("users"),
    totalToursCompleted: v.number(),
    totalCountriesVisited: v.number(),
    totalDaysTraveled: v.number(),
    totalDistanceKm: v.number(),
    continentsVisited: v.string(), // JSON array
    countriesVisited: v.string(), // JSON array
    favoriteTourCategory: v.optional(v.string()),
    totalSpent: v.number(),
    carbonOffset: v.number(),
    lastTripDate: v.optional(v.number()),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"]),

  // USER DASHBOARD - Achievements/Badges
  userAchievements: defineTable({
    userId: v.id("users"),
    achievementType: v.string(), // "5_countries", "first_adventure", "africa_specialist", etc.
    achievementName: v.string(),
    achievementDescription: v.string(),
    iconUrl: v.optional(v.string()),
    unlockedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_type", ["achievementType"]),

  // USER DASHBOARD - Messages/Support Tickets
  userMessages: defineTable({
    userId: v.id("users"),
    bookingId: v.optional(v.id("bookings")),
    subject: v.string(),
    message: v.string(),
    messageType: v.union(
      v.literal("general"),
      v.literal("booking_inquiry"),
      v.literal("complaint"),
      v.literal("feedback")
    ),
    status: v.union(
      v.literal("open"),
      v.literal("in_progress"),
      v.literal("resolved"),
      v.literal("closed")
    ),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    assignedTo: v.optional(v.id("users")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_status", ["status"]),

  // USER DASHBOARD - Message Replies
  messageReplies: defineTable({
    messageId: v.id("userMessages"),
    senderId: v.id("users"),
    senderType: v.union(v.literal("user"), v.literal("admin")),
    replyText: v.string(),
    attachmentUrl: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_message", ["messageId"]),

  // USER DASHBOARD - ODIECLOUD Business Opportunities
  businessOpportunities: defineTable({
    title: v.string(),
    opportunityType: v.union(
      v.literal("investment"),
      v.literal("trade"),
      v.literal("manufacturing"),
      v.literal("partnership")
    ),
    description: v.string(),
    country: v.string(),
    industry: v.optional(v.string()),
    minInvestment: v.optional(v.number()),
    expectedROI: v.optional(v.string()),
    documentUrl: v.optional(v.string()), // PDF briefing
    imageUrl: v.optional(v.string()),
    contactEmail: v.optional(v.string()),
    status: v.union(v.literal("active"), v.literal("closed")),
    requiredTier: v.union(
      v.literal("bronze"),
      v.literal("silver"),
      v.literal("gold"),
      v.literal("platinum")
    ),
    viewCount: v.number(),
    createdAt: v.number(),
    expiresAt: v.optional(v.number()),
  })
    .index("by_type", ["opportunityType"])
    .index("by_status", ["status"]),

  // USER DASHBOARD - Opportunity Interest
  opportunityInterests: defineTable({
    userId: v.id("users"),
    opportunityId: v.id("businessOpportunities"),
    message: v.optional(v.string()),
    contactRequested: v.boolean(),
    status: v.union(v.literal("pending"), v.literal("contacted"), v.literal("closed")),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_opportunity", ["opportunityId"]),

  // Contact / Enquiry Messages
  contactMessages: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    subject: v.optional(v.string()),
    message: v.string(),
    isRead: v.optional(v.boolean()),
    readAt: v.optional(v.number()),
    readBy: v.optional(v.string()),
    status: v.optional(v.string()), // "new" | "read" | "archived"
    createdAt: v.number(),
  })
    .index("by_email", ["email"])
    .index("by_createdAt", ["createdAt"]),
});

