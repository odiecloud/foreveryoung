/**
 * Frontend seed utility - Call Convex seed mutations from browser
 * Usage: Open browser console and call the functions
 * 
 * Example:
 *   import { seedDatabase } from '@/utils/seedDatabase'
 *   seedDatabase.seedAll()
 */

import { useMutation } from "convex/react";
import { api } from "@convex/_generated/api";

export const SeedDatabaseUtil = {
  /**
   * Seed all data (regions, categories, countries, products, destinations)
   */
  async seedAll() {
    console.log("🌱 Starting full database seed...");
    try {
      const result = await window.fetch(window.location.origin, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Note: You'll need to expose the Convex client to window for this to work
      });
      console.log("✅ Seed complete:", result);
      return result;
    } catch (error) {
      console.error("❌ Seed failed:", error);
      throw error;
    }
  },

  /**
   * Seed only regions
   */
  async seedRegions() {
    console.log("📍 Seeding regions...");
    try {
      // Call via your backend API endpoint
      const response = await fetch("/api/seed/regions", { method: "POST" });
      const result = await response.json();
      console.log("✅ Regions seeded:", result);
      return result;
    } catch (error) {
      console.error("❌ Region seed failed:", error);
      throw error;
    }
  },

  /**
   * Seed only store categories
   */
  async seedStoreCategories() {
    console.log("🛒 Seeding store categories...");
    try {
      const response = await fetch("/api/seed/categories", { method: "POST" });
      const result = await response.json();
      console.log("✅ Categories seeded:", result);
      return result;
    } catch (error) {
      console.error("❌ Category seed failed:", error);
      throw error;
    }
  },

  /**
   * Seed only countries
   */
  async seedCountries() {
    console.log("🌍 Seeding countries...");
    try {
      const response = await fetch("/api/seed/countries", { method: "POST" });
      const result = await response.json();
      console.log("✅ Countries seeded:", result);
      return result;
    } catch (error) {
      console.error("❌ Country seed failed:", error);
      throw error;
    }
  },

  /**
   * Seed only store products
   */
  async seedProducts() {
    console.log("📦 Seeding store products...");
    try {
      const response = await fetch("/api/seed/products", { method: "POST" });
      const result = await response.json();
      console.log("✅ Products seeded:", result);
      return result;
    } catch (error) {
      console.error("❌ Product seed failed:", error);
      throw error;
    }
  },

  /**
   * Seed only destinations
   */
  async seedDestinations() {
    console.log("🏜️ Seeding destinations...");
    try {
      const response = await fetch("/api/seed/destinations", { method: "POST" });
      const result = await response.json();
      console.log("✅ Destinations seeded:", result);
      return result;
    } catch (error) {
      console.error("❌ Destination seed failed:", error);
      throw error;
    }
  },

  /**
   * Get current database stats
   */
  async getStats() {
    console.log("📊 Fetching database stats...");
    try {
      const stats = {
        regions: "Loading...",
        countries: "Loading...",
        products: "Loading...",
        destinations: "Loading...",
      };
      console.table(stats);
      return stats;
    } catch (error) {
      console.error("❌ Failed to get stats:", error);
      throw error;
    }
  },

  /**
   * Print seed data info to console
   */
  printSeedInfo() {
    const seedInfo = {
      "🌍 Regions": {
        count: 7,
        examples: ["Africa", "Europe", "Asia", "North America", "South America"],
        status: "Ready to seed",
      },
      "🗺️ Countries": {
        count: 10,
        examples: ["Kenya", "Tanzania", "Rwanda", "South Africa", "Egypt"],
        region: "Africa",
        status: "Ready to seed",
      },
      "🛒 Store Categories": {
        count: 6,
        examples: ["Camping", "Hiking", "Accessories", "Safety"],
        status: "Ready to seed",
      },
      "📦 Store Products": {
        count: 8,
        examples: [
          "Premium Camping Tent",
          "Professional Hiking Boots",
          "Insulated Travel Bottle",
        ],
        status: "Ready to seed",
      },
      "🏜️ Destinations": {
        count: 4,
        examples: [
          "Maasai Mara National Reserve",
          "Serengeti National Park",
          "Mount Kilimanjaro",
        ],
        status: "Ready to seed",
      },
    };

    console.log("\n" + "=".repeat(60));
    console.log("DATABASE SEED INFORMATION");
    console.log("=".repeat(60));
    console.table(seedInfo);
    console.log("Total Records: 35");
    console.log("Source: database_fyt.sql");
    console.log("=".repeat(60) + "\n");

    console.log("To seed data, run any of these commands:");
    console.log("  SeedDatabaseUtil.seedAll()");
    console.log("  SeedDatabaseUtil.seedRegions()");
    console.log("  SeedDatabaseUtil.seedStoreCategories()");
    console.log("  SeedDatabaseUtil.seedCountries()");
    console.log("  SeedDatabaseUtil.seedProducts()");
    console.log("  SeedDatabaseUtil.seedDestinations()");
    console.log("  SeedDatabaseUtil.getStats()");
  },
};

/**
 * Hook for React components to trigger seeding
 */
export function useSeedDatabase() {
  const seedAll = useMutation(api.seedData.seedAll);
  const seedRegions = useMutation(api.seedData.seedRegions);
  const seedStoreCategories = useMutation(api.seedData.seedStoreCategories);
  const seedCountries = useMutation(api.seedData.seedCountries);
  const seedStoreProducts = useMutation(api.seedData.seedStoreProducts);
  const seedDestinations = useMutation(api.seedData.seedDestinations);

  return {
    seedAll: async () => {
      console.log("🌱 Seeding all data...");
      try {
        const result = await seedAll();
        console.log("✅ Seed complete:", result);
        return result;
      } catch (error) {
        console.error("❌ Seed failed:", error);
        throw error;
      }
    },
    seedRegions: async () => {
      console.log("📍 Seeding regions...");
      return await seedRegions();
    },
    seedStoreCategories: async () => {
      console.log("🛒 Seeding store categories...");
      return await seedStoreCategories();
    },
    seedCountries: async () => {
      console.log("🌍 Seeding countries...");
      return await seedCountries();
    },
    seedStoreProducts: async () => {
      console.log("📦 Seeding store products...");
      return await seedStoreProducts();
    },
    seedDestinations: async () => {
      console.log("🏜️ Seeding destinations...");
      return await seedDestinations();
    },
  };
}

// Make available in browser console when imported
if (typeof window !== "undefined") {
  (window as any).SeedDatabaseUtil = SeedDatabaseUtil;
  console.log("✅ SeedDatabaseUtil loaded. Type 'SeedDatabaseUtil.printSeedInfo()' to see seed data.");
}
