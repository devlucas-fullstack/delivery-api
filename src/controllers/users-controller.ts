import { Request, Response } from "express";
import z from "zod";
import { hash } from "bcrypt";
import prisma from "@/database/prisma";
import { AppError } from "@/utils/AppError";

class UsersController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      name: z.string().trim().min(2),
      email: z.string().email(),
      password: z.string().min(6),
      role: z.enum(["customer", "sale"]).optional(),
    });

    const { name, email, password, role } = bodySchema.parse(req.body);

    const hashedPassword = await hash(password, 8);

    const userWithSameEmail = await prisma.user.findFirst({ where: { email } });

    if (userWithSameEmail) {
      throw new AppError("Email already exist!");
    }

    const data: any = {
      name,
      email,
      password: hashedPassword,
    };

    if (role) data.role = role;

    const user = await prisma.user.create({ data });

    const { password: _, ...userWithoutPassword } = user;

    res.status(201).json({ userWithoutPassword });
  }
}

export { UsersController };
