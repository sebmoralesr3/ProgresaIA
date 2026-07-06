import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    username: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, default: "" },
    googleId: { type: String, unique: true, sparse: true },
    authProvider: { type: String, enum: ["credentials", "google"], default: "credentials" }
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
