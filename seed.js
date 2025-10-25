const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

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

// Sample used bikes data
const sampleUsedBikes = [
  {
    id: 1,
    name: "Yamaha R15 V3",
    brand: "Yamaha",
    model: "R15 V3",
    year: 2020,
    price: 120000,
    fuel: "Petrol",
    category: "Sports",
    specs: { engine: "155cc", mileage: "45 kmpl" },
    images: ["Yamaha R15 V4.jpg"],
    desc: "Excellent condition Yamaha R15 V3 with low mileage. Single owner, well maintained.",
    owner: "Rajesh Kumar",
    location: "Delhi",
    status: "available"
  },
  {
    id: 2,
    name: "KTM Duke 200",
    brand: "KTM",
    model: "Duke 200",
    year: 2019,
    price: 150000,
    fuel: "Petrol",
    category: "Sports",
    specs: { engine: "200cc", mileage: "35 kmpl" },
    images: ["KTM Duke 200.jpg"],
    desc: "Powerful KTM Duke 200 in great condition. Perfect for city and highway riding.",
    owner: "Amit Singh",
    location: "Mumbai",
    status: "available"
  },
  {
    id: 3,
    name: "Royal Enfield Classic 350",
    brand: "Royal Enfield",
    model: "Classic 350",
    year: 2018,
    price: 180000,
    fuel: "Petrol",
    category: "Cruiser",
    specs: { engine: "346cc", mileage: "37 kmpl" },
    images: ["Royal Enfield Classic 350.jpg"],
    desc: "Classic Royal Enfield with authentic appeal. Well maintained with all service records.",
    owner: "Vikram Patel",
    location: "Bangalore",
    status: "available"
  },
  {
    id: 4,
    name: "Honda Activa 6G",
    brand: "Honda",
    model: "Activa 6G",
    year: 2021,
    price: 65000,
    fuel: "Petrol",
    category: "Scooter",
    specs: { engine: "110cc", mileage: "50 kmpl" },
    images: ["Honda Activa 6G.jpg"],
    desc: "Reliable Honda Activa scooter in excellent condition. Perfect for daily commuting.",
    owner: "Priya Sharma",
    location: "Chennai",
    status: "available"
  },
  {
    id: 5,
    name: "Bajaj Pulsar 220F",
    brand: "Bajaj",
    model: "Pulsar 220F",
    year: 2022,
    price: 95000,
    fuel: "Petrol",
    category: "Sports",
    specs: { engine: "220cc", mileage: "40 kmpl" },
    images: ["bajaj Pulser 200.jpg"],
    desc: "Brand new Bajaj Pulsar with warranty. Excellent performance and fuel efficiency.",
    owner: "Suresh Reddy",
    location: "Hyderabad",
    status: "available"
  },
  {
    id: 6,
    name: "TVS Apache RTR 160",
    brand: "TVS",
    model: "Apache RTR 160",
    year: 2020,
    price: 85000,
    fuel: "Petrol",
    category: "Sports",
    specs: { engine: "160cc", mileage: "45 kmpl" },
    images: ["Yamaha MT 15.jpg"],
    desc: "TVS Apache RTR 160 in good condition. Sporty design with comfortable ride.",
    owner: "Deepak Gupta",
    location: "Pune",
    status: "available"
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await UsedBike.deleteMany({});
    console.log('Cleared existing used bikes');

    // Insert sample data
    await UsedBike.insertMany(sampleUsedBikes);
    console.log('Sample used bikes inserted successfully');

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

seedDatabase();