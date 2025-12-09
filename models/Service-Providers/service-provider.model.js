import mongoose from "mongoose";
import Handyman_Services from "../../data/handyman-services.data.js";
import time_slots from "../../data/time-slots.data.js";
import week_days from "../../data/week-days.data.js";
import account_statuses from "../../data/account-statuses.data.js";
import Location_Schema from "../common/location.schema.js";

const Appointment_Day_Schema = new mongoose.Schema({
    date: {
        type: String,
        index: true
    },
    orders: {
        type: [String],
        default: () => ([])      
    }
})

const Appointment_Preference_Schema = new mongoose.Schema({
    days_working: {
        type: [String],
        enum: week_days,
        default: []
    },
    slots_working_per_day: {
        type: [String],
        enum: time_slots,
        default: []
    }
}) 

const Service_Provider_Schema = new mongoose.Schema({
    service_provider_id: {
        type: String,
        required: [true, "ServiceProviderId is mandatory"],
        minLength:16,
        unique: true,
        index: true
    },
    first_name: {
        type: String,
        minLength: 2,
        maxLength: 26,
    },
    last_name: {
        type: String,
        minLength: 2,
        maxLength: 26,
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
    },
    password: {
        type: String,
        minLength: 8,
    },
    phone: {
        type: String,
        minLength: 10,
        unique: true,
        sparse: true
    },
    location: {
        type: Location_Schema,
        default: () => ({})
    },
    service_provided: {
        type: String,
        enum: Handyman_Services
    },
    service_fee: {
        type: Number,
        min: [350, "Minimum price must be at least 350"],
    },
    appointments: {
        availability_preference: {
            type: Appointment_Preference_Schema,
            default: () => ({})
        },
        appointments_booked: {
            type: [Appointment_Day_Schema],
            default: () => []
        }
    },
    rating: {
        type: Number,
        min: 1,
        max: 5
    },
    rating_count: {
        type: Number,
        min: 0
    },  
    status: {
        type: String,
        enum: account_statuses
    },
}, { timestamps: true })

const Service_Providers = mongoose.model("Service_Providers", Service_Provider_Schema);

export default Service_Providers;