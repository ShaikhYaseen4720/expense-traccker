import { NotFoundError, ValidationError } from "../../../../shared/errors/appError.js"
import {Expense} from "../../domain/expense.domain.js"

export class GetExpensesUseCase{
    constructor(expenseRepository){
        this.expenseRepo = expenseRepository
    }

    async execute(userId){
        if(!userId){
            throw new ValidationError("Invalid User")
        }

        let expenses = await this.expenseRepo.getExpenses({userId : userId})

        return {
            expenses : expenses
        }
    }
}

export class CreateExpenseUseCase{
    constructor(expenseRepository, userLookUpAdaptor){
        this.expenseRepo = expenseRepository
        this.userLookUpAdaptor = userLookUpAdaptor
    }
    
    async execute(userId, data){
        if(!userId){
            throw new ValidationError("Invalid User")
        }

        let existingUser = await this.userLookUpAdaptor.getUser({id : userId})
        if(!existingUser){
            throw new NotFoundError("User does not exists")
        }

        // pushing the image to cloud storage

        let expense = new Expense({
            title : data.title, 
            description : data.description, 
            image : data.image, 
            amount : data.amount,  
            categoryId : data.categoryId
        })

        let {id, ...repoData} = expense

        let savedExpense = await this.expenseRepo.createExpense({data : repoData, userId : userId})

        return savedExpense
    }
}

export class DeleteExpenseUseCase{
    constructor(expenseRepository){
        this.expenseRepo = expenseRepository
    }

    async execute({expenseId}){
        if(!expenseId){
            throw new ValidationError("Invalid expense")
        }

        let existingExpense = await this.expenseRepo.getExpenses({id : expenseId})
        if(!existingExpense[0]){
            throw new NotFoundError("Expense not found")
        }

        let deletedExpense = await this.expenseRepo.deleteExpense({
            expenseId 
        })

        return deletedExpense

    }
}

export class UpdateExpenseUseCase{
    constructor(expenseRepository){
        this.expenseRepo = expenseRepository
    }   

    async execute({expenseId, data}){
        if(!expenseId){
            throw new ValidationError("Invalid expense")
        }

        let existingExpense = await this.expenseRepo.getExpenses({id : expenseId})
        if(!existingExpense[0]){
            throw new NotFoundError("Expense not found")
        }

        let updatedExpense = await this.expenseRepo.updateExpense({expenseId, data})

        return new Expense({
            id : updatedExpense.id, 
            title : updatedExpense.title, 
            description : updatedExpense.description, 
            amount : updatedExpense.amount, 
            categoryId : updatedExpense.categoryId
        })
    }
}