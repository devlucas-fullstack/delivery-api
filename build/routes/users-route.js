"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/routes/users-route.ts
var users_route_exports = {};
__export(users_route_exports, {
  default: () => users_route_default
});
module.exports = __toCommonJS(users_route_exports);
var import_express = require("express");

// src/controllers/users-controller.ts
var import_zod = __toESM(require("zod"));
var import_bcrypt = require("bcrypt");

// src/database/prisma.ts
var import_client = require("@prisma/client");
var prisma = new import_client.PrismaClient();
var prisma_default = prisma;

// src/utils/AppError.ts
var AppError = class _AppError extends Error {
  statusCode;
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, _AppError.prototype);
  }
};

// src/controllers/users-controller.ts
var UsersController = class {
  async create(req, res) {
    const bodySchema = import_zod.default.object({
      name: import_zod.default.string().trim().min(2),
      email: import_zod.default.string().email(),
      password: import_zod.default.string().min(6),
      role: import_zod.default.enum(["customer", "sale"]).optional()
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
