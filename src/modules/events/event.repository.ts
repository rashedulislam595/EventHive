import { pool } from "../../config/db";
import type { ICreateEvent, IUpdateEvent } from "./event.interface";

const createEventIntoDB = async (payload: ICreateEvent, organizerId: number) => {

    const { title, description, category, date, location, total_seats, price } = payload;

    const available_seats = total_seats;

    const result = await pool.query(`
        INSERT INTO events(title,description,category,date,location,total_seats,available_seats,price,organizer_id)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *
        `, [title, description, category, date, location, total_seats, available_seats, price, organizerId])
    return result.rows[0];
}

const getAllEventIntoDB = async (search?: string) => {
    if (search) {
        const result = await pool.query(`
            SELECT * FROM events 
            WHERE title ILIKE $1 OR description ILIKE $1
            ORDER BY created_at DESC
            `, [`%${search}%`]);
        return result.rows;
    }

    const result = await pool.query(`
        SELECT * FROM events 
        ORDER BY created_at DESC
        `)
    return result.rows;
}

const getSingleEventIntoDB = async (id: number) => {
    const eventResult = await pool.query(`
        SELECT * FROM events WHERE id = $1
        `, [id]);
    if (eventResult.rowCount === 0) {
        return null;
    }

    const organizerResult = await pool.query(`
        SELECT id, name, email FROM users WHERE id = $1
        `, [eventResult.rows[0].organizer_id]);

    const event = {
        ...eventResult.rows[0],
        "organizer": organizerResult.rows[0]
    }

    return event;
}

const getEventByIdIntoDB = async(id:number)=>{
    const result = await pool.query(`
        SELECT * FROM events WHERE id=$1
        `,[id]);
    return result.rows[0]
}

const getSoldTicketsIntoDB = async(eventId: number)=>{
    const result = await pool.query(`
        SELECT COALESCE(SUM(tickets_booked),0) AS sold 
        FROM bookings 
        WHERE event_id = $1 AND status = 'confirmed'
        `,[eventId]);
    return Number(result.rows[0].sold)
}

const updateEventIntoDB = async(id: number, payload: IUpdateEvent, availableSeats?:number)=>{
    const fields = {...payload};
    
    if(availableSeats !== undefined){
        Object.assign(fields,{
            available_seats : availableSeats
        });
    };

    const entries = Object.entries(fields);
    const values = entries.map(([_,value])=>value);

    const setQuery = entries.map(([key],index)=>`${key} = $${index + 1}`).join(", ");

    values.push(id);

    const result = await pool.query(`
        UPDATE events 
        SET ${setQuery}, updated_at = NOW()
        WHERE id=$${values.length} RETURNING *
        `,values);
    return result.rows[0];
};

const getConfirmedBookingsIntoDB = async(eventId: number)=>{
    const result = await pool.query(`
        SELECT id
        FROM bookings
        WHERE event_id = $1 AND status = 'confirmed'
        `,[eventId]);
    return result.rows;
}

const deleteEventIntoDB = async(id: number)=>{
    const result = await pool.query(`
        DELETE FROM events WHERE id = $1 RETURNING *
        `,[id]);
    return result.rows[0];
}

export const eventRepository = {
    createEventIntoDB,
    getAllEventIntoDB,
    getSingleEventIntoDB,
    getEventByIdIntoDB,
    getSoldTicketsIntoDB,
    updateEventIntoDB,
    getConfirmedBookingsIntoDB,
    deleteEventIntoDB
}