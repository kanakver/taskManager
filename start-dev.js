#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Task Management App...\n');

// Start backend
console.log('📡 Starting backend server...');
const backend = spawn('npm', ['run', 'dev'], {
    cwd: path.join(__dirname, 'backend'),
    stdio: 'pipe',
    shell: true
});

backend.stdout.on('data', (data) => {
    console.log(`[Backend] ${data.toString().trim()}`);
});

backend.stderr.on('data', (data) => {
    console.error(`[Backend Error] ${data.toString().trim()}`);
});

// Start frontend after a short delay
setTimeout(() => {
    console.log('\n🎨 Starting frontend server...');
    const frontend = spawn('npm', ['run', 'dev'], {
        cwd: path.join(__dirname, 'frontend', 'TaskManager'),
        stdio: 'pipe',
        shell: true
    });

    frontend.stdout.on('data', (data) => {
        console.log(`[Frontend] ${data.toString().trim()}`);
    });

    frontend.stderr.on('data', (data) => {
        console.error(`[Frontend Error] ${data.toString().trim()}`);
    });

    // Handle process termination
    process.on('SIGINT', () => {
        console.log('\n🛑 Shutting down servers...');
        backend.kill();
        frontend.kill();
        process.exit(0);
    });

}, 2000);

// Handle backend errors
backend.on('error', (error) => {
    console.error('❌ Failed to start backend:', error.message);
    console.log('\n💡 Make sure you have:');
    console.log('   1. Node.js installed');
    console.log('   2. MongoDB running');
    console.log('   3. Backend dependencies installed (npm install in backend folder)');
    console.log('   4. .env file created in backend folder');
});

console.log('\n✅ Both servers are starting...');
console.log('📱 Frontend will be available at: http://localhost:5173');
console.log('🔧 Backend will be available at: http://localhost:5000');
console.log('\nPress Ctrl+C to stop both servers');
