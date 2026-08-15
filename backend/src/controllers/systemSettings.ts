import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

const RECOMMENDED_KEY = "recommended_tour";

export const getRecommendedTour = async (req: Request, res: Response) => {
  const setting = await prisma.systemSetting.findUnique({ where: { settingKey: RECOMMENDED_KEY } });
  res.json({ tourId: setting?.settingValue ?? null });
};

export const setRecommendedTour = async (req: Request, res: Response) => {
  let { tourId } = req.body as { tourId?: string | null };
  // Tolerate the frontend passing { tourId: { tourId: '...' } }
  if (tourId && typeof tourId === "object") {
    tourId = (tourId as any).tourId ?? null;
  }
  if (tourId === undefined) return res.status(400).json({ error: "tourId required" });

  const upsert = await prisma.systemSetting.upsert({
    where: { settingKey: RECOMMENDED_KEY },
    update: { settingValue: tourId, updatedAt: new Date() },
    create: { settingKey: RECOMMENDED_KEY, settingValue: tourId, settingType: "string", updatedAt: new Date() },
  });

  res.json({ tourId: upsert.settingValue });
};
