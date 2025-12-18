import { Router } from "express";
import { DeliveryLogsController } from "@/controllers/delivery-logs-controller";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { allowRoles } from "@/middlewares/allow-roles";

const deliveryLogsRouter = Router();
const deliveryLogsController = new DeliveryLogsController();

deliveryLogsRouter.post(
  "/",
  authMiddleware,
  allowRoles("sale"),
  deliveryLogsController.create
);

export default deliveryLogsRouter;
