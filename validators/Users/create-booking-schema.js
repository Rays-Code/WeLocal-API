import z from "zod";
import week_days from "../../data/week-days.data.js";
import time_slots from "../../data/time-slots.data.js";

export const User_Create_Booking_Schema = z.object({
    service_provider_id: z.string(),
    date_timing_details: z.object({
        date: z.coerce.date(),
        slot_day: z.enum(week_days),
        slot_time: z.enum(time_slots)
    }),
    location: z.object({
        address: z.string().trim(),
        pincode: z.string().min(6),
        city: z.string().trim().regex(/^[A-Za-z\s]+$/),
        state: z.string().trim().regex(/^[A-Za-z\s]+$/),
        country: z.string().trim().regex(/^[A-Za-z\s]+$/)
    }) 
})

export default User_Create_Booking_Schema;