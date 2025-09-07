const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:5000/api';

async function testImageUpload() {
  console.log('🔍 Testing Image Upload Fix...\n');

  try {
    // Test 1: Check if server is running
    console.log('1. Testing server health...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Server is running:', healthResponse.data.message);

    // Test 2: Test hotel creation with image
    console.log('\n2. Testing hotel creation with image...');
    
    // Create a dummy image file for testing
    const testImagePath = path.join(__dirname, 'test-image.jpg');
    const testImageBuffer = Buffer.from('fake image data');
    fs.writeFileSync(testImagePath, testImageBuffer);

    const formData = new FormData();
    formData.append('name', 'Test Hotel');
    formData.append('description', 'Test hotel description');
    formData.append('location', 'Test Location');
    formData.append('address', 'Test Address');
    formData.append('rating', '4.5');
    formData.append('amenities', JSON.stringify(['WiFi', 'Pool']));
    formData.append('image', fs.createReadStream(testImagePath));

    try {
      const response = await axios.post(`${BASE_URL}/admin/hotels`, formData, {
        headers: {
          ...formData.getHeaders(),
          'Authorization': 'Bearer YOUR_ADMIN_TOKEN_HERE'
        }
      });
      console.log('✅ Hotel creation with image working');
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Hotel creation endpoint exists (requires auth)');
      } else if (error.response?.status === 400 && error.response.data.message.includes('image')) {
        console.log('❌ Image upload issue:', error.response.data.message);
      } else {
        console.log('❌ Hotel creation issue:', error.response?.data?.message || error.message);
      }
    }

    // Clean up test file
    if (fs.existsSync(testImagePath)) {
      fs.unlinkSync(testImagePath);
    }

    console.log('\n🎉 Image upload test completed!');
    console.log('\n📋 Manual Testing Steps:');
    console.log('   1. Login as admin');
    console.log('   2. Go to Admin Panel > Hotels tab');
    console.log('   3. Click "Add Hotel"');
    console.log('   4. Fill in hotel details');
    console.log('   5. Select an image file');
    console.log('   6. Submit the form');
    console.log('   7. Check if hotel is created successfully');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Server is not running. Start it with: npm start');
    }
  }
}

testImageUpload();
