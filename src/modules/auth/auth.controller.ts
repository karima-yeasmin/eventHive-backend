import type { Request, Response } from "express";


const signup = (req: Request, res: Response) => {
    const userData = req.body;
    
    res.status(200).json({
        success: true,
        message: "Signup request received",
        data: userData,
    });
};
export{signup};