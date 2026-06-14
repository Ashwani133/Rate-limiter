import { Router } from "express";

const router = Router();


router.get("/", (req,res)=>{
    res.send("Step 01 in memory counter")
})


export default router;