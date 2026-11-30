import { pool } from "../../config/db";
import type { ICreateBooking } from "./booking.interface";

const getEventById = async(id: number)=>{
    const result = await pool.query(`
        SELECT * FROM events WHERE id = $1
        `,[id]);
    return result.rows[0];
};

const updateAvailableSeats = async(eventId: number, ticketsBooked: number) =>{
    const result = await pool.query(`
        UPDATE events
        SET available_seats = available_seats - $1,
        updated_at = NOW()
        
        WHERE id = $2 AND available_seats >= $1 RETURNING id
        `,[ticketsBooked,eventId])
    return result.rowCount;
}

const createBooking =async(payload:ICreateBooking)=>{
    const result = await pool.query(`
        INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price) 
        VALUES ($1, $2, $3, $4) RETURNING *
        `,[payload.event_id, payload.attendee_id, payload.tickets_booked, payload.total_price]);
    return result.rows[0]
}

export const bookingRepository ={
    getEventById,
    updateAvailableSeats,
    createBooking
}