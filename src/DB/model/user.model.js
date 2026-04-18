import { type } from "node:os";

export const userModel = [
    {
        otpHash: String,
        otpExpiresAt: Date,
        isVerfied: {
            type: Boolean,
            default: false
        ,
        type: String,
        required: true,
        unique: true,
        default: "user"

    }
    }
]