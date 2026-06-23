const mongoose = require("mongoose");
const { type } = require("../utils/employeeValidation");

const schema = mongoose.Schema;

const StudentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    age: {
      type: Number,
      required: true,
    },

    course: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    mobile: {
      type: String,
      required: true,
    },
    password:
    {
      type:String,
      require:true
    }
  },
  {
    timestamps: true,
  },
);
const StudentModal = mongoose.model("student", StudentSchema);
module.exports = StudentModal;
