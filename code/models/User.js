import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    login: {
      type: String,
      required: true,
      unique: true,
    },
    githubId: {
      type: String,
    },
    name: {
      type: String,
    },
    email: {
      type: String,
    },
    avatarUrl: {
      type: String,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    lastLogin: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

UserSchema.index({ login: 1 }, { unique: true });

export default mongoose.models.User || mongoose.model("User", UserSchema);