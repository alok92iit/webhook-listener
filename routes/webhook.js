import express from 'express'
import { webhookRes } from '../controllers/webhook.controller.js'
import { generateSignature } from '../controllers/payment.controller.js'
import { verifySignature } from '../utils/middlewares.js'

const webhook=express.Router()

webhook.route("/payments")
       .post(verifySignature ,webhookRes)

webhook.route("/signature",(req,res)=>res.status(200).json({data:[]}))
    .post(generateSignature)

export default webhook