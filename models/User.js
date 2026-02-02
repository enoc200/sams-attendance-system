import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    clerkId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      index: true,
    },
    firstName: {
      type: String,
      trim: true,
    },

    lastName: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: ["student", "lecturer", "admin"],
      default: "student",
      index: true,
    },
    registrationNumber: {
      type: String,
      unique: true,
      sparse: true, 
    },

    department: {
      type: String,
    },

    faculty: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },

   
    lastSignInAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);


UserSchema.index({ clerkId: 1 });
UserSchema.index({ role: 1 });

export default mongoose.models.User ||
  mongoose.model("User", UserSchema);
