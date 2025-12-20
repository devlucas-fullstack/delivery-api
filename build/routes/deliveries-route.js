"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/routes/deliveries-route.ts
var deliveries_route_exports = {};
__export(deliveries_route_exports, {
  default: () => deliveries_route_default
});
module.exports = __toCommonJS(deliveries_route_exports);
var import_express = require("express");

// src/database/prisma.ts
var import_client = require("@prisma/client");
var prisma = new import_client.PrismaClient();
var prisma_default = prisma;

// src/controllers/deliveries-controller.ts
var import_zod = require("zod");
var DeliveriesController = class {
  async create(req, res) {
    const bodySchema = import_zod.z.object({
      user_id: import_zod.z.string().uuid(),
      description: import_zod.z.string()
    });
    const { user_id, description } = bodySchema.parse(req.body);
    await prisma_default.delivery.create({
      data: {
        userId: user_id,
        description
      }
    });
    return res.status(201).json();
  }
  async index(req, res) {
    const deliveries = await prisma_default.delivery.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      }
    });
    return res.json(deliveries);
  }
  async update(req, res) {
    const bodyParams = import_zod.z.object({
      id: import_zod.z.string().uuid()
    });
    const bodySchema = import_zod.z.object({
      status: import_zod.z.enum(["processing", "shipped", "delivered"])
    });
    const { id } = bodyParams.parse(req.params);
    const { status } = bodySchema.parse(req.body);
    await prisma_default.delivery.update({
      data: {
        status
      },
      where: {
        id
      }
    });
    await prisma_default.deliveryLog.create({
      data: {
        deliveryId: id,
        description: status
      }
    });
    return res.json();
  }
};

// src/configs/jwt.ts
var jwtConfig = {
  jwt: {
    secret: process.env.JWT_SECRET || "default",
    expiresIn: "1d"
  }
};

// src/utils/AppError.ts
var AppError = class _AppError extends Error {
  statusCode;
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, _AppError.prototype);
  }
};

// src/middlewares/auth-middleware.ts
var import_jsonwebtoken = require("jsonwebtoken");
function authMiddleware(request, response, next) {
  const authHeader = request.headers.authorization;
  if (!authHeader) {
    throw new AppError("Token n\xE3o informado!", 401);
  }
  const [, token] = authHeader.split(" ");
  try {
    const decoded = (0, import_jsonwebtoken.verify)(token, jwtConfig.jwt.secret);
    request.user = {
      id: decoded.sub,
      role: decoded.role
    };
    return next();
  } catch (error) {
    throw new AppError("Token inv\xE1lido ou expirado!", 401);
  }
}

// src/middlewares/allow-roles.ts
function allowRoles(...roles) {
  return (req, res, next) => {
    const user = req.user;
    if (!user) {
      throw new AppError("Usu\xE1rio n\xE3o autenticado!", 401);
    }
    if (!roles.includes(user.role)) {
      throw new AppError("Acesso n\xE3o permitido!", 403);
    }
    return next();
  };
}

// src/routes/deliveries-route.ts
var deliveriesRouter = (0, import_express.Router)();
var deliveriesController = new DeliveriesController();
deliveriesRouter.use(authMiddleware);
deliveriesRouter.use(allowRoles("sale"));
deliveriesRouter.post("/", deliveriesController.create);
deliveriesRouter.get("/", deliveriesController.index);
deliveriesRouter.patch("/:id/status", deliveriesController.update);
var deliveries_route_default = deliveriesRouter;
