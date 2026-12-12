export class CreateUploadUseCase{
    constructor(uploadRepository, cloudFileUpload){
        this.uploadRepo = uploadRepository
        this.cloudFileUpload = cloudFileUpload
    }

    async execute({foldername, file}){
        console.log(`CreateUploadUseCase.execute() - Uploading the Image to cloudinary folder ${foldername}`)
        const results = await this.cloudFileUpload(file, foldername)
        console.log("CreateUploadUseCase.execute() - Getting results from cloudinary :", results)

        let metaData = {
            publicId : results.public_id, 
            url : results.secure_url, 
            mimetype : `${results.resource_type}/${results.format}`, 
            fileSize : results.bytes, 
            originalName : results.original_filename
        }

        console.log(`CreateUploadUseCase.execute() - Adding the record in the postgres db`)
        let uploadedFile = await this.uploadRepo.createUpload({data : metaData})

        if(uploadedFile && uploadedFile.id){
            console.log(`CreateUploadUseCase.execute() - metadata added successfully :`, uploadedFile)
        }
        else{
            throw new Error("Failed to add record in postgres db")
        }

        return uploadedFile
    }
}

export class UpdateUploadSchema{
    constructor(uploadRepository, cloudFileUpload, cloudFileDelete, customErrors){
        this.uploadRepo = uploadRepository
        this.cloudFileUpload = cloudFileUpload, 
        this.cloudFileDelete = cloudFileDelete
        this.customErrors = customErrors
    }

    async execute({uploadId, folderName, file}){
        console.log(`UpdateUploadSchema.execute() - fetching exisitng record from postgres db`)
        let existingUpload = await this.uploadRepo.getUpload({id : uploadId})
        
        if(!existingUpload){
            console.log(`UpdateUploadSchema.execute() - No record exist exiting the function`)
            throw new this.customErrors.NotFoundError(`Upload ${uploadId} not found`)
        }
        console.log(`UpdateUploadSchema.execute() - record fetched successfully :`, existingUpload)
        
        console.log(`UpdateUploadSchema.execute() - Uploading to cloud calling cloudFileUpload()`)
        const results = await this.cloudFileUpload(file, folderName)
        
        let metaData = {
            publicId : results.publicId, 
            url : results.secure_url, 
            mimetype : `${results.resource_type}/${results.format}`, 
            fileSize : results.bytes, 
            originalName : results.original_filename
        }     
        
        console.log(`UpdateUploadSchema.execute() - Adding the uploaded metadata to postgres db`)
        let updatedUpload = await this.uploadRepo.updateUpload({id : existingUpload.id, data : metaData})
        
        console.log(`UpdateUploadSchema.execute() - Deleting the old upload publicID :`, existingUpload.publicId)
        await this.cloudFileDelete(existingUpload.publicId, existingUpload.mimetype.split("/")[0])

        return updatedUpload
    }
}

