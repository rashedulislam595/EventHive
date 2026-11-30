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

const getUserBookings = async(req:Request, res:Response)=>{
    if(!req.user){
        throw new AppError(401,"Unauthorized access");
    };
    
    const result = await bookingService.getUserBookings(req.user.id);

    sendResponse(res,{
        statusCode:200,
        success:true,
        message:"Bookings retrieved successfully",
        data:result
    })
}

const cancelBooking = async(req:Request, res:Response)=>{
    if(!req.user){
        throw new AppError(401,"Unauthorized access");
    }
    const id = Number(req.params.id);

    // id checking
    if(!Number.isInteger(id) || id <= 0){
        throw new AppError(400,"Invalid booking id");
    };

    const result = await bookingService.cancelUserBooking(id, req.user.id);

    sendResponse(res,{
        statusCode:200,
        success:true,
        message:"Booking cancelled successfully",
        data:result
    })
}

export const bookingController = {
    bookEvent,
    getUserBookings,
    cancelBooking
}