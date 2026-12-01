import {userFilterSchema, createUserSchema} from "./contract/user-filter.schema.js"
import {ValidationError} from "../../../shared/errors/appError.js"

export class UserAPI{
    constructor(FindUserUseCase, CreateUserUseCase){
        this.FindUserUseCase = FindUserUseCase
        this.CreateUserUseCase = CreateUserUseCase
    }
    
    /* Public API to return user based on filter */
    async getUser(filter){
        let validFilter = userFilterSchema.safeParse(filter)
        if(!validFilter.success){
            console.log(validFilter.error.issues)
            throw new ValidationError("Invalid filter")
        }

        let user = this.FindUserUseCase.execute(filter)
        if(!user){
            return {}
        }

        return user
    }

    /* Public API for creation of User */
    async createUser(data){
        let validData = createUserSchema.safeParse(data)
        if(!validData.success){
            throw ValidationError("Invalid Data")
        }

        let newUser = this.CreateUserUseCase.execute(data)

        return newUser
    }
}