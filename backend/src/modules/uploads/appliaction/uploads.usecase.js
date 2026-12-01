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