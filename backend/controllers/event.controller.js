import Event from "../models/Event.js"
import { errorHandler } from "../middleware.js"


//get all events controller
export const getAllEvents = async (req , res) => {
    const filters = {}
    if (req?.query?.category) {
        filters.category = req.query.category
    }
    if (req.query.price) {
        filters.price = req.query.price
    }
    try {
        const allEvents = await Event.find(filters)
        if (!allEvents)  {
            return errorHandler(401 , "Somethign error" , res)
        }
        res.json({
            status : 200,
            message : "Events fetched successfully",
            data : allEvents
        })
    } catch (error) {
        console.error("Error is in getAllEvents : ",error)
    }
}

//get event details by id
export const getEventDetailsById = async (req , res) => {
    const id = req?.params?.id || ""
    console.log("ID is : ",id)
    if (!id) {
        return errorHandler(401 , "Id is missing" , res)
    }
    try {
        const eventData = await Event.findById(id)
        if (!eventData) {
            return errorHandler(500 , "Data is not find" , res)
        }
        console.log("Event data is : ",eventData)
        res.json({
            status : 200,
            message : "Event details fetched",
            data : eventData
        })
    } catch (error) {
        console.error("Error is in getEventDetailsById : ",error)
    }
}

//create event controllser
export const createEventController = async (req , res) => {
    const { title , description , date , location , price , category , totalSeats , availableSeats , image  } = req?.body || {}
    const {_id : createdBy} = req.user || {}
    if (!title || !description || !date || !location || !price || !category || !totalSeats || !availableSeats || !image || !createdBy) {
        return errorHandler(401 , "Missed data" , res)
    }
    console.log("title and description : ",title , description)
    try {
        const event = await Event.create({title , description , date , location , price , category , totalSeats , availableSeats , image , createdBy})
        if (!event) {
            return errorHandler(401 , "Error created Event" , res)
        }
        return res.json({
            status : 200,
            message : "create successfully",
            data : req.user
        })
    } catch (error) {
        console.log("Error is in createEventController : ",error)
    }
}

//update event controller
export const updateEvent = async (req , res) => {
    const { title , description , date , location , price , category , totalSeats , availableSeats , image } = req?.body || {}
    const {_id : createdBy} = req.user || {}
    
    try {

        const event = await Event.findByIdAndUpdate(req?.params?.id , {
            title , 
            description,
            date : new Date().toLocaleDateString(),
            location,
            price,
            category,
            totalSeats,
            availableSeats,
            image,
            createdBy
        })
        res.json({
            status : 200,
            message : "Event updated successfully",
            data : event
        })
    } catch (error) {
        console.error("Error is in updateEvent : ",error)
        return errorHandler(500 , "Internal server error" , res)
    }
}

//delete event controller
export const deleteEvent = async (req , res) => {
    const id = req.params.id || ""
    if (!id) {
        return errorHandler(401 , "Id is missing" , res)
    }
    try {
        const event = await Event.findByIdAndDelete(id)
        res.json({
            status : 200,
            message : "Event deleted successfully",
            data : event
        })
    } catch (error) {
        console.error("Error is in deleteEvent : ",error)
        return errorHandler(500 , "Internal Server error" , res)
    }
}