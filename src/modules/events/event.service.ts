import AppError from "../../utils/AppError";
import type { ICreateEvent } from "./event.interface";
import { eventRepository } from "./event.repository";

const createEvent = async (payload: ICreateEvent, organizerId: number) => {
    const result = await eventRepository.createEventIntoDB(payload, organizerId);
    return result

}

const getAllEvent = async(search ?: string)=>{
    const result = await eventRepository.getAllEventIntoDB(search);
    return result ;
}

const getSingleEvent = async(id:number)=>{
    if(!Number.isInteger(id) || id <= 0){
        throw new AppError(400, "Invalid event ID")
    }
    const event = await eventRepository.getSingleEventIntoDB(id)

    if(!event){
        throw new AppError(404, "Event not found");
    }

    return event;

}

export const eventService = {
    createEvent,
    getAllEvent,
    getSingleEvent
} 