export class ProfileController{
    constructor(getProfileUseCase, createProfileUseCase){
        this.getProfileUseCase = getProfileUseCase
        this.createProfileUseCase = createProfileUseCase
    }

    async getProfile(req, res){
        const id = req.params.id

        const results = await this.getProfileUseCase.execute({profileId : id})

        return res.json({
            success : true, 
            message : "User profile fetched successfully", 
            data : results
        })
    }

    async createProfile(req, res){
        const userId = req.params.id
        const data = req.body 
        const profileImage = req.file.buffer

        const results = await this.createProfileUseCase.execute({userId : userId, data : data, file : profileImage})

        return res.status(201).json({
            success : true, 
            message : "Profile data added successfully", 
            data : results
        })
    }
}