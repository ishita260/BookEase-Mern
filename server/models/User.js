
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    username: {
      type: String,
      trim: true,
      default: "",
    },

    bio: {
      type: String,
      trim: true,
      default: "",
    },

    // User Wishlist
    wishlist: [
      {
        id: {
          type: String,
          required: true,
        },
        title: {
          type: String,
          required: true,
        },
        author: {
          type: String,
          default: "",
        },
        image: {
          type: String,
          default: "",
        },
        rating: {
          type: Number,
          default: 0,
        },
        genre: {
          type: String,
          default: "General",
        },
        year: {
          type: String,
          default: "",
        },
        pages: {
          type: Number,
          default: 0,
        },
        summary: {
          type: String,
          default: "",
        },
        source: {
          type: String,
          default: "local",
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;
