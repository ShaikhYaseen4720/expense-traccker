export class UserController{
    constructor(getUserUseCase, createUserUseCase, deleteUserUseCase, updateUserUseCase){
        this.getUserUseCase = getUserUseCase
        this.createUserUseCase = createUserUseCase
        this.deleteUserUseCase = deleteUserUseCase
        this.updateUserUseCase = updateUserUseCase
    }

    async getUser(req, res) {
        const result = await this.getUserUseCase.execute({ 
            userId : req.params.id
        })

        return res.json({
            success : true, 
            message : "User details fetched successfully", 
            data : result
        })
    }

    async createUser(req, res){
        const data = req.body

        const result = await this.createUserUseCase.execute({data})

        return res.status(201).json({
            success : true, 
            message : "User created successfully", 
            data : result
        })
    }

    async deleteUser(req, res){
        let userId = req.params.id

        const results = await this.deleteUserUseCase.execute({userId})

        return res.json({
            success : true, 
            message : "User deleted successfully", 
            data : results
        })
    }

    async updateUser(req, res){
        let id = req.params.id
        let data = req.body

        const results = await this.updateUserUseCase.execute({userId : id, data : data})

        return res.json({
            success : true, 
            message : "User updated successfully", 
            data : results
        })
        
    }

}