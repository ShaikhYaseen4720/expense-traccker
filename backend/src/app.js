import express from "express"
import {asyncHandler} from "./shared/middleware/asyncHandler.js"
import {centralErrorHandler} from "./shared/middleware/centralErrorHandler.js"
import {schemaValidation} from "./shared/middleware/schemaValidation.js"
import {multipartMiddleware} from "./shared/middleware/multipart.js"
import {ModuleInit} from "./bootstarp/container.js"

import {createUserRouter} from "./modules/user/index.js"
import {createExpenseRouter} from "./modules/expense/index.js"
import {createProfileRouter} from "./modules/profile/index.js"

export const app = express()
const moduleInitializer = new ModuleInit()

app.use(express.json())

const {userController} = moduleInitializer.createUserModule()
const userRouter = createUserRouter(userController, schemaValidation, asyncHandler)

const {expenseController} = moduleInitializer.createExpenseModule()
const expenseRouter = createExpenseRouter(expenseController, schemaValidation, asyncHandler)

moduleInitializer.createUploadsModule()

const {profileController} = moduleInitializer.createUserProfileModule()
const profileRouter = createProfileRouter(profileController, schemaValidation, asyncHandler, multipartMiddleware)


app.use("/user", userRouter)
app.use("/expense", expenseRouter)
app.use("/profile", profileRouter)

//central error handler
app.use(centralErrorHandler)