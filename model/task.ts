import mongoose, { Document } from "mongoose";

export interface ITask extends Document {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in-progress" | "completed";
  category: string;
  deadline: Date;
  user: mongoose.Types.ObjectId;
  createdAt: Date;
  modifiedAt: Date;
}

const taskSchema = new mongoose.Schema<ITask>(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
    category: { type: String, default: "" },
    deadline: { type: Date },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: "modifiedAt" } },
);

const Task = mongoose.model<ITask>("Task", taskSchema);
export default Task;
