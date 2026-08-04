import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { prisma } from "../lib/prisma";

// Verify pbkdf2 hashes produced by the old Python/Werkzeug backend
// Format: pbkdf2:<base64-salt>:<base64-hash>  (legacy Werkzeug simple format)
// Format: pbkdf2:<method>$<iterations>$<salt>$<hash>  (Werkzeug modern format)
const verifyPbkdf2 = (password: string, stored: string): boolean => {
  try {
    const withoutPrefix = stored.replace(/^pbkdf2:/, '');
    const parts = withoutPrefix.split(':');
    // Legacy format: <base64-salt>:<base64-hash>
    if (parts.length === 2) {
      const salt = Buffer.from(parts[0], 'base64');
      const storedHash = Buffer.from(parts[1], 'base64');
      const derived = crypto.pbkdf2Sync(password, salt, 260000, storedHash.length, 'sha256');
      return crypto.timingSafeEqual(derived, storedHash);
    }
    // Modern format: <method>$<iterations>$<salt>$<hash>
    if (parts[0].includes('$')) {
      const [method, iterStr, salt, storedHash] = parts[0].split('$');
      const iterations = parseInt(iterStr, 10);
      const derived = crypto.pbkdf2Sync(password, salt, iterations, 32, method || 'sha256');
      return derived.toString('hex') === storedHash;
    }
    return false;
  } catch {
    return false;
  }
};

const getJwtSecret = () => process.env.JWT_SECRET || "your-secret-key";

const sanitizeUser = (user: any) => {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};

export const getUsers = async (req: Request, res: Response) => {
  const role = req.query.role as string | undefined;
  const status = req.query.status as string | undefined;

  const users = await prisma.user.findMany({
    where: {
      role: role || undefined,
      status: status || undefined,
    },
    take: 500,
    orderBy: {
      email: "asc",
    },
  });

  res.json(users.map(sanitizeUser));
};

export const getUserById = async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.params.id },
  });
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
};

export const getUserByEmail = async (req: Request, res: Response) => {
  const user = await prisma.user.findFirst({
    where: { email: req.params.email },
  });
  res.json(sanitizeUser(user));
};

export const registerUser = async (req: Request, res: Response) => {
  const { email, password, firstName, lastName, role, country, phone, city } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(409).json({ error: "Email already registered" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const createdAt = new Date();

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role: role || "user",
      country,
      phone,
      city,
      status: "active",
      createdAt,
      updatedAt: createdAt,
    },
  });

  const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, getJwtSecret(), {
    expiresIn: "7d",
  });

  res.json({ token, user: sanitizeUser(user) });
};

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.password) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  let isValid = false;
  if (user.password.startsWith('pbkdf2:')) {
    isValid = verifyPbkdf2(password, user.password);
    if (isValid) {
      // Migrate to bcrypt on successful login
      const newHash = await bcrypt.hash(password, 10);
      await prisma.user.update({ where: { id: user.id }, data: { password: newHash } });
    }
  } else {
    isValid = await bcrypt.compare(password, user.password);
  }

  if (!isValid) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, getJwtSecret(), {
    expiresIn: "7d",
  });

  res.json({ token, user: sanitizeUser(user) });
};
