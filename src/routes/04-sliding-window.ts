import { Request, Response, Router } from "express";
import slidingWindow from "../04-sliding-window";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  const userId = req.query.userId as string;

  const isAllowed = slidingWindow(userId);

  if (!isAllowed) {
    return res.status(429).send("Rate limit exceeded");
  }

  res.send("Request Allowed");
});



export default router;