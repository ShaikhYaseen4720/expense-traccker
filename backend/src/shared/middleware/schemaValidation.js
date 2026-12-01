import {ValidationError} from "../errors/appError.js"

export const schemaValidation = (scehma) => {
    return (req, res, next) => {
        let results = scehma.safeParse(req.body)

        if(!results.success){
            let errors = results.error.issues.map(issue => ({
                field : issue.path.join("."), 
                message : issue.message
            }))

            throw new ValidationError("Invalid User Input", errors)
        }

        next()
    }
}