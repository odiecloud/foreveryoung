import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

const normalizeString = (value: string | undefined) => value?.toLowerCase() ?? "";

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
  const mapped = tours.map(t => ({ ...t, _id: t.id }));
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
  const mapped = tours.map(t => ({ ...t, _id: t.id }));
  res.json(mapped);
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
  const mapped = tours.map(t => ({ ...t, _id: t.id }));
  res.json(mapped);
};

export const getToursByDestinationCountry = async (req: Request, res: Response) => {
  const countryName = normalizeString(req.params.countryName);
  const allTours = await prisma.tour.findMany({
    where: { status: "active" },
    take: 500,
  });
  const filtered = allTours.filter(
    (tour) => normalizeString(tour.destinationCountry) === countryName
  );
  const mapped = filtered.map(t => ({ ...t, _id: t.id }));
  res.json(mapped);
};

export const getToursByDestinationCountries = async (req: Request, res: Response) => {
  const names = req.body.countryNames as string[] | undefined;
  const lowerNames = names?.map(normalizeString) ?? [];
  const allTours = await prisma.tour.findMany({
    where: { status: "active" },
    take: 500,
  });
  const filtered = allTours.filter((tour) =>
    lowerNames.some((name) => normalizeString(tour.destinationCountry).includes(name))
  );
  const mapped = filtered.map(t => ({ ...t, _id: t.id }));
  res.json(mapped);
};

export const getFeaturedTours = async (req: Request, res: Response) => {
  const allTours = await prisma.tour.findMany({
    where: { status: "active" },
    take: 50,
  });

  const featuredTours = allTours.filter((tour) => tour.featured === true).map(t => ({ ...t, _id: t.id }));
  if (featuredTours.length > 0) {
    return res.json(featuredTours.slice(0, 12));
  }

  const fallback = allTours
    .sort((a, b) => (b.popularityScore ?? 0) - (a.popularityScore ?? 0))
    .slice(0, 12)
    .map(t => ({ ...t, _id: t.id }));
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
  const payload = req.body;
  const created = await prisma.tour.create({ data: { ...payload, createdAt: new Date(), updatedAt: new Date() } as any });
  res.json(created);
};

export const updateTour = async (req: Request, res: Response) => {
  const id = req.params.id;
  const payload = req.body;
  const updated = await prisma.tour.update({ where: { id }, data: { ...payload, updatedAt: new Date() } as any });
  res.json(updated);
};

export const deleteTour = async (req: Request, res: Response) => {
  const id = req.params.id;
  await prisma.tour.delete({ where: { id } });
  res.json({ success: true });
};
