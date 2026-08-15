import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

const mapNotification = (notification: any) => ({ ...notification, _id: notification.id });

export const getNotificationsByUser = async (req: Request, res: Response) => {
  const notifications = await prisma.notification.findMany({
    where: { userId: req.params.userId },
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  res.json(notifications.map(mapNotification));
};

export const createNotification = async (req: Request, res: Response) => {
  const { userId, title, message, type } = req.body;

  if (!title || !message) {
    return res.status(400).json({ error: "title and message are required" });
  }

  const notification = await prisma.notification.create({
    data: {
      userId: userId ?? null,
      title,
      message,
      type: type ?? "info",
    },
  });

  res.json(mapNotification(notification));
};
