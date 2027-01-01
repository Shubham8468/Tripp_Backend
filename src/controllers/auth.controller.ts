import { CookieOptions, Request, Response } from "express"
import { auth } from "../config/firebase.js";
import { prisma } from "../config/prisma.js";
import "dotenv/config"

interface googleAuthBody {
    firebaseToken: String
}

const cookieOption: CookieOptions = {
    httpOnly: true,
    secure: process.env.SECURE === "true",
    sameSite: process.env.SAME_SITE === "strict" ? "strict" : "none",
    // devpoment = strict , otherwise none
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7d
    path: "/"
}


export const googleAuth = async (req: Request<{}, {}, googleAuthBody>, resp: Response) => { // isme hm tisre pe isliye kiya hai 
    //Becouse jo request hai vo tisre pe milti hai.
    try {
        const { firebaseToken } = req.body;
        if (!firebaseToken || typeof firebaseToken != "string") {
            return resp.status(400).json(
                {
                    success: false,
                    message: "FireBase Token required!"
                }
            )
        }
        // Fist we decode the "firebaseToken" and get all details in that ...
        const decodedToken = await auth.verifyIdToken(firebaseToken, true)
        const { // here we get all details ...
            uid: firebaseUid,
            email,
            name,
            picture,
            email_verified // this is true or false value ...
        } = decodedToken
        if (!email || !email_verified) {
            return resp.status(400).json({
                success: false,
                message: "Verified email is required!"
            })
        }
        const user = await prisma.user.upsert({
            where: {
                firebasedUid: firebaseUid,
            },
            update: {
                email,
                name: name || null,
                photoUrl: picture || null
            },
            create: {
                firebasedUid: firebaseUid,
                email,
                name: name || null,
                photoUrl: picture || null
            }
        })

        const cookieSession = await auth.createSessionCookie(firebaseToken, {
            expiresIn: cookieOption.maxAge!,
        })

        return resp.cookie("token", cookieSession, cookieOption).status(200).json({
            success: true,
            message: "Google login successfull",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                photoUrl: user.photoUrl,
                role: user.role,
                tripCoins: user.tripCoins
            }
        })

    } catch (error) {
        return resp.status(400).json(
            {
                success: false,
                message: "Google authontication faild!"
            }
        )

    }
}

export const logOut = async (req: Request, resp: Response) => {
    return resp.clearCookie("token", cookieOption).status(200).json({
        message: "Logged out successfully!",
        success: true
    })
}



export const getCurrentUser = async (req: Request, resp: Response) => {
    try {
        if (!req.user) {
            return resp.status(400).json({
                message: "Unauthorized",
                success: false
            })
        }
        const {
            id,
            name,
            photoUrl,
            role,
            tripCoins,
            email
        } = req.user;

        return resp.status(200).json({
            success: true,

            user: {
                id,
                name,
                photoUrl,
                role,
                tripCoins,
                email
            },

            message: "User get Successfully."
        })
    } catch (error) {
        return resp.status(400).json({
            message:"User not Found!",
            success:false
        })

    }


}