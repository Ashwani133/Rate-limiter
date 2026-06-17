import express, { Request, Response } from "express";
import step01Routes from "./routes/01-in-memory-counter"
import step02Routes from "./routes/02-express-middleware"
import step03Routes from "./routes/03-cleanup-expired-users"
import { cleanup } from "./03-cleanup-expired-users";
import step04Routes from "./routes/04-sliding-window"
const app = express();


app.use("/in-memory", step01Routes);
app.use("/express-middleware", step02Routes)
app.use("/cleanup", step03Routes)
app.use("/sliding-window", step04Routes);

//start clean up service for step 03
// setInterval(cleanup, 10000)

app.get("", (req: Request, res: Response) => {
  res.send("Rate Limiter Learning!!!!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
