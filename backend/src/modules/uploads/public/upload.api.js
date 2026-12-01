import {fileSchema} from "./contract/file.contract.js"

export class UploadApi{
    constructor(createUploadUseCase, ValidationError){
        this.createUploadUseCase = createUploadUseCase
        this.validationError = ValidationError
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
            throw new this.validationError("Invalid file", errors)
        }

        let uploadResults = await this.createUploadUseCase.execute({
            folder, file
        })

        return uploadResults

    }
}