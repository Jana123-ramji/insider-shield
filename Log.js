const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  user: { type: String, required: true },
  role: { type: String, default: 'Employee' },
  action: { type: String, required: true },
  riskScore: { type: Number, required: true },
  aiResult: { type: String, enum: ['NORMAL', 'ANOMALY'], default: 'NORMAL' },
  decision: { type: String, enum: ['ALLOWED', 'BLOCKED'], default: 'ALLOWED' },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Log', logSchema);
