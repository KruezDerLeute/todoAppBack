import mongoose, { Document } from "mongoose";

interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, lowercase: true, required: true },
    password: { type: String, required: true },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } },
);

const User = mongoose.model<IUser>("User", userSchema);
export default User;
