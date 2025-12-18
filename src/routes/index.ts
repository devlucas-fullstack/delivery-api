import { Router } from "express";
import usersRouter from "./users-route";
import sessionsRouter from "./sessions-route";
import deliveriesRouter from "./deliveries-route";
import deliveryLogsRouter from "./delivery-logs-route";

const routes = Router();

routes.use("/users", usersRouter);
routes.use("/sessions", sessionsRouter);
routes.use("/deliveries", deliveriesRouter);
routes.use("/delivery-logs", deliveryLogsRouter);

export default routes;
