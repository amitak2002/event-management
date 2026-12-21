import mongoose from "mongoose"

const eventSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    eventId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Event",
        required : true
    },
    status : {
        type : String,
        enum : ["pending" , "confirmed" , "rejected"],
        default : "pending"
    },
    paymentStatus : {
        type : String,
        enum : ["non_paid" , "paid"],
        default : "non_paid"
    },
    amount : {
        type : Number,
        required : true,

    },
},
{timestamps : true}
)


const Booling = mongoose.model("Booling" , eventSchema)

export default Booling;