import mongoose, { Mongoose } from "mongoose";
import account_statuses from "../../data/account-statuses.data.js";
import Location_Schema from "../common/location.schema.js";

const User_Schema = new mongoose.Schema({
    user_id: {
        type: String,
        required: [true, "UserId is mandatory"],
        minLength:16,
        unique: true,
        index: true
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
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
        match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
        index: true
    },
    password: {
        type: String,
        minLength: 8,
    },
    phone:{
        type: String,
        minLength: 10,
        unique: true,
        sparse: true
    },
    location: {
        type: Location_Schema,
        default: () => ({})
    },
    bookings: [{
        type: String,
        default: () => ([])
    }],
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    rating_count: {
        type: Number,
        min: 0,
        default: 0
    },
    status: {
        type: String,
        enum: account_statuses,
        default: "incomplete"
    },
}, { timestamps: true })

const Users = mongoose.model("Users", User_Schema);

export default Users;