const mongoose = require("mongoose");

const ActivityLogSchema = new mongoose.Schema(
  {
    dateStr: {
      type: String, // YYYY-MM-DD format (local date)
      required: true,
      unique: true,
      index: true
    },
    solvedCount: {
      type: Number,
      default: 0
    },
    revisionCount: {
      type: Number,
      default: 0
    },
    masteredCount: {
      type: Number,
      default: 0
    },
    problemIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Problem"
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("ActivityLog", ActivityLogSchema);
