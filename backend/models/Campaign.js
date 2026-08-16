import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        name: {
            type: String,
            required: true
        },
        template: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Template",
            required: true
        },
        contacts: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Contact"
            }
        ],
        scheduledAt: {
            type: Date
        },
        status: {
            type: String,
            enum: ["Pending", "Sent"],
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model("Campaign", campaignSchema);