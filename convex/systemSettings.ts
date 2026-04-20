import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

const KEY_RECOMMENDED_TOUR_ID = "recommendedTourId";

export const getRecommendedTourId = query({
  args: {},
  handler: async (ctx) => {
    const row = await ctx.db
      .query("systemSettings")
      .withIndex("by_key", (q) => q.eq("settingKey", KEY_RECOMMENDED_TOUR_ID))
      .unique();

    return row?.settingValue ?? null;
  },
});

export const setRecommendedTourId = mutation({
  args: { tourId: v.union(v.id("tours"), v.null()) },
  handler: async (ctx, args) => {
    const row = await ctx.db
      .query("systemSettings")
      .withIndex("by_key", (q) => q.eq("settingKey", KEY_RECOMMENDED_TOUR_ID))
      .unique();

    const settingValue = args.tourId;

    if (row) {
      await ctx.db.patch(row._id, {
        settingValue,
        settingType: "string",
        updatedAt: Date.now(),
      });
      return row._id;
    }

    return await ctx.db.insert("systemSettings", {
      settingKey: KEY_RECOMMENDED_TOUR_ID,
      settingValue,
      settingType: "string",
      updatedAt: Date.now(),
    });
  },
});
