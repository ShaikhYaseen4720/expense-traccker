import {UserLookUpPort} from "../../application/port/user.port.js"

export class UserLookUpAdaptor extends UserLookUpPort{
    constructor(userAPI){
        super()
        this.userApi = userAPI
    }
    
    async getUser(id){
        return this.userApi.getUser(id)
    }
}