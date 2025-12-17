import { Router } from "express";
import { DeliveriesController } from "@/controllers/deliveries-controller";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { allowRoles } from "@/middlewares/allow-roles";

const deliveriesRouter = Router();
const deliveriesController = new DeliveriesController();

deliveriesRouter.use(authMiddleware);
deliveriesRouter.use(allowRoles("sale"));
deliveriesRouter.post("/", deliveriesController.create);

export default deliveriesRouter;
