import mongoose from "mongoose";

const ExerciseSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },           // Unique exercise identifier
  title: { type: String, required: true },                        // Title shown in list

  // Classification
  type: { type: String, default: "other" },                       // e.g., "mean", "sd", "range"
  subtype: { type: String, default: "grouped" },                  // e.g., "grouped", "discrete"
  statMeasure: { type: String, required: true },                  // Key to identify stat engine

  // For manually entered exercises only
  intervals: { type: [[Number]], default: [] },                   // [[10, 20], [20, 30]]
  frequencies: { type: [Number], default: [] },                   // [5, 7, 4]

  // For generated exercises (used if inputType is "generated")
  inputType: {
    type: String,
    enum: ["manual", "generated"],
    default: "manual"
  },
  generateInputs: {
    type: mongoose.Schema.Types.Mixed,                            // { min, max, count, spread (optional) }
    default: {}
  },

  // Display metadata
  problemDescription: { type: String, default: "" },
  summaryTitle: { type: String, default: "Summary Statistics" },
  headerTitle: { type: String, default: "Problem Data Table" },
  chartTitle: { type: String, default: "Distribution Chart" },
  dataTableLabel: { type: String, default: "Data Table" },

  // Guidance
  analysisPrompt: { type: String, default: "" },
  instructions: { type: [String], default: [] },

  // Admin / tagging
  isActive: { type: Boolean, default: true },
  tags: { type: [String], default: [] }

}, {
  timestamps: true
});

export default mongoose.model("Exercise", ExerciseSchema);
