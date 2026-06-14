import { Router, Request, Response } from "express";
import { rateLimiter } from "../02-express-middleware/middlewares/middleware";

const router = Router();

router.get("/", rateLimiter, (req: Request, res: Response) => {
  res.send("Request Allowed.");
});

export default router;
