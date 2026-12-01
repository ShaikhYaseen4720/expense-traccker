import {ValidationError} from "../../../shared/errors/appError.js"

export class User{
    constructor({id = null, username, email, password}){
        if(!username || !username.trim()){
            throw new ValidationError("username is required")
        }

        if(!email || !email.includes("@")){
            throw new ValidationError("Invalid Email")
        }

        if(!password){
            throw new ValidationError("Password is reqired")
        }

        this.id = id
        this.username = username, 
        this.email = email, 
        this.password = password
        this.isActive = true
    }

    deactive(){
        if(!this.isActive){
            throw new ValidationError("User is already deactive")
        }

        this.isActive = false
    }
}