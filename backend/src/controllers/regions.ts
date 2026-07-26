import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getRegions = async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  const limit = Number(req.query.limit ?? 50);

  const where: any = {};
  if (status) where.status = status;

  const regions = await prisma.region.findMany({
    where,
    take: Math.min(limit, 200),
    orderBy: {
      name: "asc",
    },
  });

  const mapped = regions.map((region) => ({ ...region, _id: region.id }));
  res.json(mapped);
};

export const getRegionById = async (req: Request, res: Response) => {
  const region = await prisma.region.findUnique({
    where: { id: req.params.id },
  });
  if (!region) return res.status(404).json({ error: "Region not found" });
  res.json({ ...region, _id: region.id });
};

export const getRegionBySlug = async (req: Request, res: Response) => {
  const region = await prisma.region.findUnique({
    where: { slug: req.params.slug },
  });
  res.json(region ? { ...region, _id: region.id } : null);
};

export const getFeaturedRegions = async (req: Request, res: Response) => {
  const regions = await prisma.region.findMany({
    where: {
      featured: true,
      status: "active",
    },
    take: 10,
    orderBy: {
      name: "asc",
    },
  });
  const mapped = regions.map((region) => ({ ...region, _id: region.id }));
  res.json(mapped);
};

export const getRegionWithCountries = async (req: Request, res: Response) => {
  const region = await prisma.region.findUnique({
    where: { id: req.params.id },
  });
  if (!region) return res.status(404).json({ error: "Region not found" });

  const countries = await prisma.country.findMany({
    where: {
      regionId: region.id,
      status: "active",
    },
    orderBy: {
      name: "asc",
    },
  });

  const mappedCountries = countries.map((country) => ({ ...country, _id: country.id }));
  res.json({ ...region, _id: region.id, countries: mappedCountries });
};

export const getRegionsWithCountries = async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  const where: any = {};
  if (status) where.status = status;

  const regions = await prisma.region.findMany({
    where,
    take: 50,
    orderBy: {
      name: "asc",
    },
  });

  const countries = await prisma.country.findMany({
    where: { status: "active" },
    orderBy: { name: "asc" },
  });

  const payload = regions.map((region) => ({
    ...region,
    _id: region.id,
    countries: countries
      .filter((country) => country.regionId === region.id)
      .slice(0, 10)
      .map((country) => ({ ...country, _id: country.id })),
  }));

  res.json(payload);
};
