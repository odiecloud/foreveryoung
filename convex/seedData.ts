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
      await ctx.db.insert("countries", {
        ...country,
        regionId: africaRegion._id,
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
        status: product.status,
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
  handler: async (ctx) => {
    let count = 0;
    for (const destination of destinationsData) {
      await ctx.db.insert("destinations", {
        ...destination,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      count++;
    }
    return {
      success: true,
      message: `Seeded ${count} destinations`,
      count,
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
          await ctx.db.insert("countries", {
            ...country,
            regionId: africaRegion._id,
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
            status: product.status,
            views: 0,
            createdAt: Date.now(),
            updatedAt: Date.now(),
          });
          count++;
        }
      }
      results.push({ table: "storeProducts", count });

      // 5. Destinations
      count = 0;
      for (const destination of destinationsData) {
        await ctx.db.insert("destinations", {
          ...destination,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        });
        count++;
      }
      results.push({ table: "destinations", count });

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

export const seedAdmin = mutation({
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
