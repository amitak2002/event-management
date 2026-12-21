import express from "express"
import { protect , admin } from "../middleware/auth.middleware.js"
import { getAllBookingEvents ,updateBookingEvent ,  confirmBookingEvent , getBookingDetailsById ,sendBookingOtp , bookEvent } from "../controllers/booking.controller.js"

const router = express.Router()

router.get('/bookings' , protect , getAllBookingEvents)
router.delete('/booking-cancel/:id' , protect , updateBookingEvent)
router.put('/booking-confirm/:id' , protect , admin , confirmBookingEvent)
router.get('/booking-details/:id' , protect , getBookingDetailsById)
router.post('/booking/send-otp' , protect , sendBookingOtp)
router.post('/book' , protect , bookEvent)

export default router;