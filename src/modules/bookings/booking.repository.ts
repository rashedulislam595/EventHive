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

const getUserBookingsIntoDB = async(attendeeId: number)=>{
    const result = await pool.query(`
        SELECT 
        b.id,
        e.id AS event_id,
        e.title,
        e.date,
        e.location,
        b.tickets_booked,
        b.total_price,
        b.status,
        b.created_at
        FROM bookings AS b
        JOIN events AS e ON b.event_id = e.id
        WHERE b.attendee_id = $1
        ORDER BY b.created_at DESC
        `,[attendeeId]);

    return result.rows;
};

const getBookingIdIntoDB = async(id:number)=>{
    const result = await pool.query(`
        SELECT 
        b.*,
        e.date AS event_date
        
        FROM bookings AS b
        JOIN events AS e ON b.event_id = e.id
        WHERE b.id = $1
        `,[id]);
    return result.rows[0];
}

const cancelBookingIntoDB = async(id:number)=>{
    const result = await pool.query(`
        UPDATE bookings 
        SET status = 'cancelled',
        updated_at = NOW()
        WHERE id = $1 RETURNING *
        `,[id]);
    return result.rows[0];
};

const restoreAvailableSeatsIntoDB = async(eventId: number, ticketsBooked: number)=>{
    const result = await pool.query(`
        UPDATE events
        SET available_seats = available_seats + $1,
        updated_at = NOW()
        WHERE id = $2 RETURNING *
        `,[ticketsBooked,eventId]);
    return result.rows[0];
}

export const bookingRepository ={
    getEventById,
    updateAvailableSeats,
    createBooking,
    getUserBookingsIntoDB,
    getBookingIdIntoDB,
    cancelBookingIntoDB,
    restoreAvailableSeatsIntoDB
}