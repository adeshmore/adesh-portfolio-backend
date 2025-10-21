import { Schema, model } from "mongoose";

interface IUser {
  email: string;
  password: string; // hashed
}

const userSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

export default model<IUser>("User", userSchema);
