import {fileSchema} from "./contract/file.contract.js"

export class UploadApi{
    constructor(createUploadUseCase, updateUploadSchema, customErrors){
        this.createUploadUseCase = createUploadUseCase
        this.updateUploadSchema = updateUploadSchema
        this.customErrors = customErrors
        this.defaultFolder = "Default"
    }

    async uploadFile({file, folderName}){
        const folder = folderName ? folderName : this.defaultFolder

        const results = fileSchema.safeParse({file : file})
        if(!results.success){
            let errors = results.error.issues.map(issue => ({
                field : issue.path.join("."), 
                message : issue.message
            }))
            throw new this.customErrors.ValidationError("Invalid file", errors)
        }

        let uploadResults = await this.createUploadUseCase.execute({
            folder, file
        })

        return uploadResults

    }

    async updateUploadedFile({uploadId, file, folderName}){
        const folder = folderName ? folderName : this.defaultFolder

        console.log(`UploadApi.updateUploadedFile() - Validating the incoming file buffer`)
        const results = fileSchema.safeParse({file : file})
        if(!results){
            let errors = results.error.issues.map(issue => ({
                field : issue.path.join("."), 
                message : issue.message
            }))
            console.log(`UploadApi.updateUploadedFile() - Validation failed :`, errors)
            
            throw new this.customErrors.ValidationError("Invalid file", errors)
        }
        
        console.log(`UploadApi.updateUploadedFile() - Validation successful calling updateUploadSchema()`)

        let uploadResults = await this.updateUploadSchema.execute({
            uploadId, folder, file
        })

        return uploadResults
    }
}

