import mongoose from "mongoose";

const Blacklisted_Token_Schema = new mongoose.Schema({
    token: {
        type: String,
        required: true,
        unique: true
    },
    type: {
        type: String,
        enum: ["user", "service provider"]
    }, 
    expiresAt: {
        type: Date,
        required: true
    },
}, {
    timestamps: true
});

// Applying TTL Index on expiresAt field - will be deleted in 0 seconds after expiry of their expiresAt timestamp.
Blacklisted_Token_Schema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Blacklisted_Token = mongoose.model("Blacklisted_Token", Blacklisted_Token_Schema);

export default Blacklisted_Token;