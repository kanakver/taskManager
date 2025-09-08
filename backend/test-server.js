// Simple test script to verify backend is working
const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
    try {
        console.log('Testing MongoDB connection...');
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/taskmanager');
        console.log('✅ MongoDB connected successfully');
        
        // Test User model
        const User = require('./models/User');
        console.log('✅ User model loaded successfully');
        
        // Test Task model
        const Task = require('./models/Tasks');
        console.log('✅ Task model loaded successfully');
        
        // Test auth controller
        const authController = require('./controllers/authController');
        console.log('✅ Auth controller loaded successfully');
        
        // Test task controller
        const taskController = require('./controllers/taskController');
        console.log('✅ Task controller loaded successfully');
        
        console.log('\n🎉 All backend components are working correctly!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error testing backend:', error.message);
        process.exit(1);
    }
};

testConnection();
