export const errorHandler = (statusCode , message , res ) => {
    return res.status(statusCode).json({
        statusCode ,
        message
    })
}