const mongoose = require('mongoose');
require('dotenv').config();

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

const MONGODB_URI = process.env.MONGODB_URI;

const bikeData = [
  {
    name: "Yamaha R15 V4",
    model: "R15 V4",
    price: 180000,
    year: 2024,
    engine: "155cc, Liquid Cooled",
    category: "Sports",
    mileage: "45 kmpl",
    fuel: "Petrol",
    brand: "Yamaha",
    status: "available",
    image: "Yamaha R15 V4.jpg"
  },
  {
    name: "KTM Duke 200",
    model: "Duke 200",
    price: 210000,
    year: 2024,
    engine: "199.5cc, Liquid Cooled",
    category: "Commuter",
    mileage: "35 kmpl",
    fuel: "Petrol",
    brand: "KTM",
    status: "available",
    image: "KTM Duke 200.jpg"
  },
  {
    name: "Ola S1 Pro",
    model: "S1 Pro",
    price: 140000,
    year: 2024,
    engine: "Electric Motor",
    category: "Commuter",
    mileage: "181 km (claimed)",
    fuel: "Electric",
    brand: "Ola",
    status: "available",
    image: "Ola S1 Pro.jpg"
  },
  {
    name: "Honda Activa 6G",
    model: "Activa 6G",
    price: 75000,
    year: 2024,
    engine: "109.51cc",
    category: "Scooter",
    mileage: "50 kmpl",
    fuel: "Petrol",
    brand: "Honda",
    status: "available",
    image: "Honda Activa 6G.jpg"
  },
  {
    name: "Royal Enfield Classic 350",
    model: "Classic 350",
    price: 210000,
    year: 2024,
    engine: "349cc",
    category: "Cruiser",
    mileage: "35 kmpl",
    fuel: "Petrol",
    brand: "Royal Enfield",
    status: "available",
    image: "Royal Enfield Classic 350.jpg"
  },
  {
    name: "TVS iQube",
    model: "iQube",
    price: 120000,
    year: 2024,
    engine: "Electric Motor",
    category: "Scooter",
    mileage: "75 km (city)",
    fuel: "Electric",
    brand: "TVS",
    status: "available",
    image: "TVS iQube.jpg"
  },
  {
    name: "Bajaj Avenger 220",
    model: "Avenger 220",
    price: 140000,
    year: 2024,
    engine: "220cc",
    category: "Cruiser",
    mileage: "40 kmpl",
    fuel: "Petrol",
    brand: "Bajaj",
    status: "available",
    image: "Bajaj Avenger  200.jpg"
  },
  {
    name: "Royal Enfield Guerrilla 450",
    model: "Guerrilla 450",
    price: 260000,
    year: 2025,
    engine: "452cc, Liquid Cooled",
    category: "Sports",
    mileage: "27 kmpl",
    fuel: "Petrol",
    brand: "Royal Enfield",
    status: "available",
    image: "Royal Enfield Guerrilla 450.jpg"
  }
];

async function seedBikes() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Connected to MongoDB');

    // Clear existing bikes
    await mongoose.connection.db.dropCollection('bikes').catch(() => {
      console.log('Collection bikes does not exist, skipping drop');
    });

    // Insert new bikes with auto-generated IDs
    for (let i = 0; i < bikeData.length; i++) {
      const bike = new Bike({
        ...bikeData[i],
        id: i + 1 // Auto-generate sequential IDs starting from 1
      });
      await bike.save();
      console.log(`Inserted bike: ${bike.name}`);
    }

    console.log('Seeding completed successfully');
  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

seedBikes();