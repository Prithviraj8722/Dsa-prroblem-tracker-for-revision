const mongoose = require("mongoose");

const RevisionSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    completed: { type: Boolean, default: false },
    completedDate: { type: Date, default: null }
  },
  { _id: false }
);

const ProblemSchema = new mongoose.Schema(
  {
    problemName: {
      type: String,
      required: [true, "Problem name is required"],
      trim: true
    },
    topic: {
      type: String,
      required: [true, "Topic is required"],
      trim: true
    },
    problemLink: {
      type: String,
      default: "",
      trim: true
    },
    solvedDate: {
      type: Date,
      required: [true, "Solved date is required"],
      default: Date.now
    },
    notes: {
      type: String,
      default: ""
    },
    revision1: {
      type: RevisionSchema,
      required: true
    },
    revision2: {
      type: RevisionSchema,
      required: true
    },
    revision3: {
      type: RevisionSchema,
      required: true
    },
    revision4: {
      type: RevisionSchema,
      required: true
    },
    nextRevisionDate: {
      type: Date,
      default: null
    },
    status: {
      type: String,
      enum: ["In Progress", "Completed"],
      default: "In Progress"
    }
  },
  {
    timestamps: true
  }
);

ProblemSchema.index({ problemName: "text", topic: 1 });
ProblemSchema.index({ nextRevisionDate: 1, status: 1 });

module.exports = mongoose.model("Problem", ProblemSchema);
