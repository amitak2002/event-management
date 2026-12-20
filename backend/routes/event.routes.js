import express from "express"
import { protect, admin } from "../middleware/auth.middleware.js"
import { createEventController, getAllEvents, getEventDetailsById, updateEvent, deleteEvent } from "../controllers/event.controller.js"

const routes = express.Router()

routes.get('/', protect, getAllEvents)
routes.get('/:id', protect, getEventDetailsById)
routes.post("/create", protect, admin, createEventController)
routes.put('/update/:id', protect, admin, updateEvent)
routes.delete('/delete/:id', protect, admin, deleteEvent)



export default routes;