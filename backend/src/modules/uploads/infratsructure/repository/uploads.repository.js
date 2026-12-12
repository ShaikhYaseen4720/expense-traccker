export class UploadsRepository{
    constructor(db){
        this.db = db
    }

    async getUpload(filter){
        return this.db.uploads.findUnique({
            where : filter
        })
    }

    async createUpload({data}){
        return this.db.uploads.create({
            data : data
        })
    }

    async updateUpload({id, data}){
        return this.db.uploads.update({
            where : {
                id : id
            },
            data : data
        }) 
    }

    async removeUpload({id}){
        return this.db.uploads.delete({
            where : {
                id : id
            }
        })
    }
}