import { Request, Response } from "express";

class DeliveriesController {
  create(req: Request, res: Response) {
    return res.status(201).json({ message: "ok" });
  }
}

export { DeliveriesController };
