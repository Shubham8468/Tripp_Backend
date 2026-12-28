import express,{Request,Response} from "express"
import "dotenv/config"

const app=express();

const PORT=process.env.PORT || 5000
app.get("/", async (req : Request,resp :Response)=>{
    return resp.json(`Server is running`)
      
})


app.listen(PORT,()=>{
    console.log(`Server runnign on http://localhost:${PORT}`)
})