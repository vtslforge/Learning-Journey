import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  age: Number,
});

export const userSchema = mongoose.model("userSchema",UserSchema)