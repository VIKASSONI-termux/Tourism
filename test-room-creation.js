const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:5000/api';

async function testRoomCreation() {
  console.log('🔍 Testing Room Creation...\n');

  try {
    // Test 1: Check if server is running
    console.log('1. Testing server health...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Server is running:', healthResponse.data.message);

    // Test 2: Get hotels first (to get a valid hotelId)
    console.log('\n2. Getting hotels...');
    const hotelsResponse = await axios.get(`${BASE_URL}/hotels`);
    console.log('✅ Hotels fetched:', hotelsResponse.data.data.length, 'hotels');

    if (hotelsResponse.data.data.length === 0) {
      console.log('❌ No hotels found. Please create a hotel first.');
      return;
    }

    const hotelId = hotelsResponse.data.data[0]._id;
    console.log('Using hotel ID:', hotelId);

    // Test 3: Test room creation with image
    console.log('\n3. Testing room creation...');
    
    // Create a dummy image file for testing
    const testImagePath = path.join(__dirname, 'test-room-image.jpg');
    const testImageBuffer = Buffer.from('fake room image data');
    fs.writeFileSync(testImagePath, testImageBuffer);

    const formData = new FormData();
    formData.append('hotelId', hotelId);
    formData.append('type', 'Standard');
    formData.append('name', 'Test Room');
    formData.append('description', 'Test room description');
    formData.append('pricePerPersonPerNight', '1500');
    formData.append('capacity', '2');
    formData.append('availableRooms', '5');
    formData.append('amenities', JSON.stringify(['AC', 'TV', 'WiFi']));
    formData.append('image', fs.createReadStream(testImagePath));

    try {
      const response = await axios.post(`${BASE_URL}/admin/rooms`, formData, {
        headers: {
          ...formData.getHeaders(),
          'Authorization': 'Bearer YOUR_ADMIN_TOKEN_HERE'
        }
      });
      console.log('✅ Room creation working');
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Room creation endpoint exists (requires auth)');
      } else if (error.response?.status === 400) {
        console.log('❌ Validation error:', error.response.data.message);
      } else {
        console.log('❌ Room creation issue:', error.response?.data?.message || error.message);
      }
    }

    // Clean up test file
    if (fs.existsSync(testImagePath)) {
      fs.unlinkSync(testImagePath);
    }

    console.log('\n🎉 Room creation test completed!');
    console.log('\n📋 Manual Testing Steps:');
    console.log('   1. Login as admin');
    console.log('   2. Go to Admin Panel > Rooms tab');
    console.log('   3. Click "Add Room"');
    console.log('   4. Select a hotel from dropdown');
    console.log('   5. Fill in room details');
    console.log('   6. Select an image file');
    console.log('   7. Submit the form');
    console.log('   8. Check server console for detailed logs');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Server is not running. Start it with: npm start');
    }
  }
}

testRoomCreation();
