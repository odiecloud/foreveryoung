import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

const mapLead = (lead: any) => ({ ...lead, _id: lead.id });

export const getSubscriptionLeads = async (_req: Request, res: Response) => {
  const leads = await prisma.subscriptionLead.findMany({
    orderBy: { createdAt: "desc" },
    take: 500,
  });
  res.json(leads.map(mapLead));
};

export const createSubscriptionLead = async (req: Request, res: Response) => {
  const { name, email, whatsapp, country, host, tourId } = req.body;

  if (!name || !email || !country) {
    return res.status(400).json({ error: "name, email and country are required" });
  }

  const lead = await prisma.subscriptionLead.create({
    data: {
      name,
      email,
      whatsapp: whatsapp ?? null,
      country,
      host: host ?? null,
      tourId: tourId ?? null,
    },
  });

  res.json(mapLead(lead));
};
