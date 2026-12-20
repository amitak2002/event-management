import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
    email : {
        type : String,
        required : true,
        unique : true
    },
    otp : {
        type : String,
        required : true,

    },
    action : {
        type : String,
        enum : ["account_verification" , "event_Booking"],
    },
    createdAt : {
        type : Date,
        default : Date.now(),
        expiresIn : 300
    }
})

const Otp = mongoose.model("Otp" , otpSchema)
export default Otp;