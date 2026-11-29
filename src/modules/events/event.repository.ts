import { pool } from "../../config/db";
import type { ICreateEvent } from "./event.interface";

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

export const eventRepository = {
    createEventIntoDB,
    getAllEventIntoDB,
    getSingleEventIntoDB
}