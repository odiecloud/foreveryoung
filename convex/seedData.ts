import { mutation } from "./_generated/server";
import { v } from "convex/values";

/**
 * Seed mutations - populate Convex database with initial data from database_fyt.sql
 */

// Regions seed data
const regionsData = [
  {
    name: "Africa",
    slug: "africa",
    description:
      "Africa offers unparalleled adventure from the savannas of Kenya to the beaches of Zanzibar where every journey is crafted for luxury and authenticity.",
    imageUrl:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    status: "active",
  },
  {
    name: "North America",
    slug: "north-america",
    description:
      "North America delivers epic adventures — from the Grand Canyon to Niagara Falls — where natural wonders and vibrant cities create memorable journeys.",
    imageUrl:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    status: "active",
  },
  {
    name: "South America",
    slug: "south-america",
    description:
      "South America captivates with breathtaking landscapes — from Machu Picchu to the Amazon rainforest — where adventure and culture blend perfectly.",
    imageUrl:
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    status: "active",
  },
  {
    name: "Europe",
    slug: "europe",
    description:
      "Europe enchants with timeless elegance — from the romantic streets of Paris to the ancient ruins of Rome — where history and culture create unforgettable experiences.",
    imageUrl:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    status: "active",
  },
  {
    name: "Asia",
    slug: "asia",
    description:
      "Asia mesmerizes with diverse wonders — from the temples of Thailand to the Great Wall of China — where ancient traditions meet modern luxury.",
    imageUrl:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    status: "active",
  },
  {
    name: "Australia & Oceania",
    slug: "oceania",
    description:
      "Oceania amazes with pristine beauty — from the Great Barrier Reef to New Zealand fjords — where nature and adventure create paradise experiences.",
    imageUrl:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    status: "active",
  },
  {
    name: "Caribbean",
    slug: "caribbean",
    description:
      "Caribbean paradise awaits — from pristine beaches to vibrant cultures — where crystal-clear waters and tropical luxury create unforgettable island escapes.",
    imageUrl:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    status: "active",
  },
];

// Countries seed data (will be linked to Africa region)
const countriesData = [
  {
    name: "Egypt",
    slug: "visit-eg",
    countryCode: "EGY",
    description: "Land of the Pharaohs with ancient pyramids and the Nile River.",
    imageUrl:
      "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "October to April",
    featured: true,
    status: "active",
  },
  {
    name: "Morocco",
    slug: "visit-ma",
    countryCode: "MAR",
    description: "Imperial cities, Sahara Desert, and Atlas Mountains.",
    imageUrl:
      "https://images.unsplash.com/photo-1489749798305-4fea3ae436d3?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "March to May, September to November",
    featured: true,
    status: "active",
  },
  {
    name: "Kenya",
    slug: "visit-ke",
    countryCode: "KEN",
    description: "Home to the Great Migration and Maasai culture.",
    imageUrl:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "July to October, December to March",
    featured: true,
    status: "active",
  },
  {
    name: "Tanzania",
    slug: "visit-tz",
    countryCode: "TZA",
    description: "Serengeti, Kilimanjaro, and Zanzibar.",
    imageUrl:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "June to October, December to March",
    featured: true,
    status: "active",
  },
  {
    name: "Rwanda",
    slug: "visit-rw",
    countryCode: "RWA",
    description: "Land of a thousand hills and gorillas.",
    imageUrl: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "June to September (Dry Season)",
    featured: true,
    status: "active",
  },
  {
    name: "South Africa",
    slug: "visit-za",
    countryCode: "ZAF",
    description: "Rainbow nation with diverse attractions.",
    imageUrl:
      "https://images.unsplash.com/photo-1484318571209-661cf29a69ea?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "April to May, September to November",
    featured: true,
    status: "active",
  },
  {
    name: "Uganda",
    slug: "visit-ug",
    countryCode: "UGA",
    description: "Pearl of Africa with mountain gorillas.",
    imageUrl:
      "https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "June to August, December to February",
    featured: true,
    status: "active",
  },
  {
    name: "Nigeria",
    slug: "visit-ng",
    countryCode: "NGA",
    description: "Most populous African country with vibrant culture.",
    imageUrl:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "November to March",
    featured: true,
    status: "active",
  },
  {
    name: "Ghana",
    slug: "visit-gh",
    countryCode: "GHA",
    description: "Gateway to West Africa with rich history.",
    imageUrl:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "November to March",
    featured: true,
    status: "active",
  },
  {
    name: "Canada",
    slug: "visit-ca",
    countryCode: "CA",
    description: "Vast landscapes and natural wonders.",
    imageUrl:
      "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "Anytime",
    featured: false,
    status: "active",
  },
  {
    name: "United States",
    slug: "visit-us",
    countryCode: "US",
    description: "From coast to coast — iconic cities, national parks, and endless diversity.",
    imageUrl:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80",
    bestTimeToVisit: "Anytime",
    featured: false,
    status: "active",
  },
];

// Store Categories seed data
const storeCategoriesData = [
  {
    name: "Camping",
    slug: "camping",
    description: "Camping gear and equipment",
    icon: "tent",
    color: "#10B981",
    displayOrder: 1,
    status: "active",
  },
  {
    name: "Hiking",
    slug: "hiking",
    description: "Hiking boots, poles, and accessories",
    icon: "mountain",
    color: "#F59E0B",
    displayOrder: 2,
    status: "active",
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Travel accessories and essentials",
    icon: "bag",
    color: "#3B82F6",
    displayOrder: 3,
    status: "active",
  },
  {
    name: "Safety",
    slug: "safety",
    description: "Safety equipment and first aid",
    icon: "shield",
    color: "#EF4444",
    displayOrder: 4,
    status: "active",
  },
  {
    name: "Clothing",
    slug: "clothing",
    description: "Outdoor and travel clothing",
    icon: "shirt",
    color: "#8B5CF6",
    displayOrder: 5,
    status: "active",
  },
  {
    name: "Electronics",
    slug: "electronics",
    description: "Travel electronics and gadgets",
    icon: "phone",
    color: "#06B6D4",
    displayOrder: 6,
    status: "active",
  },
];

// Store Products seed data
const storeProductsData = [
  {
    categorySlug: "camping",
    name: "Premium Camping Tent",
    slug: "premium-camping-tent",
    description:
      "Waterproof 4-person tent with UV protection and easy setup system. Perfect for family camping trips.",
    shortDescription: "Waterproof 4-person tent with UV protection",
    price: 89.0,
    originalPrice: 112.0,
    discountPercentage: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&h=400&fit=crop",
    stockQuantity: 50,
    sku: "TENT-001",
    rating: 4.8,
    reviewCount: 124,
    isFeatured: true,
    isOnSale: true,
    status: "active",
  },
  {
    categorySlug: "hiking",
    name: "Professional Hiking Boots",
    slug: "professional-hiking-boots",
    description:
      "Durable waterproof hiking boots with ankle support and superior grip for all terrains.",
    shortDescription: "Durable waterproof hiking boots",
    price: 129.0,
    originalPrice: 160.0,
    discountPercentage: 19,
    imageUrl: "../assets/images/shoes.jpg",
    stockQuantity: 35,
    sku: "BOOT-001",
    rating: 4.7,
    reviewCount: 89,
    isFeatured: true,
    isOnSale: true,
    status: "active",
  },
  {
    categorySlug: "accessories",
    name: "Insulated Travel Bottle",
    slug: "insulated-travel-bottle",
    description:
      "Stainless steel insulated water bottle keeps drinks cold for 24hrs and hot for 12hrs.",
    shortDescription: "Insulated water bottle - 24hr cold",
    price: 25.0,
    originalPrice: 35.0,
    discountPercentage: 29,
    imageUrl:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    stockQuantity: 100,
    sku: "BTL-001",
    rating: 4.9,
    reviewCount: 256,
    isFeatured: true,
    isOnSale: true,
    status: "active",
  },
  {
    categorySlug: "hiking",
    name: "Travel Backpack 45L",
    slug: "travel-backpack-45l",
    description:
      "Spacious 45L travel backpack with multiple compartments and ergonomic design.",
    shortDescription: "Durable 45L travel backpack",
    price: 79.0,
    originalPrice: 99.0,
    discountPercentage: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    stockQuantity: 45,
    sku: "BAG-001",
    rating: 4.6,
    reviewCount: 178,
    isFeatured: true,
    isOnSale: false,
    status: "active",
  },
  {
    categorySlug: "accessories",
    name: "Memory Foam Travel Pillow",
    slug: "memory-foam-travel-pillow",
    description:
      "Ergonomic memory foam neck pillow with adjustable strap for maximum comfort.",
    shortDescription: "Comfortable neck support pillow",
    price: 29.0,
    originalPrice: 39.0,
    discountPercentage: 26,
    imageUrl: "../assets/images/travel pillow.jpg",
    stockQuantity: 80,
    sku: "PIL-001",
    rating: 4.5,
    reviewCount: 145,
    isFeatured: false,
    isOnSale: true,
    status: "active",
  },
  {
    categorySlug: "safety",
    name: "Complete First Aid Kit",
    slug: "complete-first-aid-kit",
    description:
      "Comprehensive 150-piece first aid kit for travel and outdoor adventures.",
    shortDescription: "Essential medical supplies for travel",
    price: 45.0,
    originalPrice: 60.0,
    discountPercentage: 25,
    imageUrl: "../assets/images/first aid kit.jpg",
    stockQuantity: 60,
    sku: "AID-001",
    rating: 4.8,
    reviewCount: 203,
    isFeatured: true,
    isOnSale: true,
    status: "active",
  },
  {
    categorySlug: "camping",
    name: "Portable Camping Stove",
    slug: "portable-camping-stove",
    description: "Compact gas camping stove with windscreen and carrying case.",
    shortDescription: "Compact portable camping stove",
    price: 55.0,
    originalPrice: 70.0,
    discountPercentage: 21,
    imageUrl:
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400&h=400&fit=crop",
    stockQuantity: 40,
    sku: "STOVE-001",
    rating: 4.7,
    reviewCount: 92,
    isFeatured: false,
    isOnSale: true,
    status: "active",
  },
  {
    categorySlug: "hiking",
    name: "Trekking Poles Set",
    slug: "trekking-poles-set",
    description:
      "Adjustable aluminum trekking poles with anti-shock system and ergonomic grips.",
    shortDescription: "Adjustable aluminum trekking poles",
    price: 39.0,
    originalPrice: 55.0,
    discountPercentage: 29,
    imageUrl:
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop",
    stockQuantity: 55,
    sku: "POLE-001",
    rating: 4.6,
    reviewCount: 134,
    isFeatured: false,
    isOnSale: true,
    status: "active",
  },
];

// Destinations seed data
const destinationsData = [
  {
    name: "Maasai Mara National Reserve",
    country: "Kenya",
    region: "Rift Valley",
    description: "World-famous wildlife reserve known for the Great Migration",
    featured: true,
    status: "active",
  },
  {
    name: "Serengeti National Park",
    country: "Tanzania",
    region: "Northern Tanzania",
    description: "Endless plains teeming with wildlife",
    featured: true,
    status: "active",
  },
  {
    name: "Mount Kilimanjaro",
    country: "Tanzania",
    region: "Northern Tanzania",
    description:
      "Africa's highest mountain and world's tallest free-standing mountain",
    featured: true,
    status: "active",
  },
  {
    name: "Zanzibar Archipelago",
    country: "Tanzania",
    region: "Indian Ocean",
    description: "Tropical paradise with pristine beaches and rich culture",
    featured: true,
    status: "active",
  },
];

/**
 * Seed all regions from database_fyt.sql
 */
export const seedRegions = mutation({
  args: {},
  handler: async (ctx) => {
    let count = 0;
    for (const region of regionsData) {
      await ctx.db.insert("regions", {
        ...region,
        status: region.status as "active" | "inactive",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      count++;
    }
    return {
      success: true,
      message: `Seeded ${count} regions`,
      count,
    };
  },
});

/**
 * Seed all store categories from database_fyt.sql
 */
export const seedStoreCategories = mutation({
  args: {},
  handler: async (ctx) => {
    let count = 0;
    for (const category of storeCategoriesData) {
      await ctx.db.insert("storeCategories", {
        ...category,
        status: category.status as "active" | "inactive",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      count++;
    }
    return {
      success: true,
      message: `Seeded ${count} store categories`,
      count,
    };
  },
});

/**
 * Seed all countries from database_fyt.sql (linked to Africa region)
 */
export const seedCountries = mutation({
  args: {},
  handler: async (ctx) => {
    // First, get the Africa region ID
    const regions = await ctx.db.query("regions").collect();
    const africaRegion = regions.find((r) => r.slug === "africa");

    if (!africaRegion) {
      throw new Error(
        "Africa region not found. Please run seedRegions first."
      );
    }

    let count = 0;
    for (const country of countriesData) {
      // Link Canada to North America, everything else to Africa
      const regionSlug = country.countryCode === 'CA' ? 'north-america' : 'africa'
      const region = regions.find((r) => r.slug === regionSlug) || africaRegion
      await ctx.db.insert("countries", {
        ...country,
        regionId: region._id,
        status: country.status as "active" | "inactive",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      count++;
    }
    return {
      success: true,
      message: `Seeded ${count} countries linked to Africa region`,
      count,
    };
  },
});

/**
 * Seed all store products from database_fyt.sql
 */
export const seedStoreProducts = mutation({
  args: {},
  handler: async (ctx) => {
    // First, get all categories
    const categories = await ctx.db.query("storeCategories").collect();
    const categoryMap = new Map(
      categories.map((c) => [c.slug, c._id])
    );

    let count = 0;
    for (const product of storeProductsData) {
      const categoryId = categoryMap.get(product.categorySlug);
      if (!categoryId) {
        console.warn(
          `Category ${product.categorySlug} not found, skipping product ${product.name}`
        );
        continue;
      }

      const stockStatus =
        product.stockQuantity > 10
          ? "in_stock"
          : product.stockQuantity > 0
            ? "low_stock"
            : "out_of_stock";

      await ctx.db.insert("storeProducts", {
        categoryId,
        name: product.name,
        slug: product.slug,
        description: product.description,
        shortDescription: product.shortDescription,
        price: product.price,
        originalPrice: product.originalPrice,
        discountPercentage: product.discountPercentage,
        imageUrl: product.imageUrl,
        stockQuantity: product.stockQuantity,
        stockStatus,
        sku: product.sku,
        rating: product.rating,
        reviewCount: product.reviewCount,
        isFeatured: product.isFeatured,
        isOnSale: product.isOnSale,
        status: product.status as "active" | "inactive" | "draft",
        views: 0,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      count++;
    }
    return {
      success: true,
      message: `Seeded ${count} store products`,
      count,
    };
  },
});

/**
 * Seed all destinations from database_fyt.sql
 */
export const seedDestinations = mutation({
  args: {},
  handler: async (_ctx) => {
    return {
      success: false,
      message: "destinations table is not in schema — skipped",
      count: 0,
    };
  },
});

/**
 * Seed all data (master seed function)
 */
export const seedAll = mutation({
  args: {},
  handler: async (ctx) => {
    const results = [];

    // Seed in order
    try {
      // 1. Regions
      let count = 0;
      for (const region of regionsData) {
        await ctx.db.insert("regions", {
          ...region,
          status: region.status as "active" | "inactive",
          createdAt: Date.now(),
          updatedAt: Date.now(),
        });
        count++;
      }
      results.push({ table: "regions", count });

      // 2. Store Categories
      count = 0;
      for (const category of storeCategoriesData) {
        await ctx.db.insert("storeCategories", {
          ...category,
          status: category.status as "active" | "inactive",
          createdAt: Date.now(),
          updatedAt: Date.now(),
        });
        count++;
      }
      results.push({ table: "storeCategories", count });

      // 3. Countries
      const regions = await ctx.db.query("regions").collect();
      const africaRegion = regions.find((r) => r.slug === "africa");
      if (africaRegion) {
        count = 0;
        for (const country of countriesData) {
          const regionSlug = country.countryCode === 'CA' ? 'north-america' : 'africa'
          const region = regions.find((r) => r.slug === regionSlug) || africaRegion
          await ctx.db.insert("countries", {
            ...country,
            regionId: region._id,
            status: country.status as "active" | "inactive",
            createdAt: Date.now(),
            updatedAt: Date.now(),
          });
          count++;
        }
        results.push({ table: "countries", count });
      }

      // 4. Store Products
      const categories = await ctx.db.query("storeCategories").collect();
      const categoryMap = new Map(
        categories.map((c) => [c.slug, c._id])
      );
      count = 0;
      for (const product of storeProductsData) {
        const categoryId = categoryMap.get(product.categorySlug);
        if (categoryId) {
          const stockStatus =
            product.stockQuantity > 10
              ? "in_stock"
              : product.stockQuantity > 0
                ? "low_stock"
                : "out_of_stock";

          await ctx.db.insert("storeProducts", {
            categoryId,
            name: product.name,
            slug: product.slug,
            description: product.description,
            shortDescription: product.shortDescription,
            price: product.price,
            originalPrice: product.originalPrice,
            discountPercentage: product.discountPercentage,
            imageUrl: product.imageUrl,
            stockQuantity: product.stockQuantity,
            stockStatus,
            sku: product.sku,
            rating: product.rating,
            reviewCount: product.reviewCount,
            isFeatured: product.isFeatured,
            isOnSale: product.isOnSale,
            status: product.status as "active" | "inactive" | "draft",
            views: 0,
            createdAt: Date.now(),
            updatedAt: Date.now(),
          });
          count++;
        }
      }
      results.push({ table: "storeProducts", count });

      return {
        success: true,
        message: "✅ Database seed completed successfully!",
        summary: results,
        total: results.reduce((acc, r) => acc + r.count, 0),
      };
    } catch (error) {
      return {
        success: false,
        message: `❌ Seed failed: ${error}`,
        results,
      };
    }
  },
});

// ===== TOURS SEED DATA =====
const toursData = [
  {
    name: "Rwanda Gorilla Trek & Volcanoes Safari",
    slug: "rwanda-gorilla-trek-volcanoes-safari",
    description: "Track endangered mountain gorillas in their natural rainforest habitat in Volcanoes National Park. One of Africa's most extraordinary wildlife encounters.",
    longDescription: "Experience the once-in-a-lifetime opportunity to observe mountain gorillas up close in Volcanoes National Park. Trek through misty rainforests alongside expert guides and spend a magical hour with a gorilla family. Combine this with cultural village visits and stunning volcanic landscapes.",
    destination: "Volcanoes National Park",
    destinationCountry: "Rwanda",
    countrySlug: "visit-rw",
    category: "adventure_tours",
    price: 3500,
    basePrice: 3500,
    currency: "USD",
    depositPercent: 30,
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    maxParticipants: 8,
    minParticipants: 2,
    minAge: 15,
    imageUrl: "https://images.unsplash.com/photo-1597571557124-e1a1edb2c809?auto=format&fit=crop&w=1200&q=80",
    inclusions: "Gorilla trekking permit, 4x4 safari vehicle, expert naturalist guide, 6 nights accommodation (3★+), all meals, airport transfers, park fees",
    exclusions: "International flights, travel insurance, personal expenses, tips, visa fees",
    itinerary: "Day 1: Arrive Kigali – transfer to lodge. Day 2: Kigali city tour & Genocide Memorial. Day 3: Drive to Ruhengeri – acclimatisation walk. Day 4: Gorilla trekking experience. Day 5: Golden monkey trekking. Day 6: Musanze Caves & twin lakes. Day 7: Return to Kigali – departure.",
    highlights: "Mountain gorilla trekking|Golden monkey encounter|Twin crater lakes|Kigali cultural tour|Volcanoes National Park",
    difficultyLevel: "moderate",
    tourType: "group",
    featured: true,
    status: "active",
    advisorCommissionRate: 10,
    mcaCommissionRate: 5,
    bookingCount: 47,
    averageRating: 4.9,
    reviewCount: 42,
    popularityScore: 95,
    bookingDeadline: 30,
    bestTimeToVisit: "June to September, December to February",
    tourCode: "FYT-RW-001",
  },
  {
    name: "Maasai Mara Great Migration Safari",
    slug: "maasai-mara-great-migration-safari",
    description: "Witness the world's greatest wildlife spectacle — over 1.5 million wildebeest crossing the Mara River — in Kenya's iconic Maasai Mara.",
    longDescription: "The Great Migration is one of nature's most dramatic events. Join our expert guides as we track the wildebeest herds across the Mara River, witness breathtaking predator-prey interactions, and experience authentic Maasai culture in the heart of the savanna.",
    destination: "Maasai Mara National Reserve",
    destinationCountry: "Kenya",
    countrySlug: "visit-ke",
    category: "motorcoach_tours",
    price: 2800,
    basePrice: 2800,
    currency: "USD",
    depositPercent: 30,
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    maxParticipants: 10,
    minParticipants: 2,
    minAge: 5,
    imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80",
    inclusions: "4x4 safari Land Cruiser, professional guide & driver, 4 nights luxury tented camp, all meals, game drives (2 daily), Maasai village visit, park fees",
    exclusions: "International flights, travel insurance, visa fees, balloon safari (optional extra), personal expenses",
    itinerary: "Day 1: Nairobi pickup – drive to Mara. Day 2: Full day game drives – river crossing. Day 3: Dawn game drive – Big Five tracking. Day 4: Maasai village visit & evening drive. Day 5: Morning drive – return to Nairobi.",
    highlights: "Wildebeest river crossings|Big Five tracking|Hot air balloon option|Maasai cultural village|Bush breakfast",
    difficultyLevel: "easy",
    tourType: "group",
    featured: true,
    status: "active",
    advisorCommissionRate: 10,
    mcaCommissionRate: 5,
    bookingCount: 128,
    averageRating: 4.8,
    reviewCount: 116,
    popularityScore: 98,
    bookingDeadline: 21,
    bestTimeToVisit: "July to October (peak migration)",
    tourCode: "FYT-KE-001",
  },
  {
    name: "Kilimanjaro Machame Route Summit Trek",
    slug: "kilimanjaro-machame-route-summit-trek",
    description: "Conquer Africa's highest peak via the scenic Machame (Whiskey) Route. Eight days of breathtaking landscapes from rainforest to arctic summit at 5,895m.",
    longDescription: "The Machame Route is the most scenic path to Uhuru Peak, offering spectacular views and excellent acclimatisation. Our expert mountain guides, professional porters, and full support team ensure the safest possible summit attempt on the Roof of Africa.",
    destination: "Mount Kilimanjaro",
    destinationCountry: "Tanzania",
    countrySlug: "visit-tz",
    category: "adventure_tours",
    price: 2200,
    basePrice: 2200,
    currency: "USD",
    depositPercent: 25,
    duration: "8 Days / 7 Nights",
    durationDays: 8,
    maxParticipants: 12,
    minParticipants: 1,
    minAge: 10,
    imageUrl: "https://images.unsplash.com/photo-1545016544-e6bf7c596a8f?auto=format&fit=crop&w=1200&q=80",
    inclusions: "KINAPA park & camping fees, certified mountain guide, porters (1:1 ratio), chef, all mountain meals, camping equipment, emergency oxygen, rescue fee",
    exclusions: "International flights, Kilimanjaro airport transfers, travel insurance, personal trekking gear, tips, hotel nights pre/post trek",
    itinerary: "Day 1: Arrive Moshi – gear check. Day 2: Machame Gate to Machame Camp (3,100m). Day 3: Shira Plateau (3,840m). Day 4: Lava Tower acclimatisation – Barranco Camp (3,950m). Day 5: Barranco Wall – Karanga Camp (4,200m). Day 6: Barafu Base Camp (4,600m). Day 7: SUMMIT NIGHT – Uhuru Peak (5,895m) – Mweka Camp. Day 8: Descent to Mweka Gate – celebration dinner.",
    highlights: "Uhuru Peak summit (5,895m)|Machame scenic route|Barranco Wall climb|Lava Tower acclimatisation|Expert certified guides",
    difficultyLevel: "challenging",
    tourType: "group",
    featured: true,
    status: "active",
    advisorCommissionRate: 8,
    mcaCommissionRate: 4,
    bookingCount: 89,
    averageRating: 4.7,
    reviewCount: 78,
    popularityScore: 92,
    bookingDeadline: 45,
    bestTimeToVisit: "January to March, June to October",
    tourCode: "FYT-TZ-001",
  },
  {
    name: "Zanzibar Island Escape — Beach & Culture",
    slug: "zanzibar-island-escape-beach-culture",
    description: "Discover the Spice Island — turquoise waters, white sand beaches, UNESCO Stone Town, and the exotic flavours of Swahili culture on Tanzania's paradise island.",
    longDescription: "Zanzibar is East Africa's most enchanting island, combining pristine beaches with a rich cultural tapestry. Explore the labyrinthine alleyways of Stone Town, snorkel on coral reefs, visit spice plantations, and relax on world-class beaches at Nungwi and Kendwa.",
    destination: "Zanzibar Island",
    destinationCountry: "Tanzania",
    countrySlug: "visit-tz",
    category: "cultural_tours",
    price: 1650,
    basePrice: 1650,
    currency: "USD",
    depositPercent: 25,
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    maxParticipants: 16,
    minParticipants: 2,
    minAge: 3,
    imageUrl: "https://images.unsplash.com/photo-1586861203927-800a5acdcc4d?auto=format&fit=crop&w=1200&q=80",
    inclusions: "5 nights beachfront hotel (4★), daily breakfast, Stone Town guided tour, spice plantation tour, snorkelling trip, dhow sunset cruise, airport transfers",
    exclusions: "International flights, travel insurance, personal expenses, optional diving courses, visa fees",
    itinerary: "Day 1: Arrive Zanzibar – Stone Town hotel. Day 2: Stone Town heritage walk. Day 3: Spice plantation tour & local cooking class. Day 4: Transfer to Nungwi Beach. Day 5: Snorkelling & dhow sunset cruise. Day 6: Leisure morning – departure.",
    highlights: "UNESCO Stone Town|Coral reef snorkelling|Spice plantation tour|Dhow sunset cruise|Pristine white sand beaches",
    difficultyLevel: "easy",
    tourType: "group",
    featured: true,
    status: "active",
    advisorCommissionRate: 10,
    mcaCommissionRate: 5,
    bookingCount: 203,
    averageRating: 4.9,
    reviewCount: 189,
    popularityScore: 99,
    bookingDeadline: 14,
    bestTimeToVisit: "June to October, December to February",
    tourCode: "FYT-TZ-002",
  },
  {
    name: "Cape Town, Winelands & Safari Combo",
    slug: "cape-town-winelands-safari-combo",
    description: "The ultimate South Africa experience — iconic Cape Town, the famous Garden Route, Cape Winelands, and a Big Five game reserve in one unforgettable journey.",
    longDescription: "South Africa's most diverse journey combines urban sophistication with raw wilderness. Explore Cape Town's iconic landmarks, cruise through the Cape Winelands, drive the stunning Garden Route coastline, and encounter Africa's Big Five on an exclusive safari.",
    destination: "Cape Town & Kruger",
    destinationCountry: "South Africa",
    countrySlug: "visit-za",
    category: "motorcoach_tours",
    price: 4200,
    basePrice: 4200,
    currency: "USD",
    depositPercent: 30,
    duration: "10 Days / 9 Nights",
    durationDays: 10,
    maxParticipants: 14,
    minParticipants: 2,
    minAge: 8,
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80",
    inclusions: "9 nights accommodation (4★), daily breakfast, Table Mountain cable car, Cape Point tour, winelands tasting, Garden Route drive, 2-night Kruger safari, domestic flights, all transfers",
    exclusions: "International flights, travel insurance, personal expenses, optional activities, visa fees (most nationalities visa-free)",
    itinerary: "Days 1-3: Cape Town – Table Mountain, Cape Point, V&A Waterfront. Day 4: Cape Winelands – Stellenbosch & Franschhoek. Days 5-6: Garden Route – Knysna & Tsitsikamma. Day 7: Fly to Kruger. Days 8-9: Big Five safari – luxury lodge. Day 10: Return to Johannesburg – depart.",
    highlights: "Table Mountain|Cape Winelands tasting|Big Five Kruger safari|Garden Route scenic drive|Cape of Good Hope",
    difficultyLevel: "easy",
    tourType: "group",
    featured: true,
    status: "active",
    advisorCommissionRate: 10,
    mcaCommissionRate: 5,
    bookingCount: 74,
    averageRating: 4.8,
    reviewCount: 68,
    popularityScore: 94,
    bookingDeadline: 30,
    bestTimeToVisit: "October to April",
    tourCode: "FYT-ZA-001",
  },
  {
    name: "Egypt Ancient Wonders — Nile Cruise & Cairo",
    slug: "egypt-ancient-wonders-nile-cruise-cairo",
    description: "Journey through 5,000 years of civilisation — the Great Pyramids of Giza, Sphinx, Luxor temples, Valley of the Kings, and a classic Nile River cruise.",
    longDescription: "Egypt is the world's greatest open-air museum. Stand in awe before the Great Pyramids, cruise the legendary Nile past colossal temples, descend into royal tombs in the Valley of the Kings, and experience the timeless magic of ancient pharaonic civilisation.",
    destination: "Cairo, Luxor & Aswan",
    destinationCountry: "Egypt",
    countrySlug: "visit-eg",
    category: "cultural_tours",
    price: 2950,
    basePrice: 2950,
    currency: "USD",
    depositPercent: 25,
    duration: "8 Days / 7 Nights",
    durationDays: 8,
    maxParticipants: 18,
    minParticipants: 2,
    minAge: 5,
    imageUrl: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1200&q=80",
    inclusions: "7 nights accommodation (4★ hotels + Nile cruise cabin), daily breakfast & dinner, Egyptologist guide throughout, all entrance fees, Cairo–Luxor–Aswan internal flights, airport transfers",
    exclusions: "International flights, travel insurance, personal expenses, optional hot air balloon, visa on arrival ($25)",
    itinerary: "Day 1: Arrive Cairo. Day 2: Pyramids of Giza, Sphinx & Egyptian Museum. Day 3: Fly to Luxor – Karnak & Luxor temples. Day 4: Valley of the Kings & Queens, Hatshepsut Temple. Day 5: Board Nile cruise – Edfu Temple. Day 6: Kom Ombo & Aswan. Day 7: Abu Simbel excursion – Philae Temple. Day 8: Fly to Cairo – departure.",
    highlights: "Great Pyramids & Sphinx|Valley of the Kings|Nile River cruise|Karnak Temple complex|Abu Simbel temples",
    difficultyLevel: "easy",
    tourType: "group",
    featured: true,
    status: "active",
    advisorCommissionRate: 10,
    mcaCommissionRate: 5,
    bookingCount: 156,
    averageRating: 4.7,
    reviewCount: 142,
    popularityScore: 97,
    bookingDeadline: 21,
    bestTimeToVisit: "October to April",
    tourCode: "FYT-EG-001",
  },
  {
    name: "Morocco Imperial Cities & Sahara Desert",
    slug: "morocco-imperial-cities-sahara-desert",
    description: "From the blue lanes of Chefchaouen to the golden dunes of the Sahara — explore Morocco's four imperial cities, ancient medinas, and sleep under the stars in the desert.",
    longDescription: "Morocco is a kaleidoscope of colour, culture, and history. Journey through four imperial cities — Fez, Meknes, Rabat, and Marrakech — losing yourself in ancient medinas, before the dramatic Atlas Mountains lead to the vast Sahara Desert for a camel ride and desert camp under a million stars.",
    destination: "Casablanca, Fez, Marrakech & Sahara",
    destinationCountry: "Morocco",
    countrySlug: "visit-ma",
    category: "cultural_tours",
    price: 1890,
    basePrice: 1890,
    currency: "USD",
    depositPercent: 25,
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    maxParticipants: 16,
    minParticipants: 2,
    minAge: 5,
    imageUrl: "https://images.unsplash.com/photo-1489749798305-4fea3ae436d3?auto=format&fit=crop&w=1200&q=80",
    inclusions: "6 nights accommodation (4★ riads & desert camp), daily breakfast, licensed English-speaking guide, comfortable A/C transport, Sahara camel ride, Fez medina walk, airport transfers",
    exclusions: "International flights, travel insurance, personal expenses, optional activities, entry visa (free for most nationalities)",
    itinerary: "Day 1: Arrive Casablanca – Hassan II Mosque. Day 2: Drive to Fez – medina & tanneries. Day 3: Meknes & Volubilis Roman ruins – drive to Merzouga. Day 4: Sunrise camel trek – Sahara desert camp. Day 5: Todgha Gorge – Ouarzazate. Day 6: Atlas Mountains – Ait Ben Haddou – Marrakech. Day 7: Medina, souks & Jemaa el-Fnaa – departure.",
    highlights: "Sahara desert camel trek|Fez ancient medina|Ait Ben Haddou kasbah|Atlas Mountains crossing|Marrakech souks",
    difficultyLevel: "easy",
    tourType: "group",
    featured: false,
    status: "active",
    advisorCommissionRate: 10,
    mcaCommissionRate: 5,
    bookingCount: 94,
    averageRating: 4.8,
    reviewCount: 87,
    popularityScore: 93,
    bookingDeadline: 21,
    bestTimeToVisit: "March to May, September to November",
    tourCode: "FYT-MA-001",
  },
  {
    name: "Eastern Canada Discovery: Montreal, Quebec City & Ottawa",
    slug: "eastern-canada-discovery-montreal-quebec-ottawa",
    description: "Explore French Canada’s heritage cities, iconic national landmarks, and stunning fall colours on this premium 10-day discovery journey.",
    longDescription: "Discover the best of Eastern Canada with guided stays in Montreal, Quebec City, and Ottawa. Enjoy culinary tours, historic architecture, local culture, and scenic drives through the Laurentians. Premium hotels, expert guides, and curated experiences make this a perfect introduction to Canada.",
    destination: "Montreal, Quebec City & Ottawa",
    destinationCountry: "Canada",
    countrySlug: "visit-ca",
    category: "city_break_tours",
    price: 1399,
    basePrice: 1399,
    currency: "USD",
    depositPercent: 20,
    duration: "10 Days / 9 Nights",
    durationDays: 10,
    maxParticipants: 24,
    minParticipants: 8,
    minAge: 12,
    imageUrl: "https://images.unsplash.com/photo-1503424886303-4d998f77d4ee?auto=format&fit=crop&w=1200&q=80",
    inclusions: "9 nights 4★ hotels, breakfast daily, local guided tours, airport transfers, private coach transportation, city walking tours, museum admission fees.",
    exclusions: "International flights, visa fees, travel insurance, lunches and dinners not listed, gratuities, personal expenses.",
    itinerary: "Day 1: Arrive Montreal; city welcome dinner. Day 2: Old Montreal walking tour; Notre-Dame Basilica. Day 3: Montreal culinary market visit & museum. Day 4: Drive to Quebec City; evening at leisure. Day 5: Quebec City Old Town tour & Château Frontenac. Day 6: Montmorency Falls and Île d'Orléans. Day 7: Drive to Ottawa; Parliament Hill tour. Day 8: Byward Market & Rideau Canal cruise. Day 9: Canadian Museum of History and free time. Day 10: Departure.",
    highlights: "Montreal Old Port|Quebec City UNESCO Old Town|Parliament Hill Ottawa|Maple syrup tasting|Scenic Laurentians drive",
    difficultyLevel: "easy",
    tourType: "group",
    featured: true,
    status: "active",
    advisorCommissionRate: 10,
    mcaCommissionRate: 5,
    bookingCount: 18,
    averageRating: 4.9,
    reviewCount: 12,
    popularityScore: 89,
    bookingDeadline: 30,
    bestTimeToVisit: "June to September, fall colours",
    tourCode: "FYT-CA-001",
  },
  {
    name: "Uganda Gorilla & Chimpanzee Trek",
    slug: "uganda-gorilla-chimpanzee-trek",
    description: "The Pearl of Africa in 5 days — track mountain gorillas in Bwindi Impenetrable Forest and chimpanzees in Kibale, two of Africa's most exclusive wildlife encounters.",
    longDescription: "Uganda offers the most intimate wildlife encounters in Africa. Bwindi Impenetrable Forest shelters almost half the world's remaining mountain gorillas, while Kibale National Park harbours the largest population of chimpanzees on the continent. Two extraordinary primate experiences in one unforgettable journey.",
    destination: "Bwindi & Kibale National Parks",
    destinationCountry: "Uganda",
    countrySlug: "visit-ug",
    category: "adventure_tours",
    price: 3100,
    basePrice: 3100,
    currency: "USD",
    depositPercent: 30,
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    maxParticipants: 8,
    minParticipants: 2,
    minAge: 15,
    imageUrl: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1200&q=80",
    inclusions: "Gorilla trekking permit ($700), chimpanzee trekking permit, 4 nights forest lodge, all meals, 4x4 transport, naturalist guide, park fees, Entebbe airport transfers",
    exclusions: "International flights, travel insurance, personal expenses, tips, visa on arrival ($50)",
    itinerary: "Day 1: Arrive Entebbe – transfer to Kibale (6hrs). Day 2: Chimpanzee trekking – Kibale Forest. Day 3: Transfer to Bwindi – afternoon nature walk. Day 4: Mountain gorilla trekking experience. Day 5: Return to Entebbe – departure.",
    highlights: "Mountain gorilla trekking|Chimpanzee tracking|Bwindi Impenetrable Forest|Kibale Forest canopy walk|Lake Bunyonyi scenic drive",
    difficultyLevel: "moderate",
    tourType: "group",
    featured: false,
    status: "active",
    advisorCommissionRate: 10,
    mcaCommissionRate: 5,
    bookingCount: 38,
    averageRating: 4.9,
    reviewCount: 34,
    popularityScore: 90,
    bookingDeadline: 45,
    bestTimeToVisit: "June to August, December to February",
    tourCode: "FYT-UG-001",
  },
];

export const seedTours = mutation({
  args: {},
  handler: async (ctx) => {
    // Get or create a system user to use as createdBy
    const users = await ctx.db.query("users").collect();
    let adminUser = users.find(u => u.role === "super_admin");
    
    if (!adminUser) {
      // Create a system seed user if none exists
      const seedUserId = await ctx.db.insert("users", {
        email: "seed@foreveryoungtours.com",
        firstName: "System",
        lastName: "Seed",
        role: "super_admin",
        status: "active",
        password: "seed-only-no-login",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      adminUser = (await ctx.db.get(seedUserId)) ?? undefined;
    }

    // Build country lookup map
    const countries = await ctx.db.query("countries").collect();
    const countryMap = new Map(countries.map(c => [c.slug, c._id]));

    // Check existing tour slugs to avoid duplicates
    const existingTours = await ctx.db.query("tours").collect();
    const existingSlugs = new Set(existingTours.map(t => t.slug));

    let count = 0;
    const skipped: string[] = [];

    for (const tour of toursData) {
      if (existingSlugs.has(tour.slug)) {
        skipped.push(tour.slug);
        continue;
      }

      const countryId = countryMap.get(tour.countrySlug);
      
      await ctx.db.insert("tours", {
        name: tour.name,
        slug: tour.slug,
        description: tour.description,
        longDescription: tour.longDescription,
        destination: tour.destination,
        destinationCountry: tour.destinationCountry,
        countryId: countryId,
        category: tour.category as any,
        price: tour.price,
        basePrice: tour.basePrice,
        currency: tour.currency,
        depositPercent: tour.depositPercent,
        duration: tour.duration,
        durationDays: tour.durationDays,
        maxParticipants: tour.maxParticipants,
        minParticipants: tour.minParticipants,
        minAge: tour.minAge,
        imageUrl: tour.imageUrl,
        inclusions: tour.inclusions,
        exclusions: tour.exclusions,
        itinerary: tour.itinerary,
        highlights: tour.highlights,
        difficultyLevel: tour.difficultyLevel as any,
        tourType: tour.tourType as any,
        featured: tour.featured,
        status: tour.status as any,
        createdBy: adminUser!._id,
        advisorCommissionRate: tour.advisorCommissionRate,
        mcaCommissionRate: tour.mcaCommissionRate,
        bookingCount: tour.bookingCount,
        averageRating: tour.averageRating,
        reviewCount: tour.reviewCount,
        popularityScore: tour.popularityScore,
        bookingDeadline: tour.bookingDeadline,
        bestTimeToVisit: tour.bestTimeToVisit,
        tourCode: tour.tourCode,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      count++;
    }

    return {
      success: true,
      message: `✅ Seeded ${count} tours successfully!`,
      count,
      skipped: skipped.length > 0 ? `Skipped ${skipped.length} existing: ${skipped.join(", ")}` : "No duplicates",
    };
  },
});

export const seedNorthAmericaCountries = mutation({
  args: {},
  handler: async (ctx) => {
    const regions = await ctx.db.query("regions").collect()
    const northAmerica = regions.find(r => r.slug === 'north-america')
    if (!northAmerica) return { success: false, message: 'North America region not found. Run seedRegions first.' }

    const toAdd = [
      { name: 'United States', slug: 'visit-us', countryCode: 'US', description: 'From coast to coast — iconic cities, national parks, and endless diversity.' },
      { name: 'Mexico', slug: 'visit-mx', countryCode: 'MX', description: 'Ancient civilizations, vibrant culture, stunning beaches, and world-class cuisine.' },
    ]

    const existing = await ctx.db.query('countries').collect()
    const existingSlugs = new Set(existing.map((c: any) => c.slug))

    let count = 0
    for (const c of toAdd) {
      if (existingSlugs.has(c.slug)) continue
      await ctx.db.insert('countries', {
        regionId: northAmerica._id,
        name: c.name,
        slug: c.slug,
        countryCode: c.countryCode,
        description: c.description,
        featured: false,
        status: 'active' as const,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      })
      count++
    }
    return { success: true, message: `Added ${count} countries to North America` }
  },
})

  handler: async (ctx) => {
    // Check if admin already exists
    const existingAdmins = await ctx.db.query("users").collect();
    const adminExists = existingAdmins.some(u => u.email === "admin@foreveryoung.com");
    
    if (adminExists) {
      return {
        success: false,
        message: "❌ Admin user already exists",
      };
    }

    try {
      // Create admin user
      const adminId = await ctx.db.insert("users", {
        email: "admin@foreveryoung.com",
        firstName: "Forever",
        lastName: "Young",
        password: "AdminPass123!", // In production, use proper password hashing
        phone: "+1234567890",
        role: "super_admin",
        status: "active",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });

      return {
        success: true,
        message: "✅ Admin user created successfully!",
        adminId,
        credentials: {
          email: "admin@foreveryoung.com",
          password: "AdminPass123!",
        },
      };
    } catch (error) {
      return {
        success: false,
        message: `❌ Failed to create admin: ${error}`,
      };
    }
  },
});
