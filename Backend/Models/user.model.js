import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // ✅ Corrected "require" to "required"
    },
    email: {
      type: String,
      required: true, // ✅ Corrected
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true, // ✅ Corrected
    },
    cartItems: {
      type: Object,
      default: {},
    },
  },
  {
    minimize: false,
    timestamps: true, // ✅ Adds createdAt and updatedAt
  }
);

const User = mongoose.model("User", userSchema); // ✅ Capitalized model name (convention)

export default User;
