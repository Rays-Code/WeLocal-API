import { z } from "zod";
import Handyman_Services from "../../data/handyman-services.data.js";

export const Service_Provider_Register_Schema = z.object({
    first_name: z.string(),
    last_name: z.string(),
    email: z.email({ message: "Invalid email address" }),
    password: z.string()
    .min(8, "Password must be at least 8 characters long")
    .max(32, "Password must be at most 32 characters long")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[a-z]/, "Must contain at least one lowercase letter")
    .regex(/[0-9]/, "Must contain at least one number"),
    service_provided: z.enum(Handyman_Services),
    pincode: z.string()
});

export const Service_Provider_Register_Schema_Google = z.object({
    first_name: z.string(),
    last_name: z.string(),
    email: z.email({ message: "Invalid email address" })
})