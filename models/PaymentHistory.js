import mongoose from "mongoose";

const paymentStatusSchema = new mongoose.Schema(
  {
    paymentId: {
      type: String,
      required: true,
      index: true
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
    },

    

    rawPayload: {
      type: Object   // store webhook payload (optional but useful)
    },

    occurredAt: {
      type: Number,
    
    }
  },
  { timestamps: true }
);

export const PaymentStatusHistory =
  mongoose.model("PaymentStatusHistory", paymentStatusSchema);