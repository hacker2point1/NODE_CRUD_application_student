const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    username: {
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

    address: {
      street: {
        type: String,
        required: true,
      },

      suite: {
        type: String,
        required: true,
      },

      city: {
        type: String,
        required: true,
      },

      zipcode: {
        type: String,
        required: true,
      },

     
    },

    phone: {
      type: String,
      required: true,
    },

    website: {
      type: String,
      required: true,
    },

    company: {
      name: {
        type: String,
        required: true,
      },

      catchPhrase: {
        type: String,
        required: true,
      },

      bs: {
        type: String,
        required: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

const UserModal = mongoose.model("User", userSchema);
module.exports = UserModal