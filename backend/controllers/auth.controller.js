import {errorHandler} from "../middleware.js"
import User from "../models/User.js"
import Otp from "../models/Otp.js"
import {createJwtToken} from "../services/jwt.js"
import bcrypt from "bcryptjs"
import {sendOtpEmail} from "../config/email.0tp.send.js"


//sign up controller
export const signUpController = async (req , res) => {
    try {
        const {userName : name, email , password , roles = "user" , isVerified = false} = req.body || {}
        if (!name || !email || !password) {
            return errorHandler(400 , "all fields are required" , res)
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        const existingUser = await User.findOne({email})
        if (existingUser) {
            return errorHandler(401 , "User already exist" , res)
        }
        await User.create({name , email , password : hashedPassword , roles , isVerified})

        //otp flow
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        console.log("Otp is created : ",otp)
        await Otp.create({email , otp , action : "account_verification"})
        await sendOtpEmail(email , otp)
        let token = createJwtToken(email , userName , roles)
        res.json({
            status : 200 , 
            message : "Signup successfully",
            data : {
                email : email,
                token,
                otp
            }
        })
    } catch (error) {
        console.error("error while sign up user : ", error)
        return errorHandler(500 , "server issue" , res)
    }
}

//login controller
export const loginUserController = async (req , res) => {
    const {email , password , roles = "user"} = req?.body || {}
    if (!email || !password) {
        return errorHandler(401 , "Invalid Credentials" , res)
    }
    try {
        //check user is in db or not
        const user = await User.findOne({email})
        const {name , password : current_password , isVerified} = user
        const decryptPassword = await bcrypt.compare(password , current_password)
        if (!user || !decryptPassword) {
            return errorHandler(404 , "Invalid" , res)
        }

        // check verified or not
        if (!isVerified && user.role == "user") {
            const otp = Math.floor(100000 + Math.random() * 900000).toString()
            await Otp.deleteMany({email , action : "account_verification"})
            await Otp.create({email , otp , action : "account_verification"})
            await sendOtpEmail(email , otp)
            return res.json({
                status : 400,
                error : "Account not verified , Otp will send to yout email to verify account"
            })
        }
        let token = createJwtToken(email , name , roles)
        return res.json({
            status : 200,
            message : "Login successfull",
            id : user._id,
            email,
            token
        })
    } catch (error) {
        console.error("Error is in loginUserController : ",error)
        return errorHandler(500 , "Internal Server Error" , res)
    }
}

//verify otp
export const verifyOtp = async (req , res) => {
    const {email , otp} = req.body || {}
    if (!email || !otp) {
        return errorHandler(401 , "Invalid otp" , res)
    }
    try {
        const otpRecord = await Otp.findOne({email , otp , action : 'account_verification'})
        if (!otpRecord) {
            return errorHandler(401 , "No data is found" , res)
        }
        const user = await User.findOneAndUpdate({email} , {isVerified : true})
        await Otp.deleteMany({email , action : 'account_verification'})
        res.json({
            status : 200 , 
            message : "User sucessuflly verified",
            email,
            id : user._id,
            token
        })
    } catch (error) {
        
    }
}   