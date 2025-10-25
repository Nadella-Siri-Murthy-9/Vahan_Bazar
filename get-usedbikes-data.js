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

async function getUsedBikesData() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const bikes = await UsedBike.find();
    console.log(`📊 Total used bikes in database: ${bikes.length}`);
    console.log('='.repeat(80));
    console.log('🔍 Complete UsedBike Collection Data:');
    console.log('='.repeat(80));

    bikes.forEach((bike, index) => {
      console.log(`\n[${index + 1}] Bike Details:`);
      console.log(`  ID: ${bike.id}`);
      console.log(`  Name: ${bike.name}`);
      console.log(`  Brand: ${bike.brand}`);
      console.log(`  Model: ${bike.model}`);
      console.log(`  Year: ${bike.year || 'N/A'}`);
      console.log(`  Price: ₹${bike.price.toLocaleString()}`);
      console.log(`  Fuel: ${bike.fuel}`);
      console.log(`  Category: ${bike.category}`);
      console.log(`  Specs: ${JSON.stringify(bike.specs)}`);
      console.log(`  Images: ${bike.images && bike.images.length > 0 ? bike.images.join(', ') : 'No images'}`);
      console.log(`  Description: ${bike.desc || 'No description'}`);
      console.log(`  Owner: ${bike.owner}`);
      console.log(`  Location: ${bike.location || 'Not specified'}`);
      console.log(`  Status: ${bike.status}`);
      console.log(`  Created At: ${bike.createdAt}`);
      console.log(`  MongoDB _id: ${bike._id}`);
      console.log('-'.repeat(50));
    });

    console.log('\n✅ Data retrieval completed successfully!');
  } catch (error) {
    console.error('❌ Error retrieving data:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

getUsedBikesData();