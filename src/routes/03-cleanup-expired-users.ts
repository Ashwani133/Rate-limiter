import { Request, Response, Router } from "express";
import { rateLimiter, cleanup } from "../03-cleanup-expired-users";

const router = Router();

router.get("/", rateLimiter, (req: Request, res: Response) => {
  res.send("Request allowed");
});

export default router;
