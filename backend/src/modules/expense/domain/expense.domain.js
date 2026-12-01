import { ValidationError } from "../../../shared/errors/appError.js"

export class Expense{
    constructor({id = null, title, description, image = null, amount, categoryId}){
        if(amount > 1000000){
            throw new ValidationError("Amount exceeds limit")
        }

        if(!categoryId){
            throw new ValidationError("Amount must belong to a category")
        }

        if(image && !image.includes("https://")){
            throw new ValidationError("Invalid Image URL")
        }
        
        this.id = id
        this.title = title
        this.description = description
        this.image = image
        this.amount = amount
        this.categoryId = categoryId
    }
}