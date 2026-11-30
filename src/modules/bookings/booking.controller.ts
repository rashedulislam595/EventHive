import type { Request, Response } from "express";
import AppError from "../../utils/AppError";
import sendResponse from "../../utils/sendResponse";
import { bookingService } from "./booking.service";

const bookEvent = async(req:Request, res:Response)=>{
    if(!req.user){
        throw new AppError(401,"Unauthorized access");
    }
    
    const result = await bookingService.bookEvent(req.user.id, req.body)

    sendResponse(res,{
        statusCode:201,
        success:true,
        message:"Tickets booked successfully",
        data: result
    })
}

export const bookingController = {
    bookEvent,
}