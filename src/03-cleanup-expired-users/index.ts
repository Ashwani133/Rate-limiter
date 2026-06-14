import { Request, Response, NextFunction } from "express";
import { logEvent } from "../logger";

type userData = {
  count: number;
  startTime: number;
};

const TIME_WINDOW = 10 * 1000;
const MAX_REQUEST = 5;
const cleanUpTime = 10 * 1000;

const requestStore: Record<string, userData> = {};

export function rateLimiter(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const userId = (req.query.userId as string) || "unknown";
  const currentTime = Date.now();

  console.log("\n" + "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log(`📨 Incoming Request`);
  console.log(`👤 User      : ${userId}`);
  console.log(`🛣️  Route     : ${req.method} ${req.originalUrl}`);
  console.log(`🕒 Time       : ${new Date().toLocaleTimeString()}`);

  if (!requestStore[userId]) {
    requestStore[userId] = {
      count: 1,
      startTime: currentTime,
    };

    logEvent(
      "NEW",
      `User=${userId} | Count=1/${MAX_REQUEST} | New window started`
    );
    next();
    return;
  }

  const currentUserData = requestStore[userId];
  if (currentTime - currentUserData.startTime > TIME_WINDOW) {
    requestStore[userId] = {
      count: 1,
      startTime: currentTime,
    };

    logEvent(
      "RESET",
      `User=${userId} | Previous window expired | Count reset to 1`
    );

    next();
    return;
  }

  if (currentUserData.count >= MAX_REQUEST) {
    logEvent(
      "BLOCK",
      `User=${userId} | Count=${currentUserData.count}/${MAX_REQUEST} | Request denied`
    );

    res.status(429).json({
      message: "Too many requests",
    });
    return;
  }

  requestStore[userId].count++;
  console.log(`User=${userId} | Count=${requestStore[userId].count}/${MAX_REQUEST}`);
  next();
}

export function cleanup(req: Request, res: Response, next: NextFunction) {
  for (const userId in requestStore) {
    const data = requestStore[userId];
    if (!data) return;
    const time = data.startTime;
    const currentTime = Date.now();
    if (currentTime - time > cleanUpTime) {
      logEvent(
        "CLEANUP",
        `Removing ${userId} from memory (inactive for ${
          (currentTime - data.startTime) / 1000
        }s)`
      );
      delete requestStore[userId];
    }
  }
}
