import mongoose from "mongoose";

const couponSchema = new mongoose.Schema({

    couponCode: {
        type: String,
        required: true
    },

    couponDiscount: {
        type: Number,
        required: true
    },

    isActive: {
        type: Boolean,
        required: true,
        default: true
    },
    isAssignedToAll: {
        type: Boolean,
        default: false
    },
    assignedUsers: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        status: {
            type: String,
            enum: ['assigned', 'used', 'expired'],
            default: 'assigned'
        }
    }]
}, {
    timestamps: true
})

const Coupon = mongoose.model("coupon", couponSchema)

export default Coupon