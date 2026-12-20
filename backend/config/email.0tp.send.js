import nodemailer from "nodemailer";
import dotenv from "dotenv"

dotenv.config()

const transporter = nodemailer.createTransport({
    service : "gmail",
    auth : {
        user : "",
        pass : ""
    }
})

//sign up otp 
export const sendOtpEmail = async (email , otp , type) => {
    try {
        const mailOptions = {
            from : "",
            to : email,
            subject : "Your otp",
            text : `this is your otp ${otp}`
        }
        await transporter.sendMail(mailOptions)
    } catch (error) {
        console.error("Error is in sendOtpEmail : ",error)
    }
}


//otp for event booking
export const sendOtpForEventBooking = async () => {}
