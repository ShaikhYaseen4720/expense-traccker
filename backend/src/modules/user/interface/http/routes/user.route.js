import express from "express"
import {createUserSchema, updateUserSchema} from "../../validation/user.scehma.js"

export function createUserRouter(userController, schemaValidation, asyncHandler){
    const router = express.Router()

    router.get(
        "/:id",
        asyncHandler(userController.getUser.bind(userController))  
    )

    router.post(
        "/", 
        asyncHandler(schemaValidation(createUserSchema)),
        asyncHandler(userController.createUser.bind(userController))
    )

    router.delete(
        "/:id", 
        asyncHandler(userController.deleteUser.bind(userController))
    )

    router.patch(
        "/:id", 
        asyncHandler(schemaValidation(updateUserSchema)),
        asyncHandler(userController.updateUser.bind(userController))
    )

    return router
}