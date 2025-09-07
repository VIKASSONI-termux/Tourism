const axios = require('axios');

async function testBookingCreation() {
  try {
    console.log('Testing booking creation...');
    
    // Test the health endpoint first
    const healthResponse = await axios.get('http://localhost:5000/api/health');
    console.log('Health check:', healthResponse.data);
    
    // Test the test booking endpoint
    const testResponse = await axios.post('http://localhost:5000/api/test-booking', {});
    console.log('Test booking response:', testResponse.data);
    
  } catch (error) {
    console.error('Error testing booking:', error.response?.data || error.message);
  }
}

testBookingCreation(); 