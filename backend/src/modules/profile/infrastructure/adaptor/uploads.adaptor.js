import {UploadPort} from "../port/uploads.port.js"

export class UploadAdaptor extends UploadPort{
    constructor(uploadApi){
        super()
        this.uploadApi = uploadApi
    }

    async uploadFile({file, folderName}){
        let results = await this.uploadApi.uploadFile({file, folderName})
        return results
    }
}