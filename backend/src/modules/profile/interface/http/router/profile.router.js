import express from "express"
import {createProfileSchema} from "../../validation/profile.schema.js"
import {profileConfigs} from "../../../application/profile.config.js"

export  function createProfileRouter(profileController, schemaValidation, asyncHandler, multipartMiddleware) {
    const router = express.Router()

    router.get(
        "/:id", 
        asyncHandler(profileController.getProfile.bind(profileController))
    )

    router.post(
        "/:id", 
        multipartMiddleware(profileConfigs.uploads.maxImageSize, profileConfigs.uploads.allowedTypes).single("profileImage"),
        asyncHandler(schemaValidation(createProfileSchema)),
        asyncHandler(profileController.createProfile.bind(profileController))
    )

    router.patch(
        "/:id", 
        multipartMiddleware(profileConfigs.uploads.maxImageSize, profileConfigs.uploads.allowedTypes).single("profileImage"),
        asyncHandler(schemaValidation(createProfileSchema)),
        asyncHandler(profileController.updateProfile.bind(profileController))
    )

    return router
}