import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({

    organizerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Organizer is required."],
        index: true
    },

    title: {
        type: String,
        required: [true, "Event title is required."],
        trim: true,
        maxlength: [160, "Event title cannot exceed 160 characters."]
    },

    description: {
        type: String,
        required: [true, "Event description is required."],
        trim: true,
        maxlength: [5000, "Description cannot exceed 5000 characters."]
    },

    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: [true, "Category is required."],
        index: true
    },

    venueId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Venue",
        required: [true, "Venue is required."],
        index: true
    },

    startTime: {
        type: Date,
        required: [true, "Event start time is required."]
    },

    endTime: {
        type: Date,
        required: [true, "Event end time is required."]
    },

    capacity: {
        type: Number,
        required: [true, "Event capacity is required."],
        min: [1, "Event capacity must be at least 1."],
        validate: {
            validator: Number.isSafeInteger,
            message: "Event capacity must be a positive integer."
        }
    },

    imageUrl: {
        type: String,
        trim: true,
        default: "",
        maxlength: [2048, "Image URL is too long."]
    },

    status: {
        type: String,
        enum: {
            values: ["draft", "published", "cancelled"],
            message: "Invalid event status."
        },
        default: "draft",
        required: true
    }

}, {
    timestamps: true
});

eventSchema.pre("validate", function () {

    if (
        this.startTime &&
        this.endTime &&
        this.endTime <= this.startTime
    ) {
        this.invalidate(
            "endTime",
            "Event end time must be later than start time."
        );
    }

});

eventSchema.index({
    status: 1,
    startTime: 1
});

const Event = mongoose.model("Event", eventSchema);

export default Event;