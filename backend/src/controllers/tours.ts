import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

const normalizeString = (value: string | undefined) => value?.toLowerCase() ?? "";

// Strip raw base64 blobs from list responses — only keep URLs/data-URIs for cards
const stripHeavyFields = (tour: any) => {
  const t = { ...tour, _id: tour.id };
  // If imageUrl is a raw base64 string (no data: prefix, very long), convert to data URI
  if (t.imageUrl && !t.imageUrl.startsWith('http') && !t.imageUrl.startsWith('data:') && t.imageUrl.length > 200) {
    t.imageUrl = `data:image/jpeg;base64,${t.imageUrl}`;
  }
  // tourImagesJson and coverimagae can be huge — omit from list, keep on detail
  delete t.tourImagesJson;
  delete t.coverimagae;
  return t;
};

const allowedTourFields = new Set([
  'name', 'slug', 'description', 'shortDescription', 'longDescription', 'heroEyebrow',
  'heroTitle', 'heroDescription', 'itinerarySubtitle', 'destination', 'destinationCountry',
  'travelStyle', 'bestFor', 'inclusionsSummary', 'supportLevel', 'bookingType',
  'countryId', 'regionId', 'category', 'price', 'basePrice', 'currency', 'depositPercent',
  'duration', 'durationDays', 'durationNights', 'startDay', 'endDay', 'maxParticipants',
  'minAge', 'minParticipants', 'imageUrl', 'coverimagae', 'gallery', 'videos', 'itinerary',
  'includedServices', 'excludedServices', 'meetingPoint', 'departureTime', 'returnTime',
  'inclusions', 'exclusions', 'transport', 'meals', 'permits', 'experiences', 'flights',
  'insurance', 'personalExpenses', 'requirements', 'availableDates', 'status', 'featured',
  'createdById', 'detailedDescription', 'highlights', 'difficultyLevel', 'bestTimeToVisit',
  'whatToBring', 'cancellationPolicy', 'tourType', 'languages', 'ageRestriction',
  'physicalRequirements', 'accommodationType', 'accommodationPerDay', 'activitiesPerDay',
  'mealPlan', 'transportationDetails', 'bookingDeadline', 'refundPolicy', 'emergencyContact',
  'tourGuideInfo', 'tourManager', 'riskLevel', 'specialOffers', 'seasonalPricing',
  'groupDiscounts', 'addonServices', 'safetyMeasures', 'insuranceInfo', 'culturalNotes',
  'weatherInfo', 'localCustoms', 'photographyPolicy', 'sustainabilityInfo', 'accessibilityInfo',
  'tourTags', 'metaTitle', 'metaDescription', 'keywords', 'shareUrl', 'advisorCommissionRate',
  'mcaCommissionRate', 'bookingCount', 'averageRating', 'reviewCount', 'lastBookedDate',
  'popularityScore', 'videoUrl', 'virtualTourUrl', 'brochureUrl', 'termsConditions',
  'startDate', 'endDate', 'seatsRemaining', 'paymentPlan', 'commissionStructure', 'discounts',
  'tourCode', 'tourFeaturesJson', 'tourHighlightsJson', 'itineraryDaysJson', 'pricingTiersJson',
  'requirementsJson', 'benefitsJson', 'tourImagesJson', 'reviewsJson',
]);

const sanitizeTourPayload = (payload: any) => {
  if (!payload || typeof payload !== 'object') return {};
  const sanitized: any = {};
  const createdById = payload.createdBy || payload.createdById;
  if (createdById) sanitized.createdById = createdById;
  for (const key of Object.keys(payload)) {
    if (key === 'createdBy') continue;
    if (allowedTourFields.has(key)) sanitized[key] = payload[key];
  }
  return sanitized;
};

const assignCountryFromTourCode = async (payload: any) => {
  if (payload.countryId || !/^JOR(?:-|$)/i.test(payload.tourCode || payload.slug || '')) return payload;

  const jordan = await prisma.country.findFirst({
    where: {
      OR: [
        { countryCode: { equals: 'JOR', mode: 'insensitive' } },
        { name: { equals: 'Jordan', mode: 'insensitive' } },
      ],
    },
    select: { id: true, regionId: true, name: true },
  });

  if (!jordan) return payload;
  return {
    ...payload,
    countryId: jordan.id,
    regionId: payload.regionId || jordan.regionId,
    destinationCountry: payload.destinationCountry || jordan.name,
  };
};

export const getTours = async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  const limit = Number(req.query.limit ?? 100);

  const where: any = {};
  if (status) {
    where.status = status;
  }

  const tours = await prisma.tour.findMany({
    where,
    take: Math.min(limit, 200),
    orderBy: {
      createdAt: "desc",
    },
  });
  const mapped = tours.map(stripHeavyFields);
  res.json({ items: mapped, Count: mapped.length });
};

export const getTourById = async (req: Request, res: Response) => {
  const tour = await prisma.tour.findUnique({
    where: { id: req.params.id },
  });
  res.json(tour ? { ...tour, _id: tour.id } : null);
};

export const getTourBySlug = async (req: Request, res: Response) => {
  const tour = await prisma.tour.findUnique({
    where: { slug: req.params.slug },
  });
  res.json(tour ? { ...tour, _id: tour.id } : null);
};

export const getToursByCountry = async (req: Request, res: Response) => {
  const tours = await prisma.tour.findMany({
    where: {
      countryId: req.params.countryId,
      status: "active",
    },
    take: 200,
    orderBy: {
      createdAt: "desc",
    },
  });
  res.json(tours.map(stripHeavyFields));
};

export const getToursByRegion = async (req: Request, res: Response) => {
  const tours = await prisma.tour.findMany({
    where: {
      regionId: req.params.regionId,
      status: "active",
    },
    take: 200,
    orderBy: {
      createdAt: "desc",
    },
  });
  res.json(tours.map(stripHeavyFields));
};

export const getToursByDestinationCountry = async (req: Request, res: Response) => {
  const countryName = normalizeString(req.params.countryName);
  const searchNames = countryName === 'jordan' ? ['jordan', 'jor'] : [countryName];
  const tours = await prisma.tour.findMany({
    where: {
      status: "active",
      OR: searchNames.flatMap((name) => [
        { destinationCountry: { contains: name, mode: 'insensitive' } },
        { destination: { contains: name, mode: 'insensitive' } },
      ]),
    },
    take: 500,
  });
  res.json(tours.map(stripHeavyFields));
};

export const getToursByDestinationCountries = async (req: Request, res: Response) => {
  const names = req.body.countryNames as string[] | undefined;
  const lowerNames = names?.map(normalizeString).filter(Boolean) ?? [];

  if (lowerNames.length === 0) {
    return res.json([]);
  }

  const tours = await prisma.tour.findMany({
    where: {
      status: "active",
      OR: lowerNames.flatMap((name) => [
        { destinationCountry: { contains: name, mode: 'insensitive' } },
        { destination: { contains: name, mode: 'insensitive' } },
      ]),
    },
    take: 500,
  });

  res.json(tours.map(stripHeavyFields));
};

export const getFeaturedTours = async (req: Request, res: Response) => {
  const allTours = await prisma.tour.findMany({
    where: { status: "active" },
    take: 50,
  });

  const featuredTours = allTours.filter((tour) => tour.featured === true).map(stripHeavyFields);
  if (featuredTours.length > 0) {
    return res.json(featuredTours.slice(0, 12));
  }

  const fallback = allTours
    .sort((a, b) => (b.popularityScore ?? 0) - (a.popularityScore ?? 0))
    .slice(0, 12)
    .map(stripHeavyFields);
  res.json(fallback);
};


export const searchTours = async (req: Request, res: Response) => {
  const category = req.query.category as string | undefined;
  const minPrice = req.query.minPrice ? Number(req.query.minPrice) : undefined;
  const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : undefined;

  let tours = await prisma.tour.findMany({
    where: { status: "active" },
    take: 50,
  });

  if (category) {
    tours = tours.filter((tour) => tour.category === category);
  }
  if (minPrice !== undefined) {
    tours = tours.filter((tour) => (tour.price ?? 0) >= minPrice);
  }
  if (maxPrice !== undefined) {
    tours = tours.filter((tour) => (tour.price ?? 0) <= maxPrice);
  }

  res.json(tours);
};

export const createTour = async (req: Request, res: Response) => {
  const payload = await assignCountryFromTourCode(sanitizeTourPayload(req.body));
  const created = await prisma.tour.create({ data: { ...payload, createdAt: new Date(), updatedAt: new Date() } as any });
  res.json(created);
};

export const updateTour = async (req: Request, res: Response) => {
  const id = req.params.id;
  const payload = await assignCountryFromTourCode(sanitizeTourPayload(req.body));
  const updated = await prisma.tour.update({ where: { id }, data: { ...payload, updatedAt: new Date() } as any });
  res.json(updated);
};

export const deleteTour = async (req: Request, res: Response) => {
  const id = req.params.id;
  await prisma.tour.delete({ where: { id } });
  res.json({ success: true });
};
