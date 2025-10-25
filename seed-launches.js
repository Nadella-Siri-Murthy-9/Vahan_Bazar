const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

// Define Schema for Launches (same as in server.js)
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

// Sample launches data
const sampleLaunches = [
  {
    id: 1,
    name: "Royal Enfield Guerrilla 450",
    launchDate: new Date("2025-10-15T00:00:00"),
    expectedPrice: "₹2.60 Lakh",
    brand: "Royal Enfield",
    fuel: "Petrol",
    category: "Adventure",
    engine: "452cc",
    mileage: "25 kmpl",
    img: "launches images/Royal Enfield Guerrilla 450.jpg"
  },
  {
    id: 2,
    name: "Yamaha MT-03 2025",
    launchDate: new Date("2025-12-20T00:00:00"),
    expectedPrice: "₹3.40 Lakh",
    brand: "Yamaha",
    fuel: "Petrol",
    category: "Adventure",
    engine: "321cc",
    mileage: "30 kmpl",
    img: "launches images/Yamaha MT 03 2025.jpg"
  },
  {
    id: 3,
    name: "KTM Duke 490",
    launchDate: new Date("2026-02-10T00:00:00"),
    expectedPrice: "₹3.80 Lakh",
    brand: "KTM",
    fuel: "Petrol",
    category: "Naked",
    engine: "490cc",
    mileage: "28 kmpl",
    img: "launches images/KTM DUKE 490.jpg"
  },
  {
    id: 4,
    name: "TVS iQube ST",
    launchDate: new Date("2025-07-01T00:00:00"),
    expectedPrice: "₹1.20 Lakh",
    brand: "TVS",
    fuel: "Electric",
    category: "Scooter",
    engine: "Electric",
    mileage: "75 km/charge",
    img: "launches images/TVS IQube ST.jpg"
  },
  {
    id: 5,
    name: "Hero Xtreme 210",
    launchDate: new Date("2025-11-25T00:00:00"),
    expectedPrice: "₹1.45 Lakh",
    brand: "Hero",
    fuel: "Petrol",
    category: "Commuter",
    engine: "210cc",
    mileage: "40 kmpl",
    img: "launches images/Hero Xtreme 210.jpg"
  },
  {
    id: 6,
    name: "Bajaj Pulsar NS400",
    launchDate: new Date("2025-12-10T00:00:00"),
    expectedPrice: "₹2.10 Lakh",
    brand: "Bajaj",
    fuel: "Petrol",
    category: "Sports",
    engine: "373cc",
    mileage: "32 kmpl",
    img: "launches images/Bajaj Pulsar NS400.jpg"
  },
  {
    id: 7,
    name: "Suzuki Gixxer 300",
    launchDate: new Date("2026-03-20T00:00:00"),
    expectedPrice: "₹3.20 Lakh",
    brand: "Suzuki",
    fuel: "Petrol",
    category: "Naked",
    engine: "312cc",
    mileage: "35 kmpl",
    img: "launches images/Suzuki Gixxer 250.jpg"
  },
  {
    id: 8,
    name: "Ola Roadster",
    launchDate: new Date("2025-11-01T00:00:00"),
    expectedPrice: "₹1.85 Lakh",
    brand: "Ola",
    fuel: "Electric",
    category: "Sports",
    engine: "Electric",
    mileage: "150 km/charge",
    img: "launches images/Ola Roadster.jpg"
  },
  {
    id: 9,
    name: "Triumph Daytona 660",
    launchDate: new Date("2026-01-15T00:00:00"),
    expectedPrice: "₹9.50 Lakh",
    brand: "Triumph",
    fuel: "Petrol",
    category: "Sports",
    engine: "660cc",
    mileage: "18 kmpl",
    img: "launches images/Triumph Daytona 660.jpg"
  },
  {
    id: 10,
    name: "Harley-Davidson X500",
    launchDate: new Date("2025-10-25T00:00:00"),
    expectedPrice: "₹5.50 Lakh",
    brand: "Harley-Davidson",
    fuel: "Petrol",
    category: "Cruiser",
    engine: "500cc",
    mileage: "20 kmpl",
    img: "launches images/Harley Davidson X500.jpg"
  }
];

async function seedLaunches() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Launch.deleteMany({});
    console.log('Cleared existing launches');

    // Insert sample data
    await Launch.insertMany(sampleLaunches);
    console.log('Sample launches inserted successfully');

    console.log('Launches database seeded successfully!');
  } catch (error) {
    console.error('Error seeding launches:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

seedLaunches();