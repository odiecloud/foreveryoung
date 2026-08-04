import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const prisma = new PrismaClient();

const run = async () => {
  const toursPath = path.resolve(__dirname, "..", "..", "..", "tours.json");

  if (!fs.existsSync(toursPath)) {
    console.error(`tours.json not found at: ${toursPath}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(toursPath, "utf8");
  const tours = JSON.parse(raw);

  console.log(`Seeding ${tours.length} tours...`);

  for (const tour of tours) {
    // Serialize arrays/objects to JSON strings for fields that expect String in Prisma
    const inclusions = Array.isArray(tour.inclusions)
      ? tour.inclusions.join("\n")
      : tour.inclusions ?? null;

    const exclusions = Array.isArray(tour.exclusions)
      ? tour.exclusions.join("\n")
      : tour.exclusions ?? null;

    const itineraryDaysJson = Array.isArray(tour.itinerary)
      ? JSON.stringify(
          tour.itinerary.map((d: any) => ({
            day_number: d.day,
            day_title: d.title,
            day_description: d.description,
          }))
        )
      : null;

    const inclusionDetails = tour.inclusionDetails ?? {};

    const normalizeText = (value: any) =>
      typeof value === "string" ? value.trim().toLowerCase() : null;

    let countryRecord = null;
    if (tour.countryId) {
      countryRecord = await prisma.country.findUnique({
        where: { id: tour.countryId },
        select: { id: true, regionId: true },
      });
    }

    if (!countryRecord) {
      const searchValues = [
        tour.countryId,
        tour.countrySlug,
        tour.slug,
        tour.destinationCountry,
        tour.destination,
        tour.country,
      ]
        .filter(Boolean)
        .map(normalizeText)
        .filter((v): v is string => v !== null && v !== undefined && v !== "");

      const orClauses: any[] = [];
      for (const value of searchValues) {
        const base = value.replace(/^visit-/, "").replace(/[^a-z0-9-]/g, "");
        orClauses.push({ slug: { equals: value, mode: "insensitive" } });
        orClauses.push({ name: { equals: value, mode: "insensitive" } });
        orClauses.push({ countryCode: { equals: value.toUpperCase(), mode: "insensitive" } });
        if (base && base !== value) {
          orClauses.push({ slug: { equals: base, mode: "insensitive" } });
          orClauses.push({ name: { equals: base.replace(/-/g, " "), mode: "insensitive" } });
        }
      }

      if (orClauses.length > 0) {
        countryRecord = await prisma.country.findFirst({
          where: { OR: orClauses },
          select: { id: true, regionId: true },
        });
      }
    }

    const data = {
      slug: tour.slug,
      name: tour.name,
      description: tour.description ?? null,
      shortDescription: tour.shortDescription ?? null,
      heroEyebrow: tour.heroEyebrow ?? null,
      heroTitle: tour.heroTitle ?? null,
      heroDescription: tour.heroDescription ?? null,
      destination: tour.destination,
      destinationCountry: tour.destinationCountry,
      category: tour.category ?? null,
      price: typeof tour.price === "number" ? tour.price : null,
      basePrice: typeof tour.price === "number" ? tour.price : null,
      currency: "USD",
      durationDays: tour.durationDays ?? null,
      durationNights: tour.durationNights ?? null,
      maxParticipants: tour.maxParticipants ?? null,
      imageUrl: tour.imageUrl ?? null,
      coverimagae: tour.coverimagae ?? null,
      tourImagesJson: tour.tourImagesJson
        ? typeof tour.tourImagesJson === "string"
          ? tour.tourImagesJson
          : JSON.stringify(tour.tourImagesJson)
        : null,
      status: tour.status ?? "active",
      featured: tour.featured ?? false,
      inclusions,
      exclusions,
      transport: inclusionDetails.transport ?? null,
      meals: inclusionDetails.meals ?? null,
      permits: inclusionDetails.permitsAndFees ?? null,
      experiences: inclusionDetails.experiences ?? null,
      flights: inclusionDetails.flights ?? null,
      insurance: inclusionDetails.insurance ?? null,
      personalExpenses: inclusionDetails.personalExpensesNote ?? null,
      inclusionsSummary: tour.inclusionsSummary ?? null,
      bestFor: tour.bestFor ?? null,
      availableDates: tour.availableDates ?? null,
      startDate: tour.startDate ?? null,
      endDate: tour.endDate ?? null,
      itineraryDaysJson,
      countryId: countryRecord?.id ?? null,
      regionId: countryRecord?.regionId ?? null,
      updatedAt: new Date(),
    };

    await prisma.tour.upsert({
      where: { slug: tour.slug },
      create: { ...data, createdAt: new Date() },
      update: data,
    });

    console.log(`  ✓ ${tour.name}`);
  }

  console.log("\nDone! All tours seeded successfully.");
  await prisma.$disconnect();
};

run().catch((err) => {
  console.error("Seed failed:", err);
  prisma.$disconnect();
  process.exit(1);
});
