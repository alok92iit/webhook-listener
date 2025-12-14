import express from "express"
import webhook from "./webhook.js"
import payment from "./payment.js"
import { verifySignature } from "../utils/middlewares.js"
const routes=express.Router()

routes.use("/webhook",webhook)
routes.use("/payments",payment)

export default routes
