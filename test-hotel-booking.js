// Test script for hotel booking functionality
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

// Test data
const testHotel = {
  name: "Grand Chhattisgarh Hotel",
  description: "Luxury hotel in the heart of Chhattisgarh with modern amenities and excellent service",
  location: "Raipur",
  address: "123 Main Street, Raipur, Chhattisgarh",
  rating: 4.5,
  amenities: ["WiFi", "Pool", "Gym", "Restaurant", "Spa"]
};

const testRoom = {
  hotelId: "", // Will be set after hotel creation
  type: "Gold",
  name: "Deluxe Gold Room",
  description: "Spacious room with premium amenities and city view",
  pricePerPersonPerNight: 2500,
  capacity: 4,
  availableRooms: 10,
  amenities: ["AC", "TV", "WiFi", "Room Service", "Mini Bar"]
};

async function testHotelBooking() {
  try {
    console.log('🚀 Testing Hotel Booking Functionality...\n');

    // 1. Test hotel creation
    console.log('1. Creating test hotel...');
    const hotelResponse = await axios.post(`${BASE_URL}/admin/hotels`, testHotel, {
      headers: {
        'Authorization': 'Bearer YOUR_ADMIN_TOKEN_HERE',
        'Content-Type': 'application/json'
      }
    });
    console.log('✅ Hotel created:', hotelResponse.data.data.name);

    // 2. Test room creation
    console.log('\n2. Creating test room...');
    testRoom.hotelId = hotelResponse.data.data._id;
    const roomResponse = await axios.post(`${BASE_URL}/admin/rooms`, testRoom, {
      headers: {
        'Authorization': 'Bearer YOUR_ADMIN_TOKEN_HERE',
        'Content-Type': 'application/json'
      }
    });
    console.log('✅ Room created:', roomResponse.data.data.name);

    // 3. Test fetching hotels
    console.log('\n3. Fetching hotels...');
    const hotelsResponse = await axios.get(`${BASE_URL}/hotels`);
    console.log('✅ Hotels fetched:', hotelsResponse.data.data.length, 'hotels');

    // 4. Test fetching hotel details with rooms
    console.log('\n4. Fetching hotel details...');
    const hotelDetailResponse = await axios.get(`${BASE_URL}/hotels/${hotelResponse.data.data._id}`);
    console.log('✅ Hotel details fetched with', hotelDetailResponse.data.data.rooms.length, 'rooms');

    // 5. Test hotel booking (requires user token)
    console.log('\n5. Testing hotel booking...');
    console.log('⚠️  Hotel booking test requires user authentication');
    console.log('   - User needs to be logged in');
    console.log('   - POST to /api/bookings/hotel with hotel and room data');

    console.log('\n🎉 Hotel booking functionality test completed!');
    console.log('\n📋 Manual Testing Checklist:');
    console.log('   □ Login as admin and create hotels');
    console.log('   □ Add rooms to hotels');
    console.log('   □ Login as user and browse hotels');
    console.log('   □ Select hotel and room for booking');
    console.log('   □ Complete booking process');
    console.log('   □ Check booking in My Bookings page');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Run the test
testHotelBooking();
