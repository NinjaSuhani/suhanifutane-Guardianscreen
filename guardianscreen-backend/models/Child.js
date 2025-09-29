const mongoose = require("mongoose");

const childSchema = new mongoose.Schema({
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  avatar: { type: String },
  dailyLimit: { type: String },
  bedtime: { type: String },
  waketime: { type: String },
  blockedApps: [{ type: String }],
  activityPoints: { type: Number, default: 0 },
  screenUsage: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Child", childSchema);
