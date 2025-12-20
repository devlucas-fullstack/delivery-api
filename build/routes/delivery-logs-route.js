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

// src/routes/delivery-logs-route.ts
var delivery_logs_route_exports = {};
__export(delivery_logs_route_exports, {
  default: () => delivery_logs_route_default
});
module.exports = __toCommonJS(delivery_logs_route_exports);
var import_express = require("express");

// src/utils/AppError.ts
var AppError = class _AppError extends Error {
  statusCode;
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, _AppError.prototype);
  }
};

// src/database/prisma.ts
var import_client = require("@prisma/client");
var prisma = new import_client.PrismaClient();
var prisma_default = prisma;

// src/controllers/delivery-logs-controller.ts
var import_zod = require("zod");
var DeliveryLogsController = class {
  async create(req, res) {
    const bodySchema = import_zod.z.object({
      delivery_id: import_zod.z.string().uuid(),
      description: import_zod.z.string()
    });
    const { delivery_id, description } = bodySchema.parse(req.body);
    const delivery = await prisma_default.delivery.findUnique({
      where: {
        id: delivery_id
      }
    });
    if (delivery?.status === "delivered") {
      throw new AppError("Pedido j\xE1 foi entregue!");
    }
    if (!delivery) {
      throw new AppError("Entrega n\xE3o exite!", 404);
    }
    if (delivery.status === "processing") {
      throw new AppError("Seu pedido ainda est\xE1 processando!");
    }
    await prisma_default.deliveryLog.create({
      data: {
        deliveryId: delivery_id,
        description
      }
    });
    res.status(201).json();
  }
  async show(req, res) {
    const paramsSchema = import_zod.z.object({
      delivery_id: import_zod.z.string().uuid()
    });
    const { delivery_id } = paramsSchema.parse(req.params);
    const delivery = await prisma_default.delivery.findUnique({
      where: { id: delivery_id },
      include: {
        user: true,
        logs: true
      }
    });
    if (!delivery) {
      throw new AppError("Entrega n\xE3o encontrada!", 404);
    }
    if (req.user.role === "customer" && req.user.id !== delivery.userId) {
      throw new AppError(
        "O usu\xE1rio s\xF3 pode visualizar os pr\xF3prios pedidos!",
        403
      );
    }
    return res.json(delivery);
  }
};

// src/configs/jwt.ts
var jwtConfig = {
  jwt: {
    secret: process.env.JWT_SECRET || "default",
    expiresIn: "1d"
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

// src/routes/delivery-logs-route.ts
var deliveryLogsRouter = (0, import_express.Router)();
var deliveryLogsController = new DeliveryLogsController();
deliveryLogsRouter.post(
  "/",
  authMiddleware,
  allowRoles("sale"),
  deliveryLogsController.create
);
deliveryLogsRouter.get(
  "/:delivery_id/show",
  authMiddleware,
  allowRoles("sale", "customer"),
  deliveryLogsController.show
);
var delivery_logs_route_default = deliveryLogsRouter;
