const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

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

async function testDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const count = await UsedBike.countDocuments();
    console.log(`📊 Total used bikes in database: ${count}`);

    const bikes = await UsedBike.find();
    console.log('🔍 All used bikes:');
    bikes.forEach(bike => {
      console.log(`  - ${bike.name} (${bike.brand} ${bike.model}) - ₹${bike.price.toLocaleString()} - ${bike.category} - ${bike.location} - Status: ${bike.status} - ID: ${bike.id}`);
    });

    console.log('✅ Database test completed successfully!');
  } catch (error) {
    console.error('❌ Database test failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

testDatabase();