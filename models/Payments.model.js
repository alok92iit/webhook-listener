import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    paymentId: {
      type: String,
      required: true,
      index: true,
      unique: true,
    },
    
    amount: {
      type: Number,
      required: true
    },
    capturedAt: {
      type: Number,
      required: true
    },

    currency: {
      type: String,
      required: true,
      uppercase: true
    },

    status: {
      type: String,
      enum: [
        "created",
        "authorized",
        "captured",
        "failed",
        "refunded"
      ],
      required: true
    }
  },
  { timestamps: true }
);

export const Payments = mongoose.model("Payments", paymentSchema);
