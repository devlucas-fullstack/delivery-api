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

// src/middlewares/auth-middleware.ts
var auth_middleware_exports = {};
__export(auth_middleware_exports, {
  authMiddleware: () => authMiddleware
});
module.exports = __toCommonJS(auth_middleware_exports);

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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  authMiddleware
});
