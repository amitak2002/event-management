import { errorHandler } from "../middleware.js"
import Booking from "../models/Booking.js"
import Event from "../models/Event.js"

//get all booking events controller
const getAllBookingEvents = async (req , res) => {
    const {_id} = req?.user || {}
    if (!_id) {
        return errorHandler(401 , "Some data is missing" , res)
    }
    try {   
        const events = await Booking.find({userId : _id})
        if (!events) {
            return errorHandler(500 , "Something error" , res)
        }
        res.json({
            status : 200,
            message : "Booking Events Fetched successsfully",
            data : events
        })
        
    } catch (error) {
        console.error("error is in getAllBookingEvents : ",error)
        return errorHandler(500 , "Internal Server Error" , res)
    }
}

//update booking event controllere
const updateBookingEvent = async (req , res) => {
    const id = req?.params?.id || ""
    if (!id) {
        return errorHandler(401 , "Invalid input id is missing" , res)
    }
    try {
        let booking = await Booking.findByIdAndDelete(id)
        const eventId = booking?.eventId
        const event = await Event.findById(eventId)
        let updateEvent = await Event.findByIdAndUpdate(eventId , {availableSeats : event?. availableSeats + 1} , {new : true})
        res.json({
            status : 200,
            message : "Booking cancel successfully",
            data : updateEvent
        })

    } catch (error) {
        console.error("Error is in updateBookingEvent : ",error)
        return errorHandler(500 , "Internal Server Error" , res)
    }
}

const confirmBookingEvent = async (req , res) => {
    const id = req?.params?.id || ""
    const {status} = req?.body || {}
    if (!id || !status) {
        return errorHandler(401 , "Invalid input" , res)
    }
    try {
        const bookingevent = await Booking.findByIdAndUpdate(id , {status : status} , {new : true})
        if (!bookingevent) {
            return errorHandler(500 , "Something went wrong" , res)
        }
        res.json({
            status : 200,
            message : "Status updated",
            data : bookingevent
        })
    } catch (error) {
        
    }
}

//book event controller
const bookEvent = async (req ,  res) => {
    const { eventId , price} = req?.body || {}
    const { _id } = req?.user

    if (!eventId || !_id || (price == null || price == undefined)) {
        return errorHandler(401 , "Invalid Data Input" , res)
    }

    const event = await Event.findById(eventId)
    if (!event || event?.availableSeats <= 0) {
        return errorHandler(401 , "No Event" , res)
    }
    const checkAvailableSeats = event?.availableSeats > 0
    if (!checkAvailableSeats) {
        return errorHandler(401 , "No Seats is Available" , res)
    }

    try {
        const book = await Booking.create({
            eventId , 
            userId : _id,
            amount : price
        })
        if (!book) {
            return errorHandler(500 , "Something went wrong" , res)
        }
        await Event.findByIdAndUpdate(eventId , {availableSeats : event.availableSeats - 1} , {new : true})
        res.json({
            status : 200,
            message : "Event Booked Successfully",
            data : book
        })
    } catch (error) {
        console.error("Error is in bookEvent : ",error)
        return errorHandler(500 , "Something went wrong in book" , res)
    }
}

//get book details controller
const getBookingDetailsById = async (req , res) => {
    const id = req?.params?.id || ""
    if (!id) {
        return errorHandler(401 , "id is missing" , res)
    }
    try {
        console.log("Id is : ",id)
        const event = await Booking.findById(id)
        console.log("event is : ",event)
        if (!event) {
            return errorHandler(404 , "No data is found" , res)
        }
        res.json({
            status : 200 , 
            message : "Booking Details Fetched",
            data : event
        })
    } catch (error) {
        console.error("Error is in getBookingDetailsById : ",error)
        return errorHandler(500 , "Internal Server Error" , res)
    }
}

const sendBookingOtp = async (req , res) => {}

export {getAllBookingEvents , updateBookingEvent , confirmBookingEvent , getBookingDetailsById , sendBookingOtp , bookEvent}