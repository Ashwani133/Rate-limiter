import { Request, Response, NextFunction } from "express";

type userData = {
  count: number;
  startTime: number;
};

const TIME_WINDOW = 10 * 1000;
const MAX_REQUEST = 5;

const requestStore: Record<string, userData> = {};

export function rateLimiter(req: Request, res: Response, next: NextFunction): void {
  const userId = req.ip || "unknown";
  const currentTime = Date.now();
  if (!requestStore[userId]) {
    requestStore[userId] = {
      count: 1,
      startTime: currentTime,
    };
    next();
    return;
  }

  const currentUserData = requestStore[userId];
  if (currentTime - currentUserData.startTime > TIME_WINDOW) {
    requestStore[userId] = {
      count: 1,
      startTime: currentTime,
    };
    next();
    return;
  }

  if(currentUserData.count >= MAX_REQUEST){
    res.status(429).json({
        message:"Too many requests"
    })
    return;
  };

  requestStore[userId].count++;
  next();
}
