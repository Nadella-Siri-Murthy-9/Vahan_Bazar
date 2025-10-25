// Test script to verify API functionality
async function testAPI() {
  try {
    console.log('🧪 Testing VahanBazar API...');

    // Test GET all bikes
    console.log('\n📋 Testing GET /api/used-bikes');
    const response = await fetch('http://localhost:3000/api/used-bikes');
    const bikes = await response.json();
    console.log(`✅ Found ${bikes.length} bikes in database`);

    // Test POST new bike
    console.log('\n➕ Testing POST /api/used-bikes');
    const newBike = {
      id: "", // Empty string for auto-generation of integer ID
      name: "Test Bike Brand",
      brand: "Test Brand",
      model: "Test Model",
      year: 2023,
      price: 100000,
      fuel: "Petrol",
      category: "Sports",
      specs: { engine: "150cc", mileage: "40 kmpl" },
      images: ["test-image.jpg"],
      desc: "Test description for API testing",
      owner: "Test Owner",
      location: "Test City",
      status: "available",
      createdAt: new Date().toISOString()
    };

    const postResponse = await fetch('http://localhost:3000/api/used-bikes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newBike)
    });

    if (postResponse.ok) {
      console.log('✅ Successfully added new bike');
    } else {
      console.log('❌ Failed to add new bike');
    }

    // Test GET updated count
    const updatedResponse = await fetch('http://localhost:3000/api/used-bikes');
    const updatedBikes = await updatedResponse.json();
    console.log(`📊 Updated bike count: ${updatedBikes.length}`);

    // Test POST review
    console.log('\n💬 Testing POST /api/reviews');
    const newReview = {
      userName: "TestUser",
      review: "Great bike! Very comfortable for long rides.",
      bikeId: "yamaha-r15-v4"
    };

    const reviewPostResponse = await fetch('http://localhost:3000/api/reviews', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newReview)
    });

    if (reviewPostResponse.ok) {
      console.log('✅ Successfully added new review');
    } else {
      console.log('❌ Failed to add new review');
      const errorData = await reviewPostResponse.json();
      console.log('Error:', errorData);
    }

    // Test GET reviews
    console.log('\n📖 Testing GET /api/reviews/yamaha-r15-v4');
    const reviewGetResponse = await fetch('http://localhost:3000/api/reviews/yamaha-r15-v4');
    const reviews = await reviewGetResponse.json();
    console.log(`✅ Found ${reviews.length} reviews for yamaha-r15-v4`);

    console.log('\n🎉 API tests completed!');

  } catch (error) {
    console.error('❌ API test failed:', error);
  }
}

testAPI();