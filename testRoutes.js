import axios from 'axios';

const testRoutes = async () => {
  try {
    console.log('Testing server routes...');
    
    // Test health endpoint
    const healthResponse = await axios.get('http://localhost:5000/api/health');
    console.log('Health endpoint:', healthResponse.data);
    
    // Test content endpoint
    const contentResponse = await axios.get('http://localhost:5000/api/content/home');
    console.log('Content endpoint:', contentResponse.data);
    
    console.log('All routes working!');
  } catch (error) {
    console.error('Error testing routes:', error.message);
  }
};

testRoutes(); 