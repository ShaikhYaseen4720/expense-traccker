export class ExpenseRepository{
    constructor(db){
        this.db = db
    }

    async getExpenses(filter){
        return this.db.expense.findMany({
            where : filter
        })
    }

    async createExpense({data, userId}){
        const {categoryId, ...restData} = data

        return this.db.expense.create({
            data : {
                ...restData,
                user : {
                    connect : {id : userId}
                }, 
                category : {
                    connect : {id : categoryId}
                }
            }, 
        })
    }

    async deleteExpense({expenseId}){
        return this.db.expense.delete({
            where : {
                id : expenseId
            }
        })
    }

    async updateExpense({expenseId, data}){
        return this.db.expense.update({
            where : {
                id : expenseId
            }, 
            data : data
        })
    }

}