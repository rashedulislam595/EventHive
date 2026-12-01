import AppError from "../../utils/AppError";
import type { ICreateEvent, IUpdateEvent } from "./event.interface";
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

const updateEvent = async(id: number, organizerId : number, payload: IUpdateEvent)=>{
    const event = await eventRepository.getEventByIdIntoDB(id);

    if(!event){
        throw new AppError(404, "Event not found");
    }

    // check ownership
    if(event.organizer_id !== organizerId){
        throw new AppError(403, "You are not allowed to update this event")
    }

    let availableSeats : number | undefined;

    // adjust seats only if total_seats is provided
    if(payload.total_seats !== undefined){
        const soldTickets = await eventRepository.getSoldTicketsIntoDB(id);

        availableSeats = payload.total_seats - soldTickets;

        if(availableSeats <0){
            throw new AppError(400,"Total seats cannot be less than tickets already sold");
        }
    }

    const updateEvent = await eventRepository.updateEventIntoDB(id,payload,availableSeats);

    return updateEvent;
};

const deleteEvent = async(id: number, organizerId : number)=>{
    const event = await eventRepository.getEventByIdIntoDB(id);

    if(!event){
        throw new AppError(404, "Event not found");
    };

    if(event.organizer_id !== organizerId){
        throw new AppError(403, "You are not allowed to delete this event")
    }

    const confirmedBooking = await eventRepository.getConfirmedBookingsIntoDB(id);

    if(confirmedBooking.length > 0){
        throw new AppError(400, "Cannot delete event with confirmed bookings");
    };

    const result = await eventRepository.deleteEventIntoDB(id);
    
    return result;
};

export const eventService = {
    createEvent,
    getAllEvent,
    getSingleEvent,
    updateEvent,
    deleteEvent
}