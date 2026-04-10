const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });
    const user = await User.create({ name, email, password });
    res.status(201).json({
      _id: user._id, name: user.name, email: user.email, role: user.role,
      trustScore: user.trustScore, token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id, name: user.name, email: user.email, role: user.role,
        trustScore: user.trustScore, isVerified: user.isVerified,
        skills: user.skills, bio: user.bio, phone: user.phone,
        profileCompleteness: user.profileCompleteness, activityCount: user.activityCount,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const { name, bio, phone, skills } = req.body;
    if (name) user.name = name;
    if (bio !== undefined) user.bio = bio;
    if (phone !== undefined) user.phone = phone;
    if (skills) user.skills = skills;
    let completeness = 20;
    if (user.name) completeness += 15;
    if (user.bio && user.bio.length > 10) completeness += 20;
    if (user.phone) completeness += 15;
    if (user.skills.length >= 1) completeness += 15;
    if (user.skills.length >= 3) completeness += 15;
    user.profileCompleteness = Math.min(100, completeness);
    // Recalc trust
    let trust = 50;
    if (user.isVerified) trust += 20;
    trust += Math.floor(user.profileCompleteness * 0.15);
    if (user.skills.length >= 3) trust += 5;
    if (user.bio && user.bio.length > 20) trust += 5;
    if (user.phone) trust += 3;
    user.trustScore = Math.min(100, Math.max(0, trust));
    const updated = await user.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

exports.verifyUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isVerified = req.body.isVerified;
    let trust = 50;
    if (user.isVerified) trust += 20;
    trust += Math.floor(user.profileCompleteness * 0.15);
    if (user.skills.length >= 3) trust += 5;
    user.trustScore = Math.min(100, Math.max(0, trust));
    await user.save();
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
