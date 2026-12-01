export class AppError extends Error{
    constructor(message, statusCode, errors = null){
        super(message)
        this.statusCode = statusCode
        this.isOperation = true
        this.errors = errors
        Error.captureStackTrace(this, this.constructor)
    }
}

export class NotFoundError extends AppError{
    constructor(message = "Resource not found", errors = null){
        super(message, 404, errors)
    }
}

export class ValidationError extends AppError{
    constructor(message = "Invalid Data", errors = null){
        super(message, 400, errors)
    }
}