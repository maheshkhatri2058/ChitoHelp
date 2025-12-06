import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  name: String,
  role: String,
  email: String,
  status: String,
  skills: [String],
  priority_level: Number,
  assigned_tickets: Number
});

export default mongoose.model("Employee", employeeSchema);
