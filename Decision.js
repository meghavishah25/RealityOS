const mongoose = require('mongoose');

const decisionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  title: { type: String, required: true },
  reason: { type: String, required: true },
  expectedOutcome: { type: String, required: true },
  actualOutcome: { type: String, default: '' },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
  accuracy: { type: Number, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Decision', decisionSchema);
