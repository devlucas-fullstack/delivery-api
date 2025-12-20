"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/server.ts
var import_express6 = __toESM(require("express"));

// src/utils/AppError.ts
var AppError = class _AppError extends Error {
  statusCode;
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, _AppError.prototype);
  }
};

// src/middlewares/error-handler.ts
var import_zod = require("zod");
function errorHandler(error, req, res, next) {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message
    });
  }
  if (error instanceof import_zod.ZodError) {
    return res.status(400).json({
      message: "Validation error!",
      issues: error.format()
    });
  }
  res.status(500).json({
    status: "error",
    message: error.message || "Erro interno no servidor"
  });
}

// src/server.ts
var import_express_async_errors = require("express-async-errors");

// src/routes/index.ts
var import_express5 = require("express");

// src/routes/users-route.ts
var import_express = require("express");

// src/controllers/users-controller.ts
var import_zod2 = __toESM(require("zod"));
var import_bcrypt = require("bcrypt");

// src/database/prisma.ts
var import_client = require("@prisma/client");
var prisma = new import_client.PrismaClient();
var prisma_default = prisma;

// src/controllers/users-controller.ts
var UsersController = class {
  async create(req, res) {
    const bodySchema = import_zod2.default.object({
      name: import_zod2.default.string().trim().min(2),
      email: import_zod2.default.string().email(),
      password: import_zod2.default.string().min(6),
      role: import_zod2.default.enum(["customer", "sale"]).optional()
    });
    const { name, email, password, role } = bodySchema.parse(req.body);
    const hashedPassword = await (0, import_bcrypt.hash)(password, 8);
    const userWithSameEmail = await prisma_default.user.findFirst({ where: { email } });
    if (userWithSameEmail) {
      throw new AppError("Email already exist!");
    }
    const data = {
      name,
      email,
      password: hashedPassword
    };
    if (role) data.role = role;
    const user = await prisma_default.user.create({ data });
    const { password: _, ...userWithoutPassword } = user;
    res.status(201).json({ userWithoutPassword });
  }
};

// src/routes/users-route.ts
var usersRouter = (0, import_express.Router)();
var usersController = new UsersController();
usersRouter.post("/", usersController.create);
var users_route_default = usersRouter;

// src/routes/sessions-route.ts
var import_express2 = require("express");

// src/controllers/sessions-controller.ts
var import_zod3 = require("zod");
var import_bcrypt2 = require("bcrypt");

// src/configs/jwt.ts
var jwtConfig = {
  jwt: {
    secret: process.env.JWT_SECRET || "default",
    expiresIn: "1d"
  }
};

// src/controllers/sessions-controller.ts
var import_jsonwebtoken = require("jsonwebtoken");
var SessionsController = class {
  async create(req, res) {
    const bodySchema = import_zod3.z.object({
      email: import_zod3.z.string().email(),
      password: import_zod3.z.string().min(6)
    });
    const { email, password } = bodySchema.parse(req.body);
    const user = await prisma_default.user.findFirst({ where: { email } });
    if (!user) {
      throw new AppError("Email e/ou senha inv\xE1lido!", 401);
    }
    const passwordMatched = await (0, import_bcrypt2.compare)(password, user.password);
    if (!passwordMatched) {
      throw new AppError("Email e/ou senha inv\xE1lido!", 401);
    }
    const { secret, expiresIn } = jwtConfig.jwt;
    const token = (0, import_jsonwebtoken.sign)({ role: user.role }, secret, {
      expiresIn,
      subject: String(user.id)
    });
    return res.status(200).json({ token });
  }
};

// src/routes/sessions-route.ts
var sessionsRouter = (0, import_express2.Router)();
var sessionsController = new SessionsController();
sessionsRouter.post("/", sessionsController.create);
var sessions_route_default = sessionsRouter;

// src/routes/deliveries-route.ts
var import_express3 = require("express");

// src/controllers/deliveries-controller.ts
var import_zod4 = require("zod");
var DeliveriesController = class {
  async create(req, res) {
    const bodySchema = import_zod4.z.object({
      user_id: import_zod4.z.string().uuid(),
      description: import_zod4.z.string()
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
    const bodyParams = import_zod4.z.object({
      id: import_zod4.z.string().uuid()
    });
    const bodySchema = import_zod4.z.object({
      status: import_zod4.z.enum(["processing", "shipped", "delivered"])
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

// src/middlewares/auth-middleware.ts
var import_jsonwebtoken2 = require("jsonwebtoken");
function authMiddleware(request, response, next) {
  const authHeader = request.headers.authorization;
  if (!authHeader) {
    throw new AppError("Token n\xE3o informado!", 401);
  }
  const [, token] = authHeader.split(" ");
  try {
    const decoded = (0, import_jsonwebtoken2.verify)(token, jwtConfig.jwt.secret);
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
var deliveriesRouter = (0, import_express3.Router)();
var deliveriesController = new DeliveriesController();
deliveriesRouter.use(authMiddleware);
deliveriesRouter.use(allowRoles("sale"));
deliveriesRouter.post("/", deliveriesController.create);
deliveriesRouter.get("/", deliveriesController.index);
deliveriesRouter.patch("/:id/status", deliveriesController.update);
var deliveries_route_default = deliveriesRouter;

// src/routes/delivery-logs-route.ts
var import_express4 = require("express");

// src/controllers/delivery-logs-controller.ts
var import_zod5 = require("zod");
var DeliveryLogsController = class {
  async create(req, res) {
    const bodySchema = import_zod5.z.object({
      delivery_id: import_zod5.z.string().uuid(),
      description: import_zod5.z.string()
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
    const paramsSchema = import_zod5.z.object({
      delivery_id: import_zod5.z.string().uuid()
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

// src/routes/delivery-logs-route.ts
var deliveryLogsRouter = (0, import_express4.Router)();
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

// src/routes/index.ts
var routes = (0, import_express5.Router)();
routes.use("/users", users_route_default);
routes.use("/sessions", sessions_route_default);
routes.use("/deliveries", deliveries_route_default);
routes.use("/delivery-logs", delivery_logs_route_default);
var routes_default = routes;

// src/server.ts
var import_config = require("dotenv/config");
var app = (0, import_express6.default)();
app.use(import_express6.default.json());
app.use(routes_default);
app.use(errorHandler);
var PORT = process.env.PORT || 3333;
app.listen(3333, () => console.log("Server is running on port 3333"));
