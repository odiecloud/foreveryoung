import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getCountries = async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  const limit = Number(req.query.limit ?? 100);

  const where: any = {};
  if (status) where.status = status;

  const countries = await prisma.country.findMany({
    where,
    take: Math.min(limit, 200),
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

export const getCountryBySlug = async (req: Request, res: Response) => {
  const country = await prisma.country.findUnique({
    where: { slug: req.params.slug },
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
