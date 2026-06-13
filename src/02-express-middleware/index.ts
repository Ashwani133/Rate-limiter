import express, { Request, Response } from "express";
import { rateLimiter } from "./middlewares/middleware";

const app = express();

// app.use(rateLimiter)

app.get("/", (req:Request, res: Response) => {
  res.send("get express middleware....");
});

app.get("/rate-limit", rateLimiter, (req:Request, res:Response)=>{
    res.send("Request Allowed.")
})

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
