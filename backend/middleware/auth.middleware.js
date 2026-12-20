import {verifyJwtToken} from "../services/jwt.js"
import User from "../models/User.js"
import { errorHandler } from "../middleware.js"


//check login or not (has token or not)
export const protect = async (req , res , next) => {
    const token = req.headers.authorization && req.headers.authorization.startsWith("Bearer") && req.headers.authorization.split("Bearer ")[1]
    if (!token) {
        return errorHandler(401 , "UnAuthorize Access" , res)
    }
    try {
        const decode = verifyJwtToken(token)
        const {email} = decode || {}
        const user = await User.findOne({email})
        if (!user) {
            return errorHandler(401 , "Unauthorized access" , res)
        }
        console.log("User is in protect middleware : ",user)
        req.user = user
        next()
    } catch (error) {
        console.log("Error is in protectedMiddleware : ",error)
    }
}

//check admin or not
export const admin = async (req , res , next) => {
    if (req.user.role && req.user.role == 'admin') {
        next()
    }
    else {
        return errorHandler(403 , "Forbidden , Only admin can accesss" , res)
    }
}