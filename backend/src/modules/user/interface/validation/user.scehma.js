import {z} from "zod"

export const createUserSchema = z.object({
    username : z.string("Username must be a string")
                .min(3, "Username must be minimum of 3 characters")
                .max(100, "Username must not exceed more then 100 characters"), 

    email : z.email("Invalid Email"), 

    password : z.string("Password must be string")
                .min(6, "Password must be minimum odf 6 characters")
                .max(12, "Password must not sexceed more then 12 characters")
}).strict()

export const updateUserSchema = z.object({
    username : z.string("Username must be a string")
                .min(3, "Username must be minimum of 3 characters")
                .max(100, "Username must not exceed more then 100 characters")
                .optional(), 

    email : z.email("Invalid Email").optional(), 

    password : z.string("Password must be string")
                .min(6, "Password must be minimum odf 6 characters")
                .max(12, "Password must not sexceed more then 12 characters")
                .optional()
}).strict()