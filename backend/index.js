import "dotenv/config"
import express from "express"
import cors from "cors"
// import pool, { connectDB } from "./config/db.js"
import authRoutes from "./routes/auth.routes.js"
import eventRoutes from "./routes/event.routes.js"
import bookingRouter from "./routes/booking.routes.js"
import { connectDB } from "./config/db.js"

const app = express()

//cors (middleware)
app.use(cors({origin : "*"}))
app.use(express.json())


//DB connection postgres
// app.get("/", async (req, res) => {
//     try {
//         const result = await pool.query("SELECT NOW()");
//         console.log("db connect at index.js")
//         res.json({
//             message: "Server running successfully!",
//             databaseTime: result.rows[0].now
//         });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//         console.error("error is in connect db in index.js : ", error.message)
//     }
// });

//routes
app.use('/api/auth/user' , authRoutes)
app.use('/api/event' , eventRoutes)
app.use('/api/booking' , bookingRouter)

//server start
const PORT = process.env.PORT
await connectDB()
app.listen(PORT , () => {
    console.log("server is listen at port number "+ PORT)
})



