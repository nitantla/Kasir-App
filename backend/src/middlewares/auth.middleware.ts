import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const token = req.headers.authorization?.split(" ")[1];
  const secret = process.env.JWT_SECRET!;

  try {
    const payload = jwt.verify(token ?? "", secret) as { userId: number };
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
    });
    if (!user || !user.isActive) throw new Error("inactive");
    res.locals.user = { id: user.id, name: user.name, role: user.role };
  } catch {
    return res.status(401).json({ message: "Unauthorized" });
  }

  next();
}

export function requireRole(role: "ADMIN" | "KASIR") {
  return (req: Request, res: Response, next: NextFunction) => {
    if (res.locals.user.role !== role) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
}
