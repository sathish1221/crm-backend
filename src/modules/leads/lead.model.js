import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
      maxlength: 150,
    },
    phone: { type: String, trim: true, default: "", maxlength: 30 },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "lost"],
      default: "new",
      index: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      default: null,
      index: true,
    },
    notes: { type: String, trim: true, maxlength: 2000, default: "" },
    deletedAt: { type: Date, default: null, index: true },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

leadSchema.index({ name: "text", email: "text", phone: "text" });
leadSchema.index({ deletedAt: 1, status: 1, createdAt: -1 });

export const Lead = mongoose.model("Lead", leadSchema);
