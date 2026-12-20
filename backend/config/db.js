import "dotenv/config"
// import pg from "pg"


// const {Pool} = pg
// const pool = new Pool({
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT,
//     database: process.env.DB_NAME,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
// });

// pool.on("error", (err) => {
//     console.error("Database error:", err);
// });

// // Opens one connection at startup so you see right away whether the DB is reachable
// // export const connectDB = async () => {
// //     try {
// //         const client = await pool.connect();
// //         console.log("PostgreSQL connected successfully!");
// //         client.release();
// //     } catch (err) {
// //         console.error("PostgreSQL connection failed:", err.message);
// //         process.exit(1);
// //     }
// // };

// export default pool


import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOOSE_URI)
        console.log("database is connected")
        console.log("Database name is : ",mongoose.connection.name)
    } catch (error) {
        console.error("error while connect with database mongoose : ",error)
    }
}