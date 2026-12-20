import jwt from "jsonwebtoken"

export const createJwtToken = (email , userName , role) => {
    if (!email || !userName) {
        return null;
    }
    try {
        const token = jwt.sign({email , userName , role} , process.env.SECRET_KEY , {expiresIn : "7d"})
        return token
    } catch (error) {
        console.error("error while creating jwt token : ", error.message)
        return null
    }
}

export const verifyJwtToken = (token) => {
    try {
        const data = jwt.verify(token , process.env.SECRET_KEY)
        return data
    } catch (error) {
        console.error("Error is in verifyJwtToken : ",error)
    }
}