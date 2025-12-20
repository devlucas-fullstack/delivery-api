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

// src/middlewares/allow-roles.ts
var allow_roles_exports = {};
__export(allow_roles_exports, {
  allowRoles: () => allowRoles
});
module.exports = __toCommonJS(allow_roles_exports);

// src/utils/AppError.ts
var AppError = class _AppError extends Error {
  statusCode;
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, _AppError.prototype);
  }
};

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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  allowRoles
});
