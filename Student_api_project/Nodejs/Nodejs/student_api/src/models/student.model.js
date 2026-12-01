const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2 },
    course: { type: String, required: true, trim: true },
    year: {
      type: String,
      required: true,
      trim: true,
      enum: {
        values: ["1", "2", "3", "4", "5"],
        message: "Year must be a whole number between 1 and 5."
      }
    },
    profile_image: { type: String, default: "" },
    image_public_id: { type: String, default: "" }
  },
  {
    timestamps: true
  }
);

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
