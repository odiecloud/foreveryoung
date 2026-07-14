import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";

const COUNTRY_SLUG_ALIASES = {
  'discover-ca': 'visit-ca',
  'discover-us': 'visit-us',
};

// ===== TOURS HOOKS =====
// Return undefined during loading (Convex query in progress)
// Return empty array [] when loaded but no results
// This lets components properly detect loading vs loaded-but-empty states
export const useFeaturedTours = () => {
  return useQuery(api.tours.getFeatured);
};

export const useTours = (status) => {
  return useQuery(api.tours.getAll, status ? { status } : {});
};

const isValidConvexId = (id) =>
  typeof id === 'string' &&
  id.length >= 10 &&
  /^[a-zA-Z0-9_]+$/.test(id)

export const useTourById = (tourId) => {
  return useQuery(
    api.tours.getById,
    isValidConvexId(tourId) ? { id: tourId } : 'skip'
  );
};

export const useTourBySlug = (slug) => {
  return useQuery(api.tours.getBySlug, { slug });
};

export const useCountryBySlug = (slug) => {
  return useQuery(
    api.countries.getBySlug,
    slug && slug !== 'undefined' ? { slug } : 'skip'
  );
};

export const useRegionBySlug = (slug) => {
  return useQuery(
    api.regions.getBySlug,
    slug && slug !== 'undefined' ? { slug } : 'skip'
  );
};

export const useToursByCountry = (countryId) => {
  return useQuery(
    api.tours.getByCountry,
    countryId && countryId !== 'undefined' ? { countryId } : 'skip'
  );
};

export const useToursByRegion = (regionId) => {
  return useQuery(
    api.tours.getByRegion,
    regionId && regionId !== 'undefined' ? { regionId } : 'skip'
  );
};

export const useToursByDestinationCountry = (countryName) => {
  return useQuery(
    api.tours.getByDestinationCountry,
    countryName ? { countryName } : 'skip'
  );
};

export const useToursByDestinationCountries = (countryNames) => {
  return useQuery(
    api.tours.getByDestinationCountries,
    countryNames && countryNames.length > 0 ? { countryNames } : 'skip'
  );
};

// Returns region tours when regionId is available, falls back to country-name-based lookup
// when the region index returns nothing (tours not yet backfilled with regionId)
export const useToursByRegionWithFallback = (regionId, countryNames) => {
  const byRegion = useQuery(
    api.tours.getByRegion,
    regionId && regionId !== 'undefined' ? { regionId } : 'skip'
  );
  // Always run country fallback so it's ready if byRegion is empty
  const byCountries = useQuery(
    api.tours.getByDestinationCountries,
    countryNames && countryNames.length > 0 ? { countryNames } : 'skip'
  );
  // If region query is still loading, propagate undefined
  if (regionId && byRegion === undefined) return undefined;
  // If region returned results, use them
  if (byRegion && byRegion.length > 0) return byRegion;
  // Fall back to country-name search
  return byCountries;
};

export const getSubdomainSlug = () => {
  if (typeof window === 'undefined') return null;

  const host = window.location.hostname;
  if (!host) return null;

  // localhost / IPs: treat as no subdomain
  if (host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) return null;

  const parts = host.split('.').filter(Boolean);
  // needs at least subdomain + domain + tld
  if (parts.length < 3) return null;

  const sub = parts[0];
  if (!sub || sub === 'www') return null;
  return sub;
};

// If you are on `rwanda.example.com` => fetch Rwanda tours.
// If you are on `africa.example.com` => fetch Africa-region tours.
// Otherwise => fetch all tours.
export const useScopedTours = (status = 'active') => {
  const slug = getSubdomainSlug();
  const normalizedSlug = slug && COUNTRY_SLUG_ALIASES[slug] ? COUNTRY_SLUG_ALIASES[slug] : slug;
  const country = useCountryBySlug(normalizedSlug);
  const region = useRegionBySlug(normalizedSlug);

  const toursByCountry = useToursByCountry(country?._id);
  const toursByRegion = useToursByRegion(region?._id);
  const allTours = useTours(status);

  if (slug) {
    if (country) return toursByCountry;
    if (region) return toursByRegion;

    // Still resolving (or unknown slug): keep loading state until we know.
    if (country === undefined || region === undefined) return undefined;
    return [];
  }

  return allTours;
};

// If you are on `africa.example.com` => fetch Africa countries.
// If you are on `rwanda.example.com` => returns [Rwanda] once resolved.
// Otherwise => fetch all countries.
export const useScopedCountries = (status = 'active') => {
  const slug = getSubdomainSlug();
  const normalizedSlug = slug && COUNTRY_SLUG_ALIASES[slug] ? COUNTRY_SLUG_ALIASES[slug] : slug;
  const country = useCountryBySlug(normalizedSlug);
  const region = useRegionBySlug(normalizedSlug);

  const countriesByRegion = useCountriesByRegion(region?._id);
  const allCountries = useCountries(status);

  if (slug) {
    if (country) return [country];
    if (region) return countriesByRegion;

    if (country === undefined || region === undefined) return undefined;
    return [];
  }

  return allCountries;
};

export const useCreateTour = () => {
  return useMutation(api.tours.create);
};

export const useUpdateTour = () => {
  return useMutation(api.tours.update);
};

export const useDeleteTour = () => {
  return useMutation(api.tours.remove);
};

// ===== COUNTRIES HOOKS =====
export const useFeaturedCountries = () => {
  return useQuery(api.countries.getFeatured);
};

export const useCountries = (status = "active") => {
  return useQuery(api.countries.getAll, { status });
};

export const useCountryById = (countryId) => {
  return useQuery(api.countries.getById, { id: countryId });
};

export const useCountriesByRegion = (regionId) => {
  return useQuery(
    api.countries.getByRegion,
    regionId && regionId !== 'undefined' ? { regionId } : 'skip'
  );
};

// ===== REGIONS HOOKS =====
export const useFeaturedRegions = () => {
  return useQuery(api.regions.getFeatured);
};

export const useRegions = (status = "active") => {
  return useQuery(api.regions.getAll, { status });
};

export const useRegionById = (regionId) => {
  return useQuery(api.regions.getById, { id: regionId });
};

export const useRegionsWithCountries = (status = "active") => {
  return useQuery(api.regions.getAllWithCountries, { status });
};

// ===== BOOKINGS HOOKS =====
export const useBookings = (status) => {
  // If no status provided, get all bookings
  return useQuery(api.bookings.getAll, status ? { status } : {});
};

export const useBookingById = (bookingId) => {
  return useQuery(api.bookings.getById, { id: bookingId });
};

export const useUserBookings = (userId) => {
  // Use Convex "skip" sentinel to safely skip the query when userId is not available
  // This avoids calling hooks conditionally which violates React rules
  return useQuery(
    api.bookings.getByUser,
    userId && userId !== 'undefined' && userId !== 'null' ? { userId } : 'skip'
  ) ?? []
};

export const useAdvisorBookings = (advisorId) => {
  return useQuery(
    api.bookings.getByAdvisor,
    advisorId && advisorId !== 'undefined' ? { advisorId } : 'skip'
  ) ?? []
};

export const useCreateBooking = () => {
  return useMutation(api.bookings.create);
};

export const useUpdateBooking = () => {
  return useMutation(api.bookings.update);
};

export const useCancelBooking = () => {
  return useMutation(api.bookings.cancel);
};

export const useAdvisorBookingStats = (advisorId) => {
  return useQuery(
    api.bookings.getStatsForAdvisor,
    advisorId && advisorId !== 'undefined' ? { advisorId } : 'skip'
  )
};

// ===== BLOG HOOKS =====
export const useFeaturedBlogPosts = () => {
  return useQuery(api.blogPosts.getFeatured) ?? [];
};

export const useRecentBlogPosts = (limit = 10) => {
  return useQuery(api.blogPosts.getRecent, { limit }) ?? [];
};

export const useBlogPostById = (postId) => {
  return useQuery(api.blogPosts.getById, { id: postId });
};

export const useBlogPostBySlug = (slug) => {
  return useQuery(api.blogPosts.getBySlug, { slug });
};

export const useBlogPostsByCategory = (categoryId, limit = 20) => {
  return useQuery(api.blogPosts.getByCategory, { categoryId, limit }) ?? [];
};

export const useCreateBlogPost = () => {
  return useMutation(api.blogPosts.create);
};

export const useUpdateBlogPost = () => {
  return useMutation(api.blogPosts.update);
};

export const useIncrementBlogViews = () => {
  return useMutation(api.blogPosts.incrementViews);
};

export const useIncrementBlogLikes = () => {
  return useMutation(api.blogPosts.incrementLikes);
};

// ===== STORE PRODUCTS HOOKS =====
export const useFeaturedStoreProducts = () => {
  return useQuery(api.storeProducts.getFeatured) ?? [];
};

export const useStoreProductsOnSale = () => {
  return useQuery(api.storeProducts.getOnSale) ?? [];
};

export const useStoreProductById = (productId) => {
  return useQuery(api.storeProducts.getById, { id: productId });
};

export const useStoreProductBySlug = (slug) => {
  return useQuery(api.storeProducts.getBySlug, { slug });
};

export const useStoreProductsByCategory = (categoryId, limit = 20) => {
  return useQuery(api.storeProducts.getByCategory, { categoryId, limit }) ?? [];
};

export const useCreateStoreProduct = () => {
  return useMutation(api.storeProducts.create);
};

export const useUpdateStoreProduct = () => {
  return useMutation(api.storeProducts.update);
};

// ===== USERS HOOKS =====
export const useUserByEmail = (email) => {
  return useQuery(api.users.getByEmail, { email });
};

export const useUserById = (userId) => {
  return useQuery(api.users.getById, { id: userId });
};

export const useUsers = (role = undefined, status = undefined) => {
  return useQuery(api.users.getAll, { role, status }) ?? [];
};

export const useAdvisors = () => {
  return useQuery(api.users.getAdvisors) ?? [];
};

export const useCreateUser = () => {
  return useMutation(api.users.create);
};

export const useUpdateUser = () => {
  return useMutation(api.users.update);
};

export const useDeleteUser = () => {
  return useMutation(api.users.remove);
};

export const useChangePassword = () => {
  return useMutation(api.users.changePassword);
};

export const useRehashPasswords = () => {
  return useMutation(api.users.rehashPlainPasswords);
};

// ===== AUTHENTICATION HOOKS =====
export const useRegister = () => {
  return useMutation(api.users.register);
};

export const useLogin = () => {
  return useMutation(api.users.login);
};

export const useLoginMutation = () => {
  return useMutation(api.users.login);
};

export const useGetCurrentUser = (userId) => {
  return useQuery(
    api.users.getCurrentUser,
    userId && userId !== 'undefined' && userId !== 'null' ? { userId } : 'skip'
  );
};

// ===== TOUR REVIEWS HOOKS =====
export const useTourReviews = (tourId, status) => {
  return useQuery(
    api.tourReviews.getByTour,
    isValidConvexId(tourId) ? { tourId, status } : 'skip'
  ) ?? [];
};

export const useAllReviews = (status) => {
  return useQuery(api.tourReviews.getAll, status ? { status } : {}) ?? [];
};

export const useCreateReview = () => {
  return useMutation(api.tourReviews.create);
};

export const useUpdateReviewStatus = () => {
  return useMutation(api.tourReviews.updateStatus);
};

export const useDeleteReview = () => {
  return useMutation(api.tourReviews.remove);
};

// ===== NOTIFICATIONS HOOKS =====
export const useNotifications = (userId) => {
  return useQuery(
    api.notifications.getByUser,
    userId && userId !== 'undefined' ? { userId } : 'skip'
  ) ?? []
};

export const useBackfillTourLinks = () => {
  return useMutation(api.tours.backfillCountryRegionLinks);
};

// ===== CONTACT MESSAGES HOOKS =====
export const useCreateContactMessage = () => {
  return useMutation(api.contactMessages.create);
};
