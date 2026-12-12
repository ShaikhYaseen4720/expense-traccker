import {Readable}  from "stream"
import {v2  as cloudinary} from "cloudinary"
import { env } from "../../../../shared/config/env.js"

cloudinary.config({
    cloud_name : env.cloudinary.cloudName, 
    api_key : env.cloudinary.apiKey, 
    api_secret : env.cloudinary.apiSecret
})


export const cloudFileUpload = async (file, subfolder) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {folder : subfolder, resource_type : 'auto'}, 
            (error, result) => {
                if(error || !result){
                    return reject(error || new Error('Cloudinary upload failed'));
                }
                resolve(result)
            }
        )
        Readable.from(file).pipe(uploadStream)
    })
}

export const cloudFileDelete = async (publicId, resourceType) => {
    await cloudinary.uploader.destroy(publicId, {
        resource_type : resourceType, 
        invalidate : true
    })
}

