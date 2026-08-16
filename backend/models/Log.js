import mongoose from "mongoose";

const logSchema = new mongoose.Schema(
    {
        campaign: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Campaign"
        },
        contact: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Contact"
        },
        status: {
            type: String,
            enum: ["Success", "Failed"]
        },
        message: String
    },
    {
        timestamps: true
    }
);

export default mongoose.model("Log", logSchema);