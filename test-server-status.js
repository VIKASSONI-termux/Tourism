const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testServerStatus() {
  console.log('🔍 Testing Server Status...\n');

  try {
    // Test 1: Check if server is running
    console.log('1. Testing server health...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Server is running:', healthResponse.data.message);

    // Test 2: Check if hotels endpoint exists
    console.log('\n2. Testing hotels endpoint...');
    const hotelsResponse = await axios.get(`${BASE_URL}/hotels`);
    console.log('✅ Hotels endpoint working:', hotelsResponse.data.success);

    // Test 3: Check if admin hotels endpoint exists (should fail without auth)
    console.log('\n3. Testing admin hotels endpoint...');
    try {
      await axios.get(`${BASE_URL}/admin/hotels`);
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Admin hotels endpoint exists (requires auth)');
      } else {
        console.log('❌ Admin hotels endpoint issue:', error.response?.status);
      }
    }

    console.log('\n🎉 Server status test completed!');
    console.log('\n📋 Next Steps:');
    console.log('   1. Try adding a hotel through the admin panel');
    console.log('   2. Check server console for detailed error logs');
    console.log('   3. If still getting errors, check the console output above');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Server is not running. Start it with: npm start');
    }
  }
}

testServerStatus();
