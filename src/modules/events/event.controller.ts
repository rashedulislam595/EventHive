import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { eventService } from "./event.service";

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

export const eventController ={
    createEvent,
    getAllEvent,
    getSingleEvent,
}