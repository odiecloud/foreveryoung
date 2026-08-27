import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getCountries = async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  const limit = Number(req.query.limit ?? 1000);

  const where: any = {};
  if (status) where.status = status;

  const countries = await prisma.country.findMany({
    where,
    take: Math.min(limit, 1000),
    orderBy: {
      name: "asc",
    },
  });

  const mapped = countries.map(c => ({ ...c, _id: c.id }));
  res.json(mapped);
};

export const getCountryById = async (req: Request, res: Response) => {
  const country = await prisma.country.findUnique({
    where: { id: req.params.id },
  });
  if (!country) return res.status(404).json({ error: "Country not found" });
  res.json({ ...country, _id: country.id });
};

const VISIT_SLUG_COUNTRY_NAME: Record<string, string> = {
  'visit-us': 'United States',
  'visit-ca': 'Canada',
  'visit-rw': 'Rwanda',
  'visit-ke': 'Kenya',
  'visit-tz': 'Tanzania',
  'visit-gh': 'Ghana',
  'visit-za': 'South Africa',
  'visit-ma': 'Morocco',
  'visit-eg': 'Egypt',
  'visit-ug': 'Uganda',
  'visit-ng': 'Nigeria',
  'visit-jor': 'Jordan',
};

export const getCountryBySlug = async (req: Request, res: Response) => {
  const rawSlug = req.params.slug;
  const slug = rawSlug.toLowerCase();
  const base = slug.startsWith('visit-') ? slug.replace(/^visit-/, '') : slug;
  const mappedCountryName = VISIT_SLUG_COUNTRY_NAME[slug];
  const country = await prisma.country.findFirst({
    where: {
      OR: [
        { slug: { equals: rawSlug, mode: 'insensitive' } },
        { slug: { equals: base, mode: 'insensitive' } },
        { name: { equals: mappedCountryName || base.replace(/-/g, ' '), mode: 'insensitive' } },
        { countryCode: { equals: base.toUpperCase(), mode: 'insensitive' } },
      ],
    },
  });
  res.json(country ? { ...country, _id: country.id } : null);
};

export const getCountryByCode = async (req: Request, res: Response) => {
  const country = await prisma.country.findFirst({
    where: { countryCode: req.params.countryCode },
  });
  res.json(country ? { ...country, _id: country.id } : null);
};

export const getFeaturedCountries = async (req: Request, res: Response) => {
  const countries = await prisma.country.findMany({
    where: {
      featured: true,
      status: "active",
    },
    take: 20,
    orderBy: {
      name: "asc",
    },
  });
  const mapped = countries.map(c => ({ ...c, _id: c.id }));
  res.json(mapped);
};

export const getCountriesByRegion = async (req: Request, res: Response) => {
  const countries = await prisma.country.findMany({
    where: {
      regionId: req.params.regionId,
      status: "active",
    },
    orderBy: {
      name: "asc",
    },
  });
  const mapped = countries.map(c => ({ ...c, _id: c.id }));
  res.json(mapped);
};

const COUNTRY_FIELDS = [
  "name",
  "slug",
  "countryCode",
  "capital",
  "currency",
  "description",
  "featured",
  "languagesSpoken",
  "tourismHighlights",
  "imageUrl",
  "status",
  "regionId",
];

const pickCountryPayload = (body: any) => {
  const data: any = {};
  for (const key of COUNTRY_FIELDS) {
    if (body[key] === undefined) continue;
    if (key === "featured") {
      data[key] = body[key] === true || body[key] === "true" || body[key] === 1;
    } else {
      data[key] = body[key];
    }
  }
  return data;
};

export const createCountry = async (req: Request, res: Response) => {
  const data = pickCountryPayload(req.body);
  if (!data.name) return res.status(400).json({ error: "name is required" });

  const country = await prisma.country.create({
    data: { ...data, createdAt: new Date(), updatedAt: new Date() },
  });
  res.json({ ...country, _id: country.id });
};

export const updateCountry = async (req: Request, res: Response) => {
  const data = pickCountryPayload(req.body);
  const country = await prisma.country.update({
    where: { id: req.params.id },
    data: { ...data, updatedAt: new Date() },
  });
  res.json({ ...country, _id: country.id });
};

export const deleteCountry = async (req: Request, res: Response) => {
  await prisma.country.delete({ where: { id: req.params.id } });
  res.json({ success: true });
};
