/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as blogManagement from "../blogManagement.js";
import type * as blogPosts from "../blogPosts.js";
import type * as bookingManagement from "../bookingManagement.js";
import type * as bookings from "../bookings.js";
import type * as countries from "../countries.js";
import type * as notifications from "../notifications.js";
import type * as regions from "../regions.js";
import type * as seed from "../seed.js";
import type * as seedData from "../seedData.js";
import type * as storeProducts from "../storeProducts.js";
import type * as subscriptionLeads from "../subscriptionLeads.js";
import type * as systemSettings from "../systemSettings.js";
import type * as tourManagement from "../tourManagement.js";
import type * as tourReviews from "../tourReviews.js";
import type * as tours from "../tours.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  blogManagement: typeof blogManagement;
  blogPosts: typeof blogPosts;
  bookingManagement: typeof bookingManagement;
  bookings: typeof bookings;
  countries: typeof countries;
  notifications: typeof notifications;
  regions: typeof regions;
  seed: typeof seed;
  seedData: typeof seedData;
  storeProducts: typeof storeProducts;
  subscriptionLeads: typeof subscriptionLeads;
  systemSettings: typeof systemSettings;
  tourManagement: typeof tourManagement;
  tourReviews: typeof tourReviews;
  tours: typeof tours;
  users: typeof users;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
