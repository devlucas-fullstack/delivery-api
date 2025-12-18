import { Request, Response } from "express";
import prisma from "@/database/prisma";
import { z } from "zod";
import { AppError } from "@/utils/AppError";
import { compare } from "bcrypt";
import { jwtConfig } from "@/configs/jwt";
import { sign } from "jsonwebtoken";

class SessionsController {
  async create(req: Request, res: Response) {
    const bodySchema = z.object({
      email: z.string().email(),
      password: z.string().min(6),
    });

    const { email, password } = bodySchema.parse(req.body);

    const user = await prisma.user.findFirst({ where: { email } });

    if (!user) {
      throw new AppError("Email e/ou senha inválido!", 401);
    }

    const passwordMatched = await compare(password, user.password);

    if (!passwordMatched) {
      throw new AppError("Email e/ou senha inválido!", 401);
    }

    const { secret, expiresIn } = jwtConfig.jwt;
    const token = sign({ role: user.role }, secret, {
      expiresIn,
      subject: String(user.id),
    });

    return res.status(200).json({ token });
  }
}

export { SessionsController };
