import express from 'express'
import { Payments } from '../models/Payments.model.js'
import { allPayments, paymentHistory } from '../controllers/payment.controller.js'


const payment=express.Router()


payment.route("/")
    .get(allPayments)


payment.route("/:id/events")
    .get(paymentHistory)




    



export default payment