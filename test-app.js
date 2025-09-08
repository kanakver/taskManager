#!/usr/bin/env node

const { execSync } = require('child_process');
const axios = require('axios');

console.log('🧪 Testing Task Management App...\n');

// Test configuration
const BACKEND_URL = 'http://localhost:5000';
const FRONTEND_URL = 'http://localhost:5173';
const API_BASE = `${BACKEND_URL}/api`;

// Test data
const testUser = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'testpassword123'
};

const testTask = {
    title: 'Test Task',
    description: 'This is a test task',
    status: 'pending'
};

let authToken = null;

async function testBackend() {
    console.log('🔧 Testing Backend...');
    
    try {
        // Test 1: Server is running
        console.log('  ✓ Testing server connection...');
        await axios.get(BACKEND_URL);
        console.log('  ✅ Backend server is running');
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            console.log('  ❌ Backend server is not running');
            console.log('  💡 Start it with: cd backend && npm run dev');
            return false;
        }
        console.log('  ✅ Backend server is running (expected error for root endpoint)');
    }

    try {
        // Test 2: User Registration
        console.log('  ✓ Testing user registration...');
        const registerResponse = await axios.post(`${API_BASE}/auth/register`, testUser);
        authToken = registerResponse.data.token;
        console.log('  ✅ User registration successful');
    } catch (error) {
        if (error.response?.status === 400 && error.response.data.message === 'User already exists') {
            console.log('  ✅ User already exists (expected)');
            
            // Try to login instead
            try {
                const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
                    email: testUser.email,
                    password: testUser.password
                });
                authToken = loginResponse.data.token;
                console.log('  ✅ User login successful');
            } catch (loginError) {
                console.log('  ❌ User login failed:', loginError.response?.data?.message);
                return false;
            }
        } else {
            console.log('  ❌ User registration failed:', error.response?.data?.message);
            return false;
        }
    }

    try {
        // Test 3: Get User Profile
        console.log('  ✓ Testing user profile...');
        const profileResponse = await axios.get(`${API_BASE}/auth/profile`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log('  ✅ User profile retrieved successfully');
    } catch (error) {
        console.log('  ❌ User profile failed:', error.response?.data?.message);
        return false;
    }

    try {
        // Test 4: Create Task
        console.log('  ✓ Testing task creation...');
        const createResponse = await axios.post(`${API_BASE}/tasks`, testTask, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        const taskId = createResponse.data.task._id;
        console.log('  ✅ Task created successfully');
        
        // Test 5: Get Tasks
        console.log('  ✓ Testing task retrieval...');
        const tasksResponse = await axios.get(`${API_BASE}/tasks`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log('  ✅ Tasks retrieved successfully');
        
        // Test 6: Update Task
        console.log('  ✓ Testing task update...');
        await axios.put(`${API_BASE}/tasks/${taskId}`, { status: 'done' }, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log('  ✅ Task updated successfully');
        
        // Test 7: Delete Task
        console.log('  ✓ Testing task deletion...');
        await axios.delete(`${API_BASE}/tasks/${taskId}`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log('  ✅ Task deleted successfully');
        
    } catch (error) {
        console.log('  ❌ Task operations failed:', error.response?.data?.message);
        return false;
    }

    console.log('  🎉 Backend tests passed!\n');
    return true;
}

async function testFrontend() {
    console.log('🎨 Testing Frontend...');
    
    try {
        // Test if frontend is running
        console.log('  ✓ Testing frontend connection...');
        await axios.get(FRONTEND_URL);
        console.log('  ✅ Frontend server is running');
        console.log('  🎉 Frontend tests passed!\n');
        return true;
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            console.log('  ❌ Frontend server is not running');
            console.log('  💡 Start it with: cd frontend/TaskManager && npm run dev');
            return false;
        }
        console.log('  ❌ Frontend test failed:', error.message);
        return false;
    }
}

async function runTests() {
    console.log('🚀 Starting comprehensive tests...\n');
    
    const backendOk = await testBackend();
    const frontendOk = await testFrontend();
    
    if (backendOk && frontendOk) {
        console.log('🎉 All tests passed! Your Task Management App is working correctly.');
        console.log('\n📱 Access your app at:');
        console.log(`   Frontend: ${FRONTEND_URL}`);
        console.log(`   Backend: ${BACKEND_URL}`);
        console.log('\n🔑 Test credentials:');
        console.log(`   Email: ${testUser.email}`);
        console.log(`   Password: ${testUser.password}`);
    } else {
        console.log('\n❌ Some tests failed. Please check the errors above.');
        process.exit(1);
    }
}

// Run tests
runTests().catch(console.error);
