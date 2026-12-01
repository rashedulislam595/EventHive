import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { eventService } from "./event.service";
import AppError from "../../utils/AppError";

const createEvent = async (req:Request, res:Response)=>{
    const result = await eventService.createEvent(req.body, req.user!.id);
    sendResponse(res,{
        statusCode:201,
        success:true,
        message:"Event created successfully",
        data: result
    })
}

const getAllEvent = async(req:Request, res:Response)=>{
    const search = req.query.search as string | undefined;
    const result = await eventService.getAllEvent(search?.trim());
    sendResponse(res,{
        statusCode:200,
        success:true,
        message:"Events retrieved successfully",
        data:result
    })
}

const getSingleEvent = async(req:Request, res:Response)=>{
    const id = Number(req.params.id);
    const result = await eventService.getSingleEvent(id);
    sendResponse(res,{
        statusCode:200,
        success:true,
        message:"Event retrieved successfully",
        data:result
    })
}

const updateEvent = async(req:Request, res:Response) =>{
    if(!req.user){
        throw new AppError(401,"Unauthorized access");
    };
    const id = Number(req.params.id);

    if(!Number.isInteger(id) || id <= 0){
        throw new AppError(400,"Invalid event id");
    };
    
    const result = await eventService.updateEvent(id,req.user.id, req.body); 

    sendResponse(res,{
        statusCode:200,
        success : true,
        message: "Event updated successfully",
        data: result 
    });
};

const deleteEvent = async(req:Request, res:Response)=>{
    if(!req.user){
        throw new AppError(401,"Unauthorized access");
    };

    const id = Number(req.params.id);

    if(!Number.isInteger(id) || id <= 0){
        throw new AppError(400,"Invalid event id");
    }

    const result = await eventService.deleteEvent(id, req.user.id);

    sendResponse(res,{
        statusCode:200,
        success:true,
        message:"Event deleted successfully",
        data:null
    })
}

export const eventController ={
    createEvent,
    getAllEvent,
    getSingleEvent,
    updateEvent,
    deleteEvent
}