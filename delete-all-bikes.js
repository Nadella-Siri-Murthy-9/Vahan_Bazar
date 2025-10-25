const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

const usedBikeSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  owner: { type: String, required: true },
  year: { type: Number },
  images: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

const UsedBike = mongoose.model('UsedBike', usedBikeSchema);

async function deleteAllBikes() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const count = await UsedBike.countDocuments();
    console.log(`📊 Total used bikes before deletion: ${count}`);

    if (count === 0) {
      console.log('ℹ️ No bikes to delete');
      return;
    }

    const result = await UsedBike.deleteMany({});
    console.log(`🗑️ Deleted ${result.deletedCount} bike listings`);

    const remainingCount = await UsedBike.countDocuments();
    console.log(`📊 Total used bikes after deletion: ${remainingCount}`);

    console.log('✅ All bike listings deleted successfully!');
  } catch (error) {
    console.error('❌ Deletion failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

deleteAllBikes();