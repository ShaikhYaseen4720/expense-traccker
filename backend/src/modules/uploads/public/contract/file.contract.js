import {z} from "zod"

export const fileSchema = z.object({
    file : z.custom((buf) => Buffer.isBuffer(buf) || buf instanceof Uint8Array, 
            {message : "File must be a valid Buffer"}
        ).refine((buf) => buf.byteLength > 0, "File cannot be empty")
})