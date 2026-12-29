import { cert, initializeApp, ServiceAccount } from "firebase-admin";
import "dotenv/config"
import { getAuth } from "firebase-admin/auth";

const serviceAccount:ServiceAccount={
    projectId:process.env.FIREBASE_PROJECT_ID,
    clientEmail:process.env.FIREBASE_CLIENT_EMAIL,
    privateKey:process.env.FIREBASE_PRIVATE_KEY
    ?.replace(/^["']|["']$/g,"")
    .replace(/\\n/g,"\n"),
}

const app=initializeApp({
    // In this we initialize app , 
    // with the help of serviceAccount
    credential:cert(serviceAccount)
})

export const auth=getAuth(app)// isme frontend se fairebase id send krenga , jiske help se user ka name and phote get kr payenge
