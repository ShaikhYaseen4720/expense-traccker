import express from "express"
import {createExpenseSchema, updateExpenseSchema} from "../../../interface/validation/expense.schema.js"

export function createExpenseRouter(expenseController, schemaValidation, asyncHandler){
    const router = express.Router()

    router.get(
        "/:id", 
        asyncHandler(expenseController.getExpenses.bind(expenseController))
    )

    router.post(
        "/:id", 
        asyncHandler(schemaValidation(createExpenseSchema)),
        asyncHandler(expenseController.createExpense.bind(expenseController))
    )

    router.delete(
        "/:id", 
        asyncHandler(expenseController.deleteExpense.bind(expenseController))
    )

    router.patch(
        "/:id", 
        asyncHandler(schemaValidation(updateExpenseSchema)),
        asyncHandler(expenseController.updateExpense.bind(expenseController))
    )

    return router
}