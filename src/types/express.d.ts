import { Role } from "../generated/prisma/enums.ts"

declare global{
    namespace Express{
         interface Request{
            user?:{
                id: String,
                firebasedUid: String,
                email: String,
                name:String | null,
                photoUrl: String | null,
                role: Role // ye role primsa se aayega ...
                tripCoins:number
            }
         }
    }
}

export {}