import { PaymentStatusHistory } from "../models/PaymentHistory.js"
import { Payments } from "../models/Payments.model.js"


export const webhookRes = async (req, res) => {
    try {
        const payload = req.body
        const {
            id: paymentId,
            status,
            amount,
            currency
        } = payload?.payload?.payment.entity
        let timestamps = payload?.created_at


        await PaymentStatusHistory.findOneAndUpdate({ paymentId,status },{
            paymentId,
            status,

            rawPayload: payload,
            occurredAt:timestamps
        }, { upsert: true });

        await Payments.findOneAndUpdate(
            { paymentId },
            {
                paymentId,

                amount,
                currency,
                status,
                capturedAt: timestamps
            },
            { upsert: true }
        );

        return res.status(200).json({
            message: "Webhook processed successfully"
        });


    }

    catch (error) {

        if (error.code === 11000) {
            return res.status(200).json({
                message: "Duplicate event ignored"
            });
        }
        else {
            return res.status(400).json({ message: "Invalid payload" })
        }
    }
}