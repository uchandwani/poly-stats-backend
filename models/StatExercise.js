import mongoose from "mongoose";

const StatExerciseSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },

  // Control modes
  generateRandomData: { type: Boolean, default: false },
  isRawData: { type: Boolean, default: false },
  generateRandomRawData: { type: Boolean, default: false },

  // Static grouped data
  classIntervals: [[Number]],     // e.g., [[10, 20], [20, 30]]
  frequencies: [Number],          // e.g., [3, 5, 7]

  // Generated grouped data
  dataGeneration: {
    dataCount: Number,
    minValue: Number,
    maxValue: Number,
    intervalSize: Number,
    distribution: {
      type: String,
      enum: ['uniform', 'normal'],
      default: 'uniform'
    },
    decimalPlaces: { type: Number, default: 0 }
  },

  // Static raw data
  rawValues: [Number],

  // Generated raw data
  rawDataGeneration: {
    dataCount: Number,
    minValue: Number,
    maxValue: Number,
    distribution: {
      type: String,
      enum: ['uniform', 'normal'],
      default: 'uniform'
    },
    decimalPlaces: { type: Number, default: 0 }
  },

  // Shared metadata
  instructions: [String],
  summaryTitle: String,
  tableColumns: [String],
  analysisPrompt: String
}, { collection: "statexercises" }); // Explicit new collection

const StatExercise = mongoose.models.StatExercise || mongoose.model("StatExercise", StatExerciseSchema);
export default StatExercise;
