
import mongoose from "mongoose";
import { Donegal_One } from "next/font/google";
const { Schema, model, models } = mongoose;

const paymentSchema = new Schema({
  name: { type: String, required: true },
  to_user: { type: String, required: true },
  oid: { type: String, required: true, unique: true },
  message: { type: String, required: true },
  amount: { type: Number, required: true },
  createdat: { type: Date, default: Date.now },
  updatedat: { type: Date, default: Date.now },
  done: { type: Boolean, default: false },
});

export default models?.Payment || model("Payment", paymentSchema);