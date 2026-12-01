import bcrypt from "bcrypt"

export class Hash{
    hashPassword = async (password) => {
        return  bcrypt.hash(password, 12)
        
    }

    comparePasswordHash = async (password, hash) => {
        return bcrypt.compare(password, hash)
    }
}
