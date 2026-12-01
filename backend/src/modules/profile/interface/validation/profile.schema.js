import {z} from "zod"
import {profileConfigs} from "../../application/profile.config.js"

const isJpgOrPng = (buf) => {
    if (buf.byteLength < 4){
        return false
    }

    // signature verification for jpg and png images
    const isJpeg = buf[0] === 0xFF && buf[1] === 0xD8 && buf[2] === 0xFF

    const isPng = buf[0] === 0x89 && 
                  buf[1] === 0x50 && 
                  buf[2] === 0x4E && 
                  buf[3] === 0x47

    return isJpeg || isPng
}

export const imageSchema = z.object({
    file : z.custom((val) => Buffer.isBuffer(val) || val instanceof Uint8Array, 
                            {message : "Image must be a valid buffer"}
                        ).refine(
                            (buf) => buf.byteLength > 0, 
                            "Image buffer cannot be empty"
                        ).refine(
                            (buf) => buf.byteLength <= profileConfigs.uploads.maxImageSize, "Image bufffer cannot exceed more  5mb"
                        ).refine(
                            (buf) => isJpgOrPng(buf), "Only JPG, JPEG, PNG images are allowed"
                        )
})

export const createProfileSchema = z.object({
    bio : z.string("Invalid bio type")
            .max(1000, "bio can be maximum of 1000 charaters")
            .optional(), 

    phoneNumber : z.e164("Enter a valid phone number")
                    .optional(), 

    address : z.string("Invalid type")
            .max(1000, "address cannot exceed more then 1000 charecters")
            .optional()
})