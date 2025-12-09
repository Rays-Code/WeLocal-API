import z from "zod";
import Handyman_Services from "../../data/handyman-services.data.js";
import week_days from "../../data/week-days.data.js";
import time_slots from "../../data/time-slots.data.js";

const Service_Provider_Update_Schema = z.object({
    first_name: z.string().min(1).optional(),
    last_name: z.string().min(1).optional(),
    email: z.email({ message: "Invalid email address"}).optional(),
    old_password: z.string()
        .min(8, "Password must be at least 8 characters long")
        .max(32, "Password must be at most 32 characters long")
        .regex(/[A-Z]/, "Must contain at least one uppercase letter")
        .regex(/[a-z]/, "Must contain at least one lowercase letter")
        .regex(/[0-9]/, "Must contain at least one number")
        .optional(),
    new_password: z.string()
        .min(8, "Password must be at least 8 characters long")
        .max(32, "Password must be at most 32 characters long")
        .regex(/[A-Z]/, "Must contain at least one uppercase letter")
        .regex(/[a-z]/, "Must contain at least one lowercase letter")
        .regex(/[0-9]/, "Must contain at least one number")
        .optional(),
    phone: z.number().optional(),
    location: z.object({
        address: z.string().min(1).optional(),
        pincode: z.string().min(1).optional(),
        city: z.string().min(1).optional(),
        state: z.string().min(1).optional(),
        country: z.string().min(1).optional()
        }),
    service_provided: z.enum(Handyman_Services).optional(),
    service_fee: z.number().min(350, { message: "Minimum price must be at least 350" }).optional(),
    appointments: z.object({
        availability_preference: z.object({
            days_working: z.array(z.enum(week_days)),
            slots_working_per_day: z.array(z.enum(time_slots))
        })
    }).optional()    
});

export default Service_Provider_Update_Schema;