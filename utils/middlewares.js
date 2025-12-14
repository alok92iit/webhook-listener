import crypto from "crypto"
export function verifySignature(req, res, next) {
    const signature = req.header("X-Razorpay-Signature");
    if (!signature) {
        return res.status(403).json({ msg: "Forbidden error" })
    }
    const expected = crypto
    .createHmac("sha256", process.env.SECRET)
    .update(req.rawBody)
    .digest("hex");

    if (expected.length !== signature.length) {
        return res.status(403).json({ error: "Invalid signature" });
    }
    const valid = crypto.timingSafeEqual(
    Buffer.from(expected, "utf8"),
    Buffer.from(signature, "utf8")
  );
    if (!valid) {
        return res.status(403).json({ error: "Invalid signature" });
    }
    else {
        return next()
    }
}