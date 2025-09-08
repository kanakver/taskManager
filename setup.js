#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 Setting up Task Management App...\n');

// Check if Node.js is installed
try {
    const nodeVersion = execSync('node --version', { encoding: 'utf8' });
    console.log(`✅ Node.js version: ${nodeVersion.trim()}`);
} catch (error) {
    console.error('❌ Node.js is not installed. Please install Node.js first.');
    process.exit(1);
}

// Check if npm is installed
try {
    const npmVersion = execSync('npm --version', { encoding: 'utf8' });
    console.log(`✅ npm version: ${npmVersion.trim()}`);
} catch (error) {
    console.error('❌ npm is not installed. Please install npm first.');
    process.exit(1);
}

// Install backend dependencies
console.log('\n📦 Installing backend dependencies...');
try {
    execSync('npm install', { 
        cwd: path.join(__dirname, 'backend'),
        stdio: 'inherit'
    });
    console.log('✅ Backend dependencies installed');
} catch (error) {
    console.error('❌ Failed to install backend dependencies');
    process.exit(1);
}

// Install frontend dependencies
console.log('\n📦 Installing frontend dependencies...');
try {
    execSync('npm install', { 
        cwd: path.join(__dirname, 'frontend', 'TaskManager'),
        stdio: 'inherit'
    });
    console.log('✅ Frontend dependencies installed');
} catch (error) {
    console.error('❌ Failed to install frontend dependencies');
    process.exit(1);
}

// Create .env file for backend if it doesn't exist
const envPath = path.join(__dirname, 'backend', '.env');
if (!fs.existsSync(envPath)) {
    console.log('\n📝 Creating .env file for backend...');
    const envContent = `# Database
MONGO_URI=mongodb://localhost:27017/taskmanager

# JWT Secret (generate a strong secret key)
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random_${Date.now()}

# Server
PORT=5000

# Client URL (for CORS)
CLIENT_URL=http://localhost:5173`;

    fs.writeFileSync(envPath, envContent);
    console.log('✅ .env file created');
    console.log('⚠️  Please update the JWT_SECRET in backend/.env with a strong secret key');
} else {
    console.log('✅ .env file already exists');
}

// Create uploads directory
const uploadsPath = path.join(__dirname, 'backend', 'uploads');
if (!fs.existsSync(uploadsPath)) {
    console.log('\n📁 Creating uploads directory...');
    fs.mkdirSync(uploadsPath, { recursive: true });
    console.log('✅ Uploads directory created');
} else {
    console.log('✅ Uploads directory already exists');
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Make sure MongoDB is running on your system');
console.log('2. Update the JWT_SECRET in backend/.env with a strong secret key');
console.log('3. Run the app with: node start-dev.js');
console.log('4. Or start manually:');
console.log('   - Backend: cd backend && npm run dev');
console.log('   - Frontend: cd frontend/TaskManager && npm run dev');
console.log('\n🌐 The app will be available at:');
console.log('   - Frontend: http://localhost:5173');
console.log('   - Backend: http://localhost:5000');
