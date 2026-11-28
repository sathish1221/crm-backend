import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    industry: { type: String, trim: true, maxlength: 100, default: "" },
    location: { type: String, trim: true, maxlength: 150, default: "" },
    website: { type: String, trim: true, default: "" },
    description: { type: String, trim: true, maxlength: 1000, default: "" },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

companySchema.index({ name: 1 });
companySchema.index({ name: "text", industry: "text", location: "text" });

export const Company = mongoose.model("Company", companySchema);
