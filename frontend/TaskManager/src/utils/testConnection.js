// Test script to verify frontend-backend connection
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const testConnection = async () => {
    try {
        console.log('Testing frontend-backend connection...');
        
        // Test if backend is running
        const response = await axios.get(`${API_BASE_URL.replace('/api', '')}/`);
        console.log('❌ Backend root endpoint should not exist');
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            console.error('❌ Backend server is not running. Please start it with: npm run dev');
            return false;
        }
        // This is expected since we don't have a root endpoint
        console.log('✅ Backend server is running');
    }
    
    try {
        // Test auth endpoints
        const authResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
            email: 'test@example.com',
            password: 'testpassword'
        });
        console.log('❌ Test login should fail');
    } catch (error) {
        if (error.response?.status === 401) {
            console.log('✅ Auth endpoints are working (expected 401 for invalid credentials)');
        } else {
            console.error('❌ Auth endpoints error:', error.message);
            return false;
        }
    }
    
    console.log('🎉 Frontend-backend connection test completed!');
    return true;
};

// Auto-run test when imported
testConnection();
