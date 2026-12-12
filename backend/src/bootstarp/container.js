import {prisma} from "../shared/config/prisma.js"
import {Hash} from "../modules/user/infrastructure/hashing/bcrypt.js"
import {ValidationError, NotFoundError} from "../shared/errors/appError.js"

import { UserController, GetUserUseCase, CreateUserUseCase, DeleteUserUseCase, UpdateUserUseCase, FindUserUseCase, UserRepository, UserAPI} from "../modules/user/index.js"

import {ExpenseController, GetExpensesUseCase, CreateExpenseUseCase, DeleteExpenseUseCase, UpdateExpenseUseCase,
ExpenseRepository, UserLookUpAdaptor} from "../modules/expense/index.js"

import {GetProfileUseCase, CreateProfileUseCase, UpdateProfileUseCase, ProfileController, ProfileRepository, UploadAdaptor, imageSchema} from "../modules/profile/index.js"

import {CreateUploadUseCase, UpdateUploadSchema, UploadsRepository, cloudFileUpload, cloudFileDelete, UploadApi} from "../modules/uploads/index.js"


export class ModuleInit{
    constructor(){
        //global instances
        this.hasher = new Hash()
    }

    /* Dependency injection for User module */
    createUserModule(){
        const userRepository = new UserRepository(prisma)

        this.getUserUseCase = new GetUserUseCase(userRepository)
        this.createUserUseCase = new CreateUserUseCase(userRepository)
        this.deleteUserUseCase = new DeleteUserUseCase(userRepository), 
        this.updateUserUseCase = new UpdateUserUseCase(userRepository), 
        this.findUserUseCase = new FindUserUseCase(userRepository)

        this.userApi = new UserAPI(this.findUserUseCase, this.createUserUseCase)

        const userController = new UserController(
            this.getUserUseCase, 
            this.createUserUseCase, 
            this.deleteUserUseCase, 
            this.updateUserUseCase
        )

        return {
            userController
        }
    }

    /* Dependency injection for Expense module */
    createExpenseModule(){
        const userLookUpAdaptor = new UserLookUpAdaptor(this.userApi)
        const expenseRepository = new ExpenseRepository(prisma)

        this.getExpensesUseCase = new GetExpensesUseCase(expenseRepository)
        this.createExpenseUseCase = new CreateExpenseUseCase(expenseRepository, userLookUpAdaptor)
        this.deleteExpenseUseCase = new DeleteExpenseUseCase(expenseRepository)
        this.updateExpenseUseCase = new UpdateExpenseUseCase(expenseRepository)

        let expenseController = new ExpenseController(
            this.getExpensesUseCase, 
            this.createExpenseUseCase, 
            this.deleteExpenseUseCase, 
            this.updateExpenseUseCase
        )

        return {
            expenseController
        }
    }
    /* Dependency injection for Profile module */
    createUserProfileModule(){
        const profileRepository = new ProfileRepository(prisma)
        const uploadAdaptor = new UploadAdaptor(this.uploadApi)

        this.getProfileUseCase = new GetProfileUseCase(profileRepository)
        this.createProfileUseCase = new CreateProfileUseCase(profileRepository, uploadAdaptor, imageSchema)
        this.updateProfileUseCase = new UpdateProfileUseCase(profileRepository, uploadAdaptor, imageSchema)

        let profileController = new ProfileController(
            this.getProfileUseCase, 
            this.createProfileUseCase, 
            this.updateProfileUseCase
        )

        return {
            profileController
        }
    }

    /* Dependency injection for Uploads module */
    createUploadsModule(){
        const uploadRepository = new UploadsRepository(prisma)

        this.createUploadUseCase = new CreateUploadUseCase(uploadRepository, cloudFileUpload)
        this.updateUploadUseCase = new UpdateUploadSchema(uploadRepository, cloudFileUpload, cloudFileDelete, {ValidationError, NotFoundError})

        this.uploadApi = new UploadApi(this.createUploadUseCase, this.updateUploadUseCase, {ValidationError, NotFoundError})
    }
}


