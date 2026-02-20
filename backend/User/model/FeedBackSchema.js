import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    category: {
      type: String,
      enum: ["General", "Bug", "Feature Request", "Complaint", "Other"],
      default: "General",
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
      minlength: [5, "Message must be at least 5 characters long"],
    },

    rating: {
      type: Number,
      min: [1, "Rating must be at least 1"],
      max: [5, "Rating cannot exceed 5"],
      default: 0,
    },

    status: {
      type: String,
      enum: ["unread", "read", "responded"],
      default: "unread",
    },

    response: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Feedback", feedbackSchema);