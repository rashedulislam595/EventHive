import AppError from "../../utils/AppError";
import type { IBooking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

const bookEvent = async(attendeeId:number, payload:IBooking)=>{
    const event = await bookingRepository.getEventById(payload.event_id);

    if(!event){
        throw new AppError(404,"Event not found");
    }

    // organizers cannot book their own events
    if(event.organizer_id === attendeeId){
        throw new AppError(403,"You cannot book your own event");
    }

    // check event date 
    if(new Date(event.date).getTime() <= Date.now()){
        throw new AppError(400,"Event has already passed")
    };

    // check available seats
    if(event.available_seats < payload.tickets_booked){
        throw new AppError(400,"Insufficient available seats");
    }

    // total price
    const totalPrice = Number(event.price) * payload.tickets_booked;

    // update seats
    const updated = await bookingRepository.updateAvailableSeats(payload.event_id, payload.tickets_booked);

    if(!updated){
        throw new AppError(400,"Insufficient available seats");
    }

    const booking = await bookingRepository.createBooking({
        event_id:payload.event_id,
        attendee_id:attendeeId,
        tickets_booked:payload.tickets_booked,
        total_price:totalPrice
    });

    return booking;
}

export const bookingService ={
    bookEvent,
}