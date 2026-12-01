export class ProfileRepository{
    constructor(db){
        this.db = db
    }

    async getProfile(filter){
        return this.db.profile.findUnique({
            where : filter
        })
    }

    async createProfile(data){
        return this.db.profile.create({
            data : data
        })
    }

    async updateProfileUploadJunction({profileId, uploadId}){
        return this.db.profileUploads.create({
            data : {
                uploadId : uploadId, 
                profileId : profileId
            }
        })
    }

    async updateProfile(id, data){
        return this.db.profile.update({
            where : {
                id : id
            }, 
            data : data
        })
    }
}