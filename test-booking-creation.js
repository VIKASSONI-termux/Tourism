const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testBookingCreation() {
  console.log('🔍 Testing Booking Creation...\n');

  try {
    // Test 1: Check if server is running
    console.log('1. Testing server health...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Server is running:', healthResponse.data.message);

    // Test 2: Get destinations to use for booking
    console.log('\n2. Getting destinations...');
    const destinationsResponse = await axios.get(`${BASE_URL}/destinations`);
    console.log('✅ Destinations fetched:', destinationsResponse.data.data.length, 'destinations');

    if (destinationsResponse.data.data.length === 0) {
      console.log('❌ No destinations found. Please create destinations first.');
      return;
    }

    const destination = destinationsResponse.data.data[0];
    console.log('Using destination:', destination.name);

    // Test 3: Test destination booking creation (without auth - should fail)
    console.log('\n3. Testing destination booking creation (without auth)...');
    const bookingData = {
      destinationId: destination._id,
      destinationName: destination.name,
      numberOfPeople: 2,
      startDate: '2024-12-25',
      endDate: '2024-12-28',
      specialRequests: 'Test booking request',
      totalPrice: destination.price * 2 * 3 // 2 people, 3 nights
    };

    try {
      await axios.post(`${BASE_URL}/bookings`, bookingData);
      console.log('❌ Booking created without auth (this should not happen)');
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Booking creation properly requires authentication');
      } else {
        console.log('❌ Unexpected error:', error.response?.data?.message || error.message);
      }
    }

    // Test 4: Test hotel booking creation (without auth - should fail)
    console.log('\n4. Testing hotel booking creation (without auth)...');
    try {
      const hotelsResponse = await axios.get(`${BASE_URL}/hotels`);
      if (hotelsResponse.data.data.length > 0) {
        const hotel = hotelsResponse.data.data[0];
        console.log('Using hotel:', hotel.name);
        
        // Get rooms for this hotel
        const roomsResponse = await axios.get(`${BASE_URL}/hotels/${hotel._id}/rooms`);
        if (roomsResponse.data.data.length > 0) {
          const room = roomsResponse.data.data[0];
          console.log('Using room:', room.name);

          const hotelBookingData = {
            hotelId: hotel._id,
            roomId: room._id,
            numberOfPeople: 2,
            startDate: '2024-12-25',
            endDate: '2024-12-28',
            specialRequests: 'Test hotel booking request'
          };

          try {
            await axios.post(`${BASE_URL}/bookings/hotel`, hotelBookingData);
            console.log('❌ Hotel booking created without auth (this should not happen)');
          } catch (error) {
            if (error.response?.status === 401) {
              console.log('✅ Hotel booking creation properly requires authentication');
            } else {
              console.log('❌ Unexpected error:', error.response?.data?.message || error.message);
            }
          }
        } else {
          console.log('⚠️  No rooms found for hotel');
        }
      } else {
        console.log('⚠️  No hotels found');
      }
    } catch (error) {
      console.log('⚠️  Could not test hotel booking:', error.message);
    }

    console.log('\n🎉 Booking creation test completed!');
    console.log('\n📋 Manual Testing Steps:');
    console.log('   1. Login as a user');
    console.log('   2. Go to a destination page');
    console.log('   3. Fill in booking form with:');
    console.log('      - Number of people: 2');
    console.log('      - Start date: 2024-12-25');
    console.log('      - End date: 2024-12-28');
    console.log('      - Special requests: Test request');
    console.log('   4. Submit the booking');
    console.log('   5. Check that booking is created successfully');
    console.log('   6. Verify booking appears in My Bookings');
    console.log('   7. Check admin panel shows the new booking');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Server is not running. Start it with: npm start');
    }
  }
}

testBookingCreation();
