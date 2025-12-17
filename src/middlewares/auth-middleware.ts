import { jwtConfig } from "@/configs/jwt";
import { AppError } from "@/utils/AppError";
import { verify } from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

function authMiddleware(
  request: Request,
  response: Response,
  next: NextFunction
) {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    throw new AppError("Token não informado!", 401);
  }

  const [, token] = authHeader.split(" ");

  try {
    const decoded = verify(token, jwtConfig.jwt.secret);

    request.user = decoded;

    return next();
  } catch (error) {
    throw new AppError("Token inválido ou expirado!", 401);
  }
}

export { authMiddleware };
