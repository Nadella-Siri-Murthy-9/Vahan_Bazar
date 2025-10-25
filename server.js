const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.static('.')); // Serve static files

// Connect to MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('Connected to MongoDB');
})
.catch((error) => {
  console.error('MongoDB connection error:', error);
});

// Define Schema for Used Bikes
const usedBikeSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  name: { type: String, required: true },
  brand: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number },
  price: { type: Number, required: true },
  fuel: { type: String, default: 'Petrol' },
  category: { type: String, default: 'Commuter' },
  specs: { type: Object, default: {} },
  images: [{ type: String }],
  desc: { type: String },
  owner: { type: String, required: true },
  location: { type: String, default: '' },
  status: { type: String, default: 'available' },
  createdAt: { type: Date, default: Date.now }
});

const UsedBike = mongoose.model('UsedBike', usedBikeSchema);

// Define Schema for Launches
const launchSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  name: { type: String, required: true },
  launchDate: { type: Date, required: true },
  expectedPrice: { type: String, required: true },
  brand: { type: String },
  fuel: { type: String },
  category: { type: String },
  engine: { type: String },
  mileage: { type: String },
  img: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const Launch = mongoose.model('Launch', launchSchema);

// Define Schema for Users
const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  userName: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Define Schema for Checkout Orders
const checkoutSchema = new mongoose.Schema({
  name: { type: String, required: true },
  fuel: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  onRoutePrice: { type: Number, required: true },
  user: { type: String, required: true },
  userEmail: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Checkout = mongoose.model('Checkout', checkoutSchema);

// Define Schema for Bookride
const bookrideSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  age: { type: Number, required: true },
  preferredDateAndTime: { type: String, required: true },
  PreferredPickupLocation: { type: String, required: true },
  bikeName: { type: String, required: true },
  bikeBrand: { type: String, required: true },
  userEmail: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Bookride = mongoose.model('Bookride', bookrideSchema);

// Define Schema for Reviews
const reviewSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  userName: { type: String, required: true },
  review: { type: String, required: true },
  bikeId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Review = mongoose.model('Review', reviewSchema);

// Define Schema for Customizations
const customizationSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  userName: { type: String, required: true },
  color: { type: String, required: true },
  seatType: { type: String, required: true },
  stickers: { type: String, required: true },
  bikeId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Customization = mongoose.model('Customization', customizationSchema);

// Review Routes
app.post('/api/reviews', async (req, res) => {
  try {
    const { userName, review, bikeId } = req.body;

    if (!userName || !review || !bikeId) {
      return res.status(400).json({ error: 'userName, review, and bikeId are required.' });
    }

    // Handle auto-generation of sequential integer ID for new entries
    let reviewData = { userName, review, bikeId };
    const lastReview = await Review.findOne().sort({ id: -1 });
    reviewData.id = lastReview ? lastReview.id + 1 : 1;

    const newReview = new Review(reviewData);
    const savedReview = await newReview.save();
    res.status(201).json(savedReview);
  } catch (error) {
    console.error('POST /api/reviews - Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/reviews/:bikeId', async (req, res) => {
  try {
    const { bikeId } = req.params;
    const reviews = await Review.find({ bikeId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    console.error('GET /api/reviews - Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Customization Routes
app.post('/api/customizations', async (req, res) => {
  try {
    const { userName, color, seatType, stickers, bikeId } = req.body;

    if (!userName || !color || !seatType || !stickers || !bikeId) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    // Handle auto-generation of sequential integer ID for new entries
    let customizationData = { userName, color, seatType, stickers, bikeId };
    const lastCustomization = await Customization.findOne().sort({ id: -1 });
    customizationData.id = lastCustomization ? lastCustomization.id + 1 : 1;

    const newCustomization = new Customization(customizationData);
    const savedCustomization = await newCustomization.save();
    res.status(201).json(savedCustomization);
  } catch (error) {
    console.error('POST /api/customizations - Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/customizations/:userName', async (req, res) => {
  try {
    const { userName } = req.params;
    const customizations = await Customization.find({ userName }).sort({ createdAt: -1 });
    res.json(customizations);
  } catch (error) {
    console.error('GET /api/customizations - Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Checkout Routes
app.post('/api/checkout', async (req, res) => {
  try {
    const { items, user, userEmail } = req.body;

    if (!Array.isArray(items) || !items.length) {
      return res.status(400).json({ error: 'Checkout requires at least one item.' });
    }

    if (!user || !userEmail) {
      return res.status(400).json({ error: 'User information is required.' });
    }

    const checkoutDocs = items.map(item => ({
      name: item.name,
      fuel: item.fuel,
      brand: item.brand,
      price: item.price,
      onRoutePrice: item.onRoutePrice,
      user,
      userEmail
    }));

    const savedDocs = await Checkout.insertMany(checkoutDocs);
    res.status(201).json({ message: 'Checkout recorded successfully.', orders: savedDocs });
  } catch (error) {
    console.error('POST /api/checkout - Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Checkout.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('GET /api/orders - Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Bookride Routes
app.post('/api/bookride', async (req, res) => {
  try {
    const { fullName, phoneNumber, age, preferredDateAndTime, PreferredPickupLocation, bikeName, bikeBrand, userEmail } = req.body;

    if (!fullName || !phoneNumber || !age || !preferredDateAndTime || !PreferredPickupLocation || !bikeName || !bikeBrand || !userEmail) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    const newBooking = new Bookride({ fullName, phoneNumber, age, preferredDateAndTime, PreferredPickupLocation, bikeName, bikeBrand, userEmail });
    const savedBooking = await newBooking.save();
    res.status(201).json({ message: 'Test ride booked successfully.', booking: savedBooking });
  } catch (error) {
    console.error('POST /api/bookride - Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/bookride', async (req, res) => {
  try {
    const bookings = await Bookride.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error('GET /api/bookride - Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Define Schema for Bikes
const bikeSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  name: { type: String, required: true },
  model: { type: String, required: true },
  price: { type: Number, required: true },
  year: { type: Number, required: true },
  engine: { type: String, required: true },
  category: { type: String, required: true },
  mileage: { type: String, required: true },
  fuel: { type: String, required: true },
  brand: { type: String, required: true },
  status: { type: String, default: 'available' },
  image: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Bike = mongoose.model('Bike', bikeSchema);

// Routes
app.get('/api/used-bikes', async (req, res) => {
  try {
    const bikes = await UsedBike.find();
    res.json(bikes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/used-bikes', async (req, res) => {
  try {
    console.log('POST /api/used-bikes - Received request');
    console.log('Request body:', JSON.stringify(req.body, null, 2));
    console.log('Request headers:', req.headers);

    // Handle auto-generation of sequential integer ID for new entries
    let bikeData = { ...req.body };
    if (!bikeData.id || bikeData.id === "") {
      // Find the highest existing ID and increment by 1
      const lastBike = await UsedBike.findOne().sort({ id: -1 });
      bikeData.id = lastBike ? lastBike.id + 1 : 1;
      console.log('Auto-generated ID:', bikeData.id);
    } else {
      bikeData.id = parseInt(bikeData.id);
    }

    const newBike = new UsedBike(bikeData);
    const savedBike = await newBike.save();
    console.log('Successfully saved bike:', savedBike.id);
    res.status(201).json(savedBike);
  } catch (error) {
    console.error('POST /api/used-bikes - Error:', error);
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/used-bikes/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const bike = await UsedBike.findOne({ id: id });
    if (!bike) {
      return res.status(404).json({ error: 'Bike not found' });
    }
    res.json(bike);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/used-bikes/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const updatedBike = await UsedBike.findOneAndUpdate(
      { id: id },
      req.body,
      { new: true }
    );
    if (!updatedBike) {
      return res.status(404).json({ error: 'Bike not found' });
    }
    res.json(updatedBike);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/used-bikes/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const deletedBike = await UsedBike.findOneAndDelete({ id: id });
    if (!deletedBike) {
      return res.status(404).json({ error: 'Bike not found' });
    }
    res.json({ message: 'Bike deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Routes for Launches
app.get('/api/launches', async (req, res) => {
  try {
    console.log("Hello Laucnhes")
    const launches = await Launch.find();
    console.log(launches);
    res.json(launches);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/launches', async (req, res) => {
  try {
    console.log('POST /api/launches - Received request');
    console.log('Request body:', JSON.stringify(req.body, null, 2));

    // Handle auto-generation of sequential integer ID for new entries
    let launchData = { ...req.body };
    if (!launchData.id || launchData.id === "") {
      // Find the highest existing ID and increment by 1
      const lastLaunch = await Launch.findOne().sort({ id: -1 });
      launchData.id = lastLaunch ? lastLaunch.id + 1 : 1;
      console.log('Auto-generated ID:', launchData.id);
    } else {
      launchData.id = parseInt(launchData.id);
    }

    const newLaunch = new Launch(launchData);
    const savedLaunch = await newLaunch.save();
    console.log('Successfully saved launch:', savedLaunch.id);
    res.status(201).json(savedLaunch);
  } catch (error) {
    console.error('POST /api/launches - Error:', error);
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/launches/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const launch = await Launch.findOne({ id: id });
    if (!launch) {
      return res.status(404).json({ error: 'Launch not found' });
    }
    res.json(launch);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/launches/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const updatedLaunch = await Launch.findOneAndUpdate(
      { id: id },
      req.body,
      { new: true }
    );
    if (!updatedLaunch) {
      return res.status(404).json({ error: 'Launch not found' });
    }
    res.json(updatedLaunch);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/launches/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const deletedLaunch = await Launch.findOneAndDelete({ id: id });
    if (!deletedLaunch) {
      return res.status(404).json({ error: 'Launch not found' });
    }
    res.json({ message: 'Launch deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Routes for Bikes
app.get('/api/bikes', async (req, res) => {
  try {
    const bikes = await Bike.find();
    res.json(bikes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/bikes', async (req, res) => {
  try {
    console.log('POST /api/bikes - Received request');
    console.log('Request body:', JSON.stringify(req.body, null, 2));

    // Handle auto-generation of sequential integer ID for new entries
    let bikeData = { ...req.body };
    if (!bikeData.id || bikeData.id === "") {
      // Find the highest existing ID and increment by 1
      const lastBike = await Bike.findOne().sort({ id: -1 });
      bikeData.id = lastBike ? lastBike.id + 1 : 1;
      console.log('Auto-generated ID:', bikeData.id);
    } else {
      bikeData.id = parseInt(bikeData.id);
    }

    const newBike = new Bike(bikeData);
    const savedBike = await newBike.save();
    console.log('Successfully saved bike:', savedBike.id);
    res.status(201).json(savedBike);
  } catch (error) {
    console.error('POST /api/bikes - Error:', error);
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/bikes/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const bike = await Bike.findOne({ id: id });
    if (!bike) {
      return res.status(404).json({ error: 'Bike not found' });
    }
    res.json(bike);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/bikes/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const updatedBike = await Bike.findOneAndUpdate(
      { id: id },
      req.body,
      { new: true }
    );
    if (!updatedBike) {
      return res.status(404).json({ error: 'Bike not found' });
    }
    res.json(updatedBike);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/bikes/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    const deletedBike = await Bike.findOneAndDelete({ id: id });
    if (!deletedBike) {
      return res.status(404).json({ error: 'Bike not found' });
    }
    res.json({ message: 'Bike deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Auth Routes
app.post('/api/signup', async (req, res) => {
  const { fullName, userName, email, password } = req.body;

  // Validation
  if (!fullName || !userName || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const usernameRegex = /^[a-zA-Z0-9_]{4,25}$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}$/;

  if (!usernameRegex.test(userName)) {
    return res.status(400).json({ error: 'Invalid username format.' });
  }

  if (!passwordRegex.test(password)) {
    return res.status(400).json({ error: 'Weak password.' });
  }

  try {
    const existingUser = await User.findOne({ $or: [{ email: email.toLowerCase() }, { userName: userName.toLowerCase() }] });
    if (existingUser) {
      if (existingUser.email.toLowerCase() === email.toLowerCase()) return res.status(400).json({ error: 'Email already registered!' });
      if (existingUser.userName.toLowerCase() === userName.toLowerCase()) return res.status(400).json({ error: 'Username already taken!' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ fullName, userName, email: email.toLowerCase(), password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: 'Signup successful!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  const { userInput, password } = req.body;

  if (!userInput || !password) {
    return res.status(400).json({ error: 'Username/email and password are required' });
  }

  try {
    const user = await User.findOne({ $or: [{ email: userInput.toLowerCase() }, { userName: userInput.toLowerCase() }] });
    if (!user) {
      return res.status(400).json({ error: 'No username/email or password Found!' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Password doesnot match!' });
    }

    res.json({ message: `Welcome back, ${user.userName}!`, userName: user.userName, email: user.email });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});