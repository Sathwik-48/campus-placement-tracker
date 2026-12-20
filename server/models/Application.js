
import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },
    company: {
      type: String,
      required: true,
      trim: true
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["Applied", "Assessment", "Interview", "Selected", "Rejected"],
      default: "Applied"
    },
    applicationDate: {
      type: Date,
      default: Date.now
    },
    interviewDate: {
      type: Date
    },
    notes: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;
