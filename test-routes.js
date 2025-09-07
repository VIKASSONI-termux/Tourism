const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testRoutes() {
  console.log('🔍 Testing Hotel Routes...\n');

  try {
    // Test 1: Check if server is running
    console.log('1. Testing server health...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Server is running:', healthResponse.data.message);

    // Test 2: Check if hotels endpoint exists (should return empty array)
    console.log('\n2. Testing hotels endpoint...');
    const hotelsResponse = await axios.get(`${BASE_URL}/hotels`);
    console.log('✅ Hotels endpoint working:', hotelsResponse.data.success);
    console.log('   Hotels found:', hotelsResponse.data.data.length);

    // Test 3: Check admin hotels endpoint (should fail without auth)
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

    // Test 4: Check admin rooms endpoint (should fail without auth)
    console.log('\n4. Testing admin rooms endpoint...');
    try {
      await axios.get(`${BASE_URL}/admin/rooms`);
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Admin rooms endpoint exists (requires auth)');
      } else {
        console.log('❌ Admin rooms endpoint issue:', error.response?.status);
      }
    }

    console.log('\n🎉 Route testing completed!');
    console.log('\n📋 If you see "Route not found" errors:');
    console.log('   1. Make sure the server is restarted');
    console.log('   2. Check that all routes are properly defined');
    console.log('   3. Verify the server.js file has the hotel routes');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Server is not running. Start it with: npm start');
    }
  }
}

testRoutes();
