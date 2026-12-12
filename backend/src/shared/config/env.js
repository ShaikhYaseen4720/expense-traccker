import "dotenv/config"

export const env = {
    server : {
        port : process.env.PORT
    },
    database : {
        dbUrl : process.env.DATABASE_URL
    }, 
    cloudinary : {
        cloudName : process.env.COULDINARY_CLOUD_NAME, 
        apiKey : process.env.CLOUDINARY_API_KEY, 
        apiSecret : process.env.CLOUDINARY_API_SECRET, 
        baseFolder : process.env.CLOUDINARY_BASE_FOLDER, 
    }, 
    file : {
        maxImageSize : process.env.MAX_IMAGE_SIZE, 
        maxAcceptedFiles : process.env.MAX_FILE_ACCEPTS
    }
}

