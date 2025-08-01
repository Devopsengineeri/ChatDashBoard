const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userName: { type: String },
  email: { type: String, uniqe: true },
  password: { type: String },
  phoneNumber: { type: Number },
  newPassword: { type: String },
  role: { type: String },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
