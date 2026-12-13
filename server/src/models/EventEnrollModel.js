import { Schema, model } from "mongoose";

const enrollSchema = new Schema({
    eventId: {
        type: Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },
    studentId: {
        type: Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },
    teamId: {
        type: Schema.Types.ObjectId,
        ref: "Team",
        required: false,
        default: null
    }
}
,
{
    timestamps:true
})

export const EventEnroll = model("Enrollment",enrollSchema);