import {z} from "zod"

export const createExpenseSchema = z.object({
  title: z.string()
    .min(1, "Title is required")
    .max(200, "Title must not exceed 200 characters"),

  description: z.string()
    .max(1000, "Description must not exceed 1000 characters")
    .optional(),

  image: z.string()
    .url("Image must be a valid URL")
    .optional(),

  amount: z.number()
    .positive("Amount must be greater than 0"),

  categoryId: z.number()
    .int("Category ID must be an integer")
    .positive("Category ID must be greater than 0"),
}).strict();

export const updateExpenseSchema = z.object({
  title: z.string()
    .min(1, "Title is required")
    .max(200, "Title must not exceed 200 characters")
    .optional(),

  description: z.string()
    .max(1000, "Description must not exceed 1000 characters")
    .optional(),

  image: z.string()
    .url("Image must be a valid URL")
    .optional(),

  amount: z.number()
    .positive("Amount must be greater than 0")
    .optional(),

  categoryId: z.number()
    .int("Category ID must be an integer")
    .positive("Category ID must be greater than 0")
    .optional(),
})

