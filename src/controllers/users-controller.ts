import { Request, Response } from "express";

class UsersController {
  create(req: Request, res: Response) {
    res.status(201).json();
  }
}

export { UsersController };
