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

// src/routes/sessions-route.ts
var sessions_route_exports = {};
__export(sessions_route_exports, {
  default: () => sessions_route_default
});
module.exports = __toCommonJS(sessions_route_exports);
var import_express = require("express");

// src/database/prisma.ts
var import_client = require("@prisma/client");
var prisma = new import_client.PrismaClient();
var prisma_default = prisma;

// src/controllers/sessions-controller.ts
var import_zod = require("zod");

// src/utils/AppError.ts
var AppError = class _AppError extends Error {
  statusCode;
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, _AppError.prototype);
  }
};

// src/controllers/sessions-controller.ts
var import_bcrypt = require("bcrypt");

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
    const bodySchema = import_zod.z.object({
      email: import_zod.z.string().email(),
      password: import_zod.z.string().min(6)
    });
    const { email, password } = bodySchema.parse(req.body);
    const user = await prisma_default.user.findFirst({ where: { email } });
    if (!user) {
      throw new AppError("Email e/ou senha inv\xE1lido!", 401);
    }
    const passwordMatched = await (0, import_bcrypt.compare)(password, user.password);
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
var sessionsRouter = (0, import_express.Router)();
var sessionsController = new SessionsController();
sessionsRouter.post("/", sessionsController.create);
var sessions_route_default = sessionsRouter;
