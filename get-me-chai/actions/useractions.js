// app/actions/initiatePayment.js
"use server";

import Razorpay from "razorpay";
import connectDB from "@/app/db/connectDb";
import Payment from "@/app/models/Payment";

export const initiate = async (amount, to_username, paymentform) => {
  await connectDB();

  const instance = new Razorpay({
    key_id: process.env.KEY_ID,
    key_secret: process.env.KEY_SECRET,
  });

  const options = {
    amount: parseInt(amount) * 100, // Razorpay expects paise
    currency: "INR",
    receipt: `receipt_${Date.now()}`,
    notes: {
      to_user: to_username,
      name: paymentform.name,
      message: paymentform.message,
    },
  };

  const order = await instance.orders.create(options);

  await Payment.create({
    oid: order.id,
    amount: amount,
    to_user: to_username,
    name: paymentform.name,
    message: paymentform.message,
  });

  return order;
};
