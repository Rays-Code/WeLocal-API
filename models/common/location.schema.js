import mongoose from 'mongoose';

const Location_Schema = new mongoose.Schema({
    address: {
        type: String,
        trim: true
    },
    pincode: {
        type: String,
        minLength: 6,
    },
    city: {
        type: String,
        match: /^[A-Za-z\s]+$/,
        trim: true       
    },
    state: {
        type: String,
        match: /^[A-Za-z\s]+$/,
        trim: true
    },
    country: {
        type: String,
        default: "India"
    }
})

export default Location_Schema;