import { NextFunction, Request, Response } from "express";
import { auth } from "../config/firebase.js";
import { prisma } from "../config/prisma.js";

export const isAuth = async (req: Request, resp: Response, next: NextFunction) => {
    const sessionCookies = req.cookies?.token;
    if (!sessionCookies) {
        return resp.status(400).json({
            message: "Plase login first!",
            success: "false"
        })
    }
    let firebaseUid: string
    try {
        const decodeToken = await auth.verifySessionCookie(sessionCookies);
        console.log(`we print the decodeToken that are given by frontend ${decodeToken}`
        )
        firebaseUid = decodeToken.uid;

    } catch (error) {
        return resp.status(400).json({
            message: "Invalid or expired session. Please login again!",
            success: "false"
        })
    }
    try {
        const user = await prisma.user.findUnique({
            where: {
                firebasedUid: firebaseUid,
            },
            select: {
                id: true,
                firebasedUid: true,
                email: true,
                name:true,
                photoUrl: true,
                role: true,
                tripCoins:true
            }
        })
        if (!user) {
            return resp.status(400).json({
                message: "User not found!",
                success: "false"
            })
        }
        req.user=user; // first we decleai the "req" type then we do that ...
        next();



    } catch (error) {
        return resp.status(500).json({
        message:"Failed to authenticate user!",
        success:"false"
        })

    }
}