import {NotFoundError, ValidationError} from "../../../shared/errors/appError.js"
import { imageSchema } from "../interface/validation/profile.schema.js"
import {profileConfigs} from "./profile.config.js"

export class GetProfileUseCase{
    constructor(profileRepository){
        this.profileRepo = profileRepository
    }

    async execute({profileId}){
        if(!profileId){
            throw new ValidationError("Invalid User Profile")
        }

        let existingProfile = await this.profileRepo.getProfile({id : profileId})
        if(!existingProfile){
            throw new NotFoundError("User profile not found")
        }

        return [existingProfile]
    }
}

export class CreateProfileUseCase{
    constructor(profileRepository, uploadAdaptor, imageSchema){
        this.profileRepo = profileRepository
        this.uploadAdaptor = uploadAdaptor
        this.imageSchema = imageSchema
    }

    async execute({userId, data, file}){
        let uploadId = null

        if(!userId){
            throw new ValidationError("Invalid Profile")
        }

        let existingProfile = await this.profileRepo.getProfile({userId : userId})
        if(existingProfile){
            throw new ValidationError("Profile already exists")
        }

        if(file && file.byteLength > 0){
            console.log("CreateProfileUseCase.execute() - Profile Image recevied successfully")
            console.log("CreateProfileUseCase.execute() - Profile Image :", file )

            let valiationResults = this.imageSchema.safeParse({file : file})
            if(!valiationResults.success){
                throw new ValidationError('Invalid File')
            }

            console.log("CreateProfileUseCase.execute() - Sending the image buffer to adapter")
            let results = await this.uploadAdaptor.uploadFile({
                file : file, 
                folderName : profileConfigs.uploads.folderName
            })

            console.log("CreateProfileUseCase.execute() - Getting cloudinary results")
            data.profileImage = results.url
            uploadId = results.id
        }
        
        let userProfile = await this.profileRepo.createProfile(data)
        
        if(userProfile.profileImage){
            console.log("CreateProfileUseCase.execute() - creating record in postgres db  : table [updateProfileUploadJunction]")
            await this.profileRepo.updateProfileUploadJunction({profileId : userProfile.id, uploadId : uploadId})
        }

        return [userProfile]
    }
}

export class UpdateProfileUseCase{
    constructor(profileRepository, uploadAdaptor, imageSchema){
        this.profileRepo = profileRepository
        this.uploadAdaptor = uploadAdaptor
        this.imageSchema = imageSchema
    }

    async execute({profileId, data, file}){
        if(profileId){
            new ValidationError("Invalid Profile")
        }

        let existingProfile = await this.profileRepo.getProfile({id : profileId})
        if(!existingProfile){
            throw new NotFoundError("Profile does not exists")
        }

        if(file && file.byteLength > 0){
            console.log("UpdateProfileUseCase.execute() - Profile Image recevied successfully")
            console.log("UpdateProfileUseCase.execute() - Profile Image :", file )

            let valiationResults = this.imageSchema.safeParse({file : file})
            if(!valiationResults.success){
                throw new ValidationError('Invalid File')
            }

            console.log("UpdateProfileUseCase.execute() - Sending the image buffer to adapter")
            let results = await this.uploadAdaptor.uploadFile({
                file : file, 
                folderName : profileConfigs.uploads.folderName
            })

            console.log("UpdateProfileUseCase.execute() - Getting cloudinary results")
            data.profileImage = results.url
            uploadId = results.id
        }

        let updatedProfile = await this.profileRepo.updateProfile(existingProfile.id, data)

        return [updatedProfile]
    }
}

