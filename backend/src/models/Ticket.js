import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true,
        index: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        trim: true,
        default: ""
    },

    price: {
        type: Number,
        required: true,
        min: 0,
        validate: {
            validator: Number.isFinite,
            message: "Ticket price must be a finite number."
        }
    },

    totalQuantity: {
        type: Number,
        required: true,
        min: 1,
        validate: {
            validator: Number.isSafeInteger,
            message: "Total quantity must be a positive integer."
        }
    },

    soldQuantity: {
        type: Number,
        default: 0,
        required: true,
        min: 0,
        validate: {
            validator: Number.isSafeInteger,
            message: "Sold quantity must be an integer."
        }
    },

    isActive: {
        type: Boolean,
        default: true,
        required: true
    }
}, {
    timestamps: true
});

ticketSchema.pre("validate", function () {
    if (this.soldQuantity > this.totalQuantity) {
        this.invalidate(
            "soldQuantity",
            "Sold quantity cannot exceed total quantity."
        );
    }
});

ticketSchema.virtual("availableQuantity").get(function () {
    return this.totalQuantity - this.soldQuantity;
});

const Ticket = mongoose.model("Ticket", ticketSchema);

export default Ticket;