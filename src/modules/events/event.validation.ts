import { z } from "zod";

export const createEventSchema = z.object({
    title: z.string().trim().min(1, "Title is required"),
    description: z.string().trim().min(1, "Description is required"),
    category: z.string().trim().min(1, "Category is required"),
    location: z.string().trim().min(1, "Location is required"),

    date: z.iso.datetime({
        message: "Date must be a valid ISO date string"
    }),
    total_seats: z.number({
        message: "Total seats must be a number"
    }).int("Total seats must be an integer").positive("Total seats must be greater than 0"),
    price: z.number().nonnegative("Price cannot be negative").refine((value) => Number.isInteger(value * 100),
        "Price can have maximum 2 decimal places")
});

export const updateEventSchema = z.object({
    title: z.string().trim().min(1).optional(),
    description: z.string().trim().min(1).optional(),
    category: z.string().trim().min(1).optional(),
    date: z.iso.datetime().optional(),
    location: z.string().trim().min(1).optional(),
    total_seats: z.number().int().positive().optional(),
    price: z.number().nonnegative().refine(value => Number.isInteger(value * 100),{
        message:"Price can have maximum 2 decimal places"
    }).optional()
}).strict().refine(data => Object.keys(data).length >0,{
    message:"At least one field is required"
});