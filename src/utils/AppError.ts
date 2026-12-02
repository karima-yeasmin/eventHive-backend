
export class AppError extends Error {
    public statusCode!: number;

    constructor(massage: string, statusCode: number){
        super(massage);
        this.statusCode = statusCode;
         this.name = "AppError";
    }
};