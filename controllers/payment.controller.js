
import crypto from "crypto"
import { Payments } from "../models/Payments.model.js";
import { PaymentStatusHistory } from "../models/PaymentHistory.js";
export const generateSignature=async(req,res)=>
{
    const signature = crypto
  .createHmac("sha256", process.env.SECRET)
  .update(req.rawBody)
  .digest("hex");

  return res.status(200).json({data:signature})
}

export const allPayments=async(req,res)=>
{
    
    const allPayments=await Payments.find({})
   return res.status(200).json({data:allPayments})

}


export const paymentHistory=async(req,res)=>{
    const {id}=req.params
    const allPayments=await PaymentStatusHistory.find({paymentId:id})
    return res.status(200).json({data:allPayments})
}