import express from "express"
import { getCurrentUser, googleAuth, logOut } from "../controllers/auth.controller.js";
import { isAuth } from "../middleware/isAuth.js";

const authRouter=express.Router();

authRouter.post("/google",googleAuth);
authRouter.get("/logout",isAuth,logOut)
authRouter.get("/user",isAuth,getCurrentUser)


export default authRouter;