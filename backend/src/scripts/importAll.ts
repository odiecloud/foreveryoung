import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const prisma = new PrismaClient();
const backupPath = path.resolve(__dirname, "..", "..", "production-tours-backup");

const loadJsonl = (collectionName: string) => {
  const filePath = path.join(backupPath, collectionName, "documents.jsonl");
  if (!fs.existsSync(filePath)) {
    console.warn(`Skipping missing collection file: ${filePath}`);
    return [] as any[];
  }
  return fs
    .readFileSync(filePath, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));
};

const numericToDate = (value: any) => {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "number") return new Date(value);
  return new Date(value);
};

const importRegions = async () => {
  const regions = loadJsonl("regions");
  console.log(`Importing ${regions.length} regions`);

  for (const region of regions) {
    await prisma.region.upsert({
      where: { id: region._id },
      create: {
        id: region._id,
        name: region.name,
        slug: region.slug || region.name?.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        code: region.code,
        description: region.description,
        imageUrl: region.imageUrl,
        status: region.status || "active",
        featured: region.featured ?? false,
        createdAt: numericToDate(region.createdAt) ?? new Date(),
        updatedAt: numericToDate(region.updatedAt) ?? new Date(),
      },
      update: {
        name: region.name,
        slug: region.slug || region.name?.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        code: region.code,
        description: region.description,
        imageUrl: region.imageUrl,
        status: region.status || "active",
        featured: region.featured ?? false,
        createdAt: numericToDate(region.createdAt) ?? new Date(),
        updatedAt: numericToDate(region.updatedAt) ?? new Date(),
      },
    });
  }
};

const importCountries = async () => {
  const countries = loadJsonl("countries");
  console.log(`Importing ${countries.length} countries`);

  for (const country of countries) {
    await prisma.country.upsert({
      where: { id: country._id },
      create: {
        id: country._id,
        name: country.name,
        slug: country.slug || country.name?.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        countryCode: country.countryCode,
        capital: country.capital,
        currency: country.currency,
        description: country.description,
        imageUrl: country.imageUrl,
        status: country.status || "active",
        featured: country.featured ?? false,
        regionId: country.regionId,
        createdAt: numericToDate(country.createdAt) ?? new Date(),
        updatedAt: numericToDate(country.updatedAt) ?? new Date(),
      },
      update: {
        name: country.name,
        slug: country.slug || country.name?.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        countryCode: country.countryCode,
        capital: country.capital,
        currency: country.currency,
        description: country.description,
        imageUrl: country.imageUrl,
        status: country.status || "active",
        featured: country.featured ?? false,
        regionId: country.regionId,
        createdAt: numericToDate(country.createdAt) ?? new Date(),
        updatedAt: numericToDate(country.updatedAt) ?? new Date(),
      },
    });
  }
};

const importUsers = async () => {
  const users = loadJsonl("users");
  console.log(`Importing ${users.length} users`);

  for (const user of users) {
    await prisma.user.upsert({
      where: { id: user._id },
      create: {
        id: user._id,
        email: user.email,
        password: user.password,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        country: user.country,
        role: user.role || "client",
        status: user.status || "active",
        profileImage: user.profileImage,
        bio: user.bio,
        city: user.city,
        isEmailVerified: user.isEmailVerified ?? false,
        createdAt: numericToDate(user.createdAt) ?? new Date(),
        updatedAt: numericToDate(user.updatedAt) ?? new Date(),
      },
      update: {
        email: user.email,
        password: user.password,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        country: user.country,
        role: user.role || "client",
        status: user.status || "active",
        profileImage: user.profileImage,
        bio: user.bio,
        city: user.city,
        isEmailVerified: user.isEmailVerified ?? false,
        createdAt: numericToDate(user.createdAt) ?? new Date(),
        updatedAt: numericToDate(user.updatedAt) ?? new Date(),
      },
    });
  }
};

const importTours = async () => {
  const tours = loadJsonl("tours");
  console.log(`Importing ${tours.length} tours`);

  for (const tour of tours) {
    await prisma.tour.upsert({
      where: { id: tour._id },
      create: {
        id: tour._id,
        name: tour.name,
        slug: tour.slug,
        description: tour.description,
        shortDescription: tour.shortDescription,
        longDescription: tour.longDescription,
        heroEyebrow: tour.heroEyebrow,
        heroTitle: tour.heroTitle,
        heroDescription: tour.heroDescription,
        itinerarySubtitle: tour.itinerarySubtitle,
        destination: tour.destination,
        destinationCountry: tour.destinationCountry,
        travelStyle: tour.travelStyle,
        bestFor: tour.bestFor,
        inclusionsSummary: tour.inclusionsSummary,
        supportLevel: tour.supportLevel,
        bookingType: tour.bookingType,
        countryId: tour.countryId,
        regionId: tour.regionId,
        category: tour.category,
        price: tour.price,
        basePrice: tour.basePrice ?? tour.price,
        currency: tour.currency,
        depositPercent: tour.depositPercent,
        duration: tour.duration,
        durationDays: tour.durationDays,
        durationNights: tour.durationNights,
        startDay: tour.startDay,
        endDay: tour.endDay,
        maxParticipants: tour.maxParticipants,
        minParticipants: tour.minParticipants,
        imageUrl: tour.imageUrl,
        startDate: tour.startDate,
        endDate: tour.endDate,
        tourType: tour.tourType,
        status: tour.status || "active",
        featured: tour.featured ?? false,
        inclusions: tour.inclusions,
        exclusions: tour.exclusions,
        transport: tour.transport,
        meals: tour.meals,
        permits: tour.permits,
        experiences: tour.experiences,
        flights: tour.flights,
        insurance: tour.insurance,
        personalExpenses: tour.personalExpenses,
        itinerary: tour.itinerary,
        availableDates: tour.availableDates,
        difficultyLevel: tour.difficultyLevel,
        tourCode: tour.tourCode,
        paymentPlan: tour.paymentPlan,
        commissionStructure: tour.commissionStructure,
        discounts: tour.discounts,
        tourManager: tour.tourManager,
        emergencyContact: tour.emergencyContact,
        riskLevel: tour.riskLevel,
        accommodationPerDay: tour.accommodationPerDay,
        activitiesPerDay: tour.activitiesPerDay,
        metaTitle: tour.metaTitle,
        metaDescription: tour.metaDescription,
        keywords: tour.keywords,
        tourFeaturesJson: tour.tourFeaturesJson,
        tourHighlightsJson: tour.tourHighlightsJson,
        itineraryDaysJson: tour.itineraryDaysJson,
        pricingTiersJson: tour.pricingTiersJson,
        requirementsJson: tour.requirementsJson,
        benefitsJson: tour.benefitsJson,
        tourImagesJson: tour.tourImagesJson,
        reviewsJson: tour.reviewsJson,
        bookingCount: tour.bookingCount,
        averageRating: tour.averageRating,
        reviewCount: tour.reviewCount,
        popularityScore: tour.popularityScore,
        seatsRemaining: tour.seatsRemaining,
        createdById: tour.createdBy,
        createdAt: numericToDate(tour.createdAt) ?? new Date(),
        updatedAt: numericToDate(tour.updatedAt) ?? new Date(),
      },
      update: {
        name: tour.name,
        slug: tour.slug,
        description: tour.description,
        shortDescription: tour.shortDescription,
        longDescription: tour.longDescription,
        heroEyebrow: tour.heroEyebrow,
        heroTitle: tour.heroTitle,
        heroDescription: tour.heroDescription,
        itinerarySubtitle: tour.itinerarySubtitle,
        destination: tour.destination,
        destinationCountry: tour.destinationCountry,
        travelStyle: tour.travelStyle,
        bestFor: tour.bestFor,
        inclusionsSummary: tour.inclusionsSummary,
        supportLevel: tour.supportLevel,
        bookingType: tour.bookingType,
        countryId: tour.countryId,
        regionId: tour.regionId,
        category: tour.category,
        price: tour.price,
        basePrice: tour.basePrice ?? tour.price,
        currency: tour.currency,
        depositPercent: tour.depositPercent,
        duration: tour.duration,
        durationDays: tour.durationDays,
        durationNights: tour.durationNights,
        startDay: tour.startDay,
        endDay: tour.endDay,
        maxParticipants: tour.maxParticipants,
        minParticipants: tour.minParticipants,
        imageUrl: tour.imageUrl,
        startDate: tour.startDate,
        endDate: tour.endDate,
        tourType: tour.tourType,
        status: tour.status || "active",
        featured: tour.featured ?? false,
        inclusions: tour.inclusions,
        exclusions: tour.exclusions,
        transport: tour.transport,
        meals: tour.meals,
        permits: tour.permits,
        experiences: tour.experiences,
        flights: tour.flights,
        insurance: tour.insurance,
        personalExpenses: tour.personalExpenses,
        itinerary: tour.itinerary,
        availableDates: tour.availableDates,
        difficultyLevel: tour.difficultyLevel,
        tourCode: tour.tourCode,
        paymentPlan: tour.paymentPlan,
        commissionStructure: tour.commissionStructure,
        discounts: tour.discounts,
        tourManager: tour.tourManager,
        emergencyContact: tour.emergencyContact,
        riskLevel: tour.riskLevel,
        accommodationPerDay: tour.accommodationPerDay,
        activitiesPerDay: tour.activitiesPerDay,
        metaTitle: tour.metaTitle,
        metaDescription: tour.metaDescription,
        keywords: tour.keywords,
        tourFeaturesJson: tour.tourFeaturesJson,
        tourHighlightsJson: tour.tourHighlightsJson,
        itineraryDaysJson: tour.itineraryDaysJson,
        pricingTiersJson: tour.pricingTiersJson,
        requirementsJson: tour.requirementsJson,
        benefitsJson: tour.benefitsJson,
        tourImagesJson: tour.tourImagesJson,
        reviewsJson: tour.reviewsJson,
        bookingCount: tour.bookingCount,
        averageRating: tour.averageRating,
        reviewCount: tour.reviewCount,
        popularityScore: tour.popularityScore,
        seatsRemaining: tour.seatsRemaining,
        createdById: tour.createdBy,
        createdAt: numericToDate(tour.createdAt) ?? new Date(),
        updatedAt: numericToDate(tour.updatedAt) ?? new Date(),
      },
    });
  }
};

const run = async () => {
  console.log("Starting import...");
  await importRegions();
  await importCountries();
  await importUsers();
  await importTours();
  console.log("Import complete.");
  await prisma.$disconnect();
};

run().catch((err) => {
  console.error(err);
  prisma.$disconnect();
  process.exit(1);
});
