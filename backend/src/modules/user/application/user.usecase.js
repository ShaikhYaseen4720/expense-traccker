import {NotFoundError, ValidationError} from "../../../shared/errors/appError.js"
import {User} from "../domain/user.domain.js"

export class GetUserUseCase{
    constructor(userRepository){
        this.userRepo = userRepository
    }
    async execute({userId}){
        if(!userId){
            throw new ValidationError("Invalid User")
        }

        let user = await this.userRepo.getUser({id : userId})
        if(!user){
            throw new NotFoundError("User not found")
        }

        return new User({
            id : user.id, 
            username : user.username, 
            email : user.email, 
            password : user.password
        })
    }
}

export class CreateUserUseCase{
    constructor(userRepository, hasher){
        this.userRepo = userRepository
        this.hasher = hasher
    }

    async execute({data}){
        let existingUser = await this.userRepo.getUser({email : data.email})
        if(existingUser){
            throw new ValidationError("User already exits")
        }

        let hash = await this.hasher.hashPassword(data.password)

        const user = new User({
            username : data.username, 
            email : data.email, 
            password : hash
        })

        let repoData = {username : user.username, email : user.email, password : user.password}

        const savedUser = await this.userRepo.createUser(repoData)

        return {
            id : savedUser.id, 
            username : savedUser.username, 
            email : savedUser.email
        }

    }
}

export class FindUserUseCase{
    constructor(userRepository){
        this.userRepo = userRepository
    }

    async execute(filter){
        let user = await this.userRepo.getUser(filter)
        return user
    }
}

export class UpdateUserUseCase{
    constructor(userRepository){
        this.userRepo = userRepository
    }

    async execute({userId, data}){
        if(!userId){
            throw new ValidationError("Invalid User")
        }

        let existingUser = await this.userRepo.getUser({id : userId})
        if(!existingUser){
            throw new NotFoundError("User not exists")
        }

        let updatedUser = await this.userRepo.updateUser(userId, data)

        let user = new User({
            id : updatedUser.id, 
            username : updatedUser.username, 
            email : updatedUser.email, 
            password : updatedUser.password
        })
        
        return {
            id : user.id, 
            username : user.username, 
            email : user.email
        }
    }
}

export class DeleteUserUseCase{
    constructor(userRepository){
        this.userRepo = userRepository
    }

    async execute({userId}){
        console.log(userId)
        if(!userId){
            throw new ValidationError("Invalid User")
        }

        let userExits = await this.userRepo.getUser({id : userId})
        if(!userExits){
            throw new NotFoundError("User does not exists")
        }

        await this.userRepo.deleteUser(userId)

        let user = new User(userExits)

        return {
            id : user.id, 
            username : user.username, 
            password : user.password
        }
    }
}


