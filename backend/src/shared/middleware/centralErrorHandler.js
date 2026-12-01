export function centralErrorHandler(err, req, res, next){
    let statusCode = err?.statusCode || 500
    let defaultMessage

    if (err?.code === "LIMIT_FILE_SIZE") {
        statusCode = 413
        defaultMessage = "Uploaded file is too large"
    } else if (err?.code?.startsWith("LIMIT_") || err?.code === "UNEXPECTED_FILE") {
        statusCode = 400
        defaultMessage = "Invalid multipart upload"
    }

    let message = (err?.message &&  statusCode < 500) ? err.message : "Internal server error"
    if (statusCode < 500 && err?.code) {
        message = defaultMessage || err.message
    }

    console.log(err)
    

    return res.status(statusCode).json({
        success : false, 
        message : message, 
        ...(err.errors  && err.errors.length > 0 && {errors : err.errors})
    })
}