const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testAdminBookings() {
  console.log('🔍 Testing Admin Bookings Display...\n');

  try {
    // Test 1: Check if server is running
    console.log('1. Testing server health...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Server is running:', healthResponse.data.message);

    // Test 2: Check if admin bookings endpoint exists (should fail without auth)
    console.log('\n2. Testing admin bookings endpoint...');
    try {
      await axios.get(`${BASE_URL}/admin/bookings`);
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Admin bookings endpoint exists (requires auth)');
      } else {
        console.log('❌ Admin bookings endpoint issue:', error.response?.status);
      }
    }

    // Test 3: Check if public bookings endpoint exists
    console.log('\n3. Testing public bookings endpoint...');
    try {
      const bookingsResponse = await axios.get(`${BASE_URL}/bookings`);
      console.log('✅ Public bookings endpoint working');
      console.log('   Sample booking structure:', bookingsResponse.data.data[0] ? {
        bookingType: bookingsResponse.data.data[0].bookingType,
        destinationName: bookingsResponse.data.data[0].destinationName,
        hotelName: bookingsResponse.data.data[0].hotelName,
        roomType: bookingsResponse.data.data[0].roomType,
        status: bookingsResponse.data.data[0].status
      } : 'No bookings found');
    } catch (error) {
      console.log('❌ Public bookings endpoint issue:', error.response?.status);
    }

    console.log('\n🎉 Admin bookings test completed!');
    console.log('\n📋 Manual Testing Steps:');
    console.log('   1. Login as admin');
    console.log('   2. Go to Admin Panel > Bookings tab');
    console.log('   3. Check that both destination and hotel bookings are displayed');
    console.log('   4. Test the filtering options:');
    console.log('      - Filter by Type (All/Destination/Hotel)');
    console.log('      - Filter by Status (All/Pending/Approved/Rejected/Cancelled)');
    console.log('   5. Verify booking details show correctly:');
    console.log('      - Destination bookings: destinationName + destinationLocation');
    console.log('      - Hotel bookings: hotelName + roomType');
    console.log('   6. Test booking status updates (approve/reject)');
    console.log('   7. Check that price per person per night is displayed');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Server is not running. Start it with: npm start');
    }
  }
}

testAdminBookings();
