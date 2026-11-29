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

export const eventService = {
    createEvent,
    getAllEvent
} 