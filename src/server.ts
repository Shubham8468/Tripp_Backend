import express,{Request,Response} from "express"
import "dotenv/config"
import cookieParser from "cookie-parser"

import { connectDb } from "./config/prisma.js";
import authRouter from "./routes/auth.route.js";
import cors from "cors"
const app=express();
app.use(
    cors({
        origin:process.env.FRONTEND_URL,
        credentials:true
    })
)

app.use(express.json())
app.use(cookieParser())


const PORT=process.env.PORT || 5000
app.get("/health", async (req : Request,resp :Response)=>{
    return resp.json(`Server is running`)
      
})

app.use("/api/auth",authRouter)


app.listen(PORT,()=>{
    console.log(`Server runnign on http://localhost:${PORT}`)
    connectDb()
})