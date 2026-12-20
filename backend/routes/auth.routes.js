import express from 'express'
import {signUpController , loginUserController} from "../controllers/auth.controller.js"

const route = express.Router()

//routes of auth
route.post("/signup" , signUpController)
route.post("/login" , loginUserController)


export default route