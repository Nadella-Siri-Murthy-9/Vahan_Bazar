const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

// Define Schema for Users (same as in server.js)
const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  userName: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}

// Seed users
async function seedUsers() {
  const users = [
    {
      fullName: 'Admin User',
      userName: 'admin',
      email: 'admin@example.com',
      password: 'AdminPass123!'
    },
    {
      fullName: 'Test User',
      userName: 'testuser',
      email: 'test@example.com',
      password: 'TestPass123!'
    }
  ];

  for (const userData of users) {
    try {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = new User({
        ...userData,
        email: userData.email.toLowerCase(),
        password: hashedPassword
      });
      await user.save();
      console.log(`User ${userData.userName} created successfully`);
    } catch (error) {
      if (error.code === 11000) {
        console.log(`User ${userData.userName} already exists`);
      } else {
        console.error(`Error creating user ${userData.userName}:`, error.message);
      }
    }
  }
}

// Run the seeding
async function run() {
  await connectDB();
  await seedUsers();
  console.log('Seeding completed');
  process.exit(0);
}

run();