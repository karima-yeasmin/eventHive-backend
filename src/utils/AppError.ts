export interface FieldError {
    field: string;
    message: string;
}

export class AppError extends Error{
    public statusCode: number;
    public errors?: FieldError[];

    constructor(statusCode: number, message: string, error?: FieldError[]){
        super(message);
        this.statusCode = statusCode;
        if (error) this.errors = error;
        Error.captureStackTrace(this, this.constructor)
    }
}