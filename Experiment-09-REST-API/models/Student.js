import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student name is required"],
      trim: true
    },
    age: {
      type: Number,
      required: [true, "Student age is required"],
      min: [1, "Age must be a positive number"]
    },
    rollNo: {
      type: String,
      trim: true
    },
    branch: {
      type: String,
      trim: true,
      default: "ELCE"
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    }
  },
  {
    collection: "students",
    timestamps: true
  }
);

export const Student = mongoose.model("Student", studentSchema);
