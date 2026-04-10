require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Decision = require('./models/Decision');
const connectDB = require('./config/db');

const seed = async () => {
  await connectDB();
  await User.deleteMany({});
  await Decision.deleteMany({});

  const admin = await User.create({
    name: 'Admin', email: 'admin@realityos.com', password: 'admin123',
    role: 'admin', trustScore: 95, isVerified: true,
    skills: ['System Administration', 'Security', 'Network Management', 'AI/ML'],
    bio: 'RealityOS System Administrator.', phone: '+1-555-0100',
    profileCompleteness: 100, activityCount: 150
  });

  const meg = await User.create({
    name: 'Meghavi Shah', email: 'meg@gmail.com', password: 'user123',
    role: 'user', trustScore: 50, isVerified: false,
    skills: ['JavaScript', 'React'], bio: 'Full-stack developer.',
    phone: '+1-555-0101', profileCompleteness: 60, activityCount: 25
  });

  const alex = await User.create({
    name: 'Alex Chen', email: 'alex@gmail.com', password: 'user123',
    role: 'user', trustScore: 78, isVerified: true,
    skills: ['Python', 'Data Science', 'ML', 'Cloud'],
    bio: 'Data scientist.', phone: '+1-555-0102',
    profileCompleteness: 85, activityCount: 67
  });

  await Decision.create({
    userId: admin._id, userName: 'Admin', title: 'Implement Trust Score Algorithm v2',
    reason: 'Current algorithm lacks nuance', expectedOutcome: '95% accuracy improvement',
    actualOutcome: 'Achieved 97% accuracy', status: 'completed', accuracy: 97
  });

  await Decision.create({
    userId: alex._id, userName: 'Alex Chen', title: 'Migrate to microservices',
    reason: 'Monolith hard to maintain', expectedOutcome: '50% faster deployments',
    actualOutcome: '', status: 'pending', accuracy: null
  });

  console.log('Database seeded successfully!');
  process.exit();
};

seed();
