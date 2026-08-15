import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

const mapMessage = (message: any) => ({ ...message, _id: message.id });

export const getContactMessages = async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  const messages = await prisma.contactMessage.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    take: 500,
  });
  res.json(messages.map(mapMessage));
};

export const createContactMessage = async (req: Request, res: Response) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "name, email and message are required" });
  }

  const created = await prisma.contactMessage.create({
    data: {
      name,
      email,
      phone: phone ?? null,
      subject: subject ?? null,
      message,
      status: "new",
      isRead: false,
    },
  });

  res.json(mapMessage(created));
};

export const updateContactMessage = async (req: Request, res: Response) => {
  const { isRead, status, readBy } = req.body;

  const updated = await prisma.contactMessage.update({
    where: { id: req.params.id },
    data: {
      isRead: isRead !== undefined ? Boolean(isRead) : undefined,
      status: status ?? undefined,
      readBy: readBy ?? undefined,
      readAt: isRead ? new Date() : undefined,
    },
  });

  res.json(mapMessage(updated));
};
