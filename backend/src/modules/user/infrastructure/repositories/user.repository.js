export class UserRepository{
    constructor(db){
        this.db = db
    }

    async getUser(filter){
        return this.db.user.findUnique({
            where : filter
        })
    }

    async createUser(user){
        return this.db.user.create({
            data : user
        })
    }

    async deleteUser(userId){
        await this.db.user.delete({
            where : {
                id : userId
            }
        })
    }

    async updateUser(userId, data){
        return this.db.user.update({
            where : {
                id : userId
            }, 
            data : data
        })
    }
}