export class ExpenseController{
    constructor(getExpensesUseCase, createExpenseUseCase, deleteExpenseUseCase, updateExpenseUseCase){
        this.getExpensesUseCase = getExpensesUseCase
        this.getExpenseUseCase = null
        this.createExpenseUseCase = createExpenseUseCase
        this.upateExpenseUseCase = updateExpenseUseCase
        this.deleteExpenseUseCase = deleteExpenseUseCase
    }

    async getExpenses(req, res){
        const id = req.params.id
        
        let results = await this.getExpensesUseCase.execute(id)

        return res.json({
            success : true, 
            message : "Expenses received successfully", 
            data : results
        })
    }

    async createExpense(req, res){
        const userId = req.params.id
        let data = req.body

        let results = await this.createExpenseUseCase.execute(userId, data)

        return res.status(201).json({
            success : true, 
            message : "Expenses added successful",
            data : results
        })
    }

    async deleteExpense(req, res){
        const expenseId = req.params.id

        let results = await this.deleteExpenseUseCase.execute({expenseId})

        return res.json({
            success : true, 
            message : "Expense deleted successfully", 
            data : results
        })
    }

    async updateExpense(req, res){
        const expenseId = req.params.id
        const data = req.body

        let results = await this.upateExpenseUseCase.execute({expenseId, data})

        return res.json({
            success : true, 
            message : "Expense updated successfully", 
            data : results
        })
    }
}