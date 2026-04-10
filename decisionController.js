const Decision = require('../models/Decision');

exports.createDecision = async (req, res) => {
  try {
    const { title, reason, expectedOutcome } = req.body;
    const decision = await Decision.create({
      userId: req.user._id, userName: req.user.name,
      title, reason, expectedOutcome
    });
    res.status(201).json(decision);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyDecisions = async (req, res) => {
  const decisions = await Decision.find({ userId: req.user._id }).sort('-createdAt');
  res.json(decisions);
};

exports.getAllDecisions = async (req, res) => {
  const decisions = await Decision.find().sort('-createdAt');
  res.json(decisions);
};

exports.updateDecision = async (req, res) => {
  try {
    const decision = await Decision.findById(req.params.id);
    if (!decision) return res.status(404).json({ message: 'Decision not found' });
    if (decision.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const { actualOutcome, status, accuracy } = req.body;
    if (actualOutcome !== undefined) decision.actualOutcome = actualOutcome;
    if (status) decision.status = status;
    if (accuracy !== undefined) decision.accuracy = accuracy;
    const updated = await decision.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
