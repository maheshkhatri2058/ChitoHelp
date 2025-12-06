import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, enum: ["admin", "employee", "user"], default: "user" },
  employeeRef: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    default: null
  }
});

// FIX: prevents OverwriteModelError
export default mongoose.models.User || mongoose.model("User", userSchema);
