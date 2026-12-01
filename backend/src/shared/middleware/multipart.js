import multer from "multer"

export const multipartMiddleware = (maxFileSize, allowedTypes) => {
    const uploads = multer({
        storage: multer.memoryStorage(),
        limits : {
            fileSize : maxFileSize
        }, 
        fileFilter : (req, file, cb) => {
            if (!allowedTypes.includes(file.mimetype)) {
                const error = new Error("Unsupported file type")
                error.statusCode = 415
                cb(error)
                return
            }
            cb(null, true)
        }
    })

    return uploads
}
