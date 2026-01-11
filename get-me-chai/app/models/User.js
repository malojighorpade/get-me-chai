import mongoose from "mongoose";
import { Schema, model, models } from "mongoose";

const userSchema = new Schema({
  name: { type: String, },
  email: { type: String, required: true, unique: true },
  profilepic: { type: String },
  username: { type: String, required: true, unique: true },
    coverpic: { type: String },
    createdat : { type: Date, default: Date.now },
    updatedat: { type: Date, default: Date.now },
  // Add any additional fields you need
});



export default mongoose.models?.User || model("User", userSchema);
