import {z} from "zod"
import {createUserSchema} from "../../interface/validation/user.scehma.js"

const userFilterSchema = z.object({
    "username" : z.string().optional(), 
    "email" : z.string().optional(), 
    "id" : z.string().optional()
}).strict()

export {
    createUserSchema, userFilterSchema
}