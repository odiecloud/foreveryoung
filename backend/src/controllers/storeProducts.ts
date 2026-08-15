import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

const mapProduct = (product: any) => ({ ...product, _id: product.id });

export const getStoreProducts = async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  const products = await prisma.storeProduct.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    take: 500,
  });
  res.json(products.map(mapProduct));
};

// The StoreProduct model has no isFeatured/isOnSale columns yet — return empty
// lists so the public shop renders cleanly instead of erroring.
export const getFeaturedStoreProducts = async (_req: Request, res: Response) => {
  res.json([]);
};

export const getStoreProductsOnSale = async (_req: Request, res: Response) => {
  res.json([]);
};

export const createStoreProduct = async (req: Request, res: Response) => {
  const { name, sku, slug, description, price, status } = req.body;

  if (!name || price === undefined || price === null) {
    return res.status(400).json({ error: "name and price are required" });
  }

  const product = await prisma.storeProduct.create({
    data: {
      name,
      sku: sku ?? slug ?? null,
      description: description ?? null,
      price: Number(price),
      status: status ?? "active",
    },
  });

  res.json(mapProduct(product));
};

export const updateStoreProduct = async (req: Request, res: Response) => {
  const { name, sku, slug, description, price, status } = req.body;

  const data: any = { updatedAt: new Date() };
  if (name !== undefined) data.name = name;
  if (sku !== undefined || slug !== undefined) data.sku = sku ?? slug;
  if (description !== undefined) data.description = description;
  if (price !== undefined) data.price = Number(price);
  if (status !== undefined) data.status = status;

  const product = await prisma.storeProduct.update({
    where: { id: req.params.id },
    data,
  });

  res.json(mapProduct(product));
};

export const deleteStoreProduct = async (req: Request, res: Response) => {
  await prisma.storeProduct.delete({ where: { id: req.params.id } });
  res.json({ success: true });
};
