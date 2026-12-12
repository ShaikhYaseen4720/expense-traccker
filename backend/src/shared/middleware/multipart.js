import multer from "multer"
import {env} from "../config/env.js"

export const multipartMiddleware = (maxFileSize, allowedTypes) => {
    const uploads = multer({
        storage: multer.memoryStorage(),
        limits : {
            fileSize : maxFileSize, 
            files : env.file.maxAcceptedFiles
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
