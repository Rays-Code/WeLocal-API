import mongoose from "mongoose";
import Handyman_Services from "../../data/handyman-services.data.js";
import time_slots from "../../data/time-slots.data.js";
import week_days from "../../data/week-days.data.js";
import Location_Schema from "../common/location.schema.js";
import Order_Statuses from "../../data/order-statuses.data.js";
import Appointment_Statuses from "../../data/appointment-status.data.js";

const Date_Timing_Details_Schema = new mongoose.Schema({
        date: {
            type: Date,
            required: true,
            index: true
        },
        slot_day: {
            type: String,
            enum: week_days,
            required: true
        },
        slot_time: {
            type: String,
            enum: time_slots,
            required: true
        }
})

const Orders_Schema = new mongoose.Schema({
    order_id: {
        type: String,
        minLength: 16,
        required: true,
        unique: true,
        index: true
    },
    user_id: {
        type: String
    },
    service_provider_id: {
        type: String
    },
    service_provided: {
        type: String,
        enum: Handyman_Services
    },
    service_fee: {
        type: Number,
        min: [350, "Minimum price must be at least 350"],
        required: true
    },
    platform_fee: {
        type: Number,
        default: 20,
    },
    tax: {
        type: Number,
        min: 0,
        max: 100,
        required: true
    },
    total: {
        type: Number,
        min: 0,
        required: true
    },
    date_timing_details: {
        type: Date_Timing_Details_Schema,
        default: () => ({})
    },
    location: {
        type: Location_Schema,
        default: () => ({})
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        default: null
    },
    order_status: {
        type: String,
        enum: Order_Statuses
    },
    appointment_status: {
        type: String,
        enum: Appointment_Statuses
    }
}, { timestamps: true });

const Orders = mongoose.model("Orders", Orders_Schema);

export default Orders;