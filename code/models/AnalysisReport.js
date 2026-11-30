import mongoose from "mongoose";

const AnalysisReportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    login: {
      type: String,
      required: true,
    },
    profile: {
      type: Object,
      required: true,
    },
    statistics: {
      type: Object,
    },
    score: {
      type: Number,
    },
    breakdown: {
      type: Object,
    },
    scoringMethod: {
      type: Object,
    },
    coverage: {
      type: Number,
      default: 0,
    },
    aiAvailable: {
      type: Boolean,
      default: false,
    },
    insights: {
      type: Object,
    },
    repositories: {
      type: Array,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

AnalysisReportSchema.index({ user: 1, generatedAt: -1 });

export default mongoose.models.AnalysisReport || mongoose.model(
  "AnalysisReport",
  AnalysisReportSchema
);