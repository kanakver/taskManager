# Deployment Guide

## Local Development

### Quick Start
```bash
# 1. Clone the repository
git clone <your-repo-url>
cd task-manager

# 2. Run setup (installs dependencies and creates .env)
npm run setup

# 3. Start the application
npm start
```

### Manual Setup
```bash
# Backend
cd backend
npm install
# Create .env file with MongoDB URI and JWT secret
npm run dev

# Frontend (in another terminal)
cd frontend/TaskManager
npm install
npm run dev
```

## Production Deployment

### Backend Deployment (Railway, Heroku, etc.)

1. **Set Environment Variables**:
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: A strong secret key for JWT signing
   - `PORT`: Port number (usually provided by the platform)
   - `CLIENT_URL`: Your frontend URL

2. **Deploy**:
   - Connect your GitHub repository
   - Set the build command: `npm install`
   - Set the start command: `npm start`
   - Deploy

### Frontend Deployment (Vercel, Netlify, etc.)

1. **Update API URL**:
   - Edit `frontend/TaskManager/src/services/api.js`
   - Change `API_BASE_URL` to your backend URL

2. **Deploy**:
   - Connect your GitHub repository
   - Set the build command: `npm run build`
   - Set the output directory: `dist`
   - Deploy

### Database Setup (MongoDB Atlas)

1. **Create MongoDB Atlas Account**:
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a free account

2. **Create Cluster**:
   - Create a new cluster
   - Choose a region close to your users
   - Select M0 (free tier)

3. **Configure Database Access**:
   - Go to Database Access
   - Add a new database user
   - Set username and password
   - Give read/write access to the database

4. **Configure Network Access**:
   - Go to Network Access
   - Add IP address (0.0.0.0/0 for all IPs, or your specific IPs)
   - Or add your deployment platform's IP ranges

5. **Get Connection String**:
   - Go to Clusters
   - Click Connect
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with your database name

## Environment Variables

### Backend (.env)
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
PORT=5000
CLIENT_URL=https://your-frontend-domain.com
```

### Frontend (Update in code)
```javascript
// In frontend/TaskManager/src/services/api.js
const API_BASE_URL = 'https://your-backend-domain.com/api';
```

## Testing

### Run Tests
```bash
# Test the entire application
npm test

# Test individual components
cd backend && npm test
cd frontend/TaskManager && npm test
```

### Manual Testing Checklist

- [ ] User registration works
- [ ] User login works
- [ ] Task creation works
- [ ] Task editing works
- [ ] Task deletion works
- [ ] Search functionality works
- [ ] Filter functionality works
- [ ] Pagination works
- [ ] Responsive design works on mobile
- [ ] Error handling works properly

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**:
   - Check if MongoDB is running locally
   - Verify the connection string
   - Check network access settings in MongoDB Atlas

2. **CORS Error**:
   - Update `CLIENT_URL` in backend .env
   - Check if frontend URL matches exactly

3. **JWT Token Error**:
   - Verify JWT_SECRET is set
   - Check if token is being sent in headers
   - Verify token expiration

4. **Frontend Not Loading**:
   - Check if backend is running
   - Verify API_BASE_URL is correct
   - Check browser console for errors

### Debug Mode

Enable debug logging in backend:
```javascript
// In backend/server.js
console.log('Environment:', process.env.NODE_ENV);
console.log('MongoDB URI:', process.env.MONGO_URI);
console.log('JWT Secret:', process.env.JWT_SECRET ? 'Set' : 'Not set');
```

## Performance Optimization

### Backend
- Use MongoDB indexes for frequently queried fields
- Implement caching for frequently accessed data
- Use compression middleware
- Optimize database queries

### Frontend
- Implement code splitting
- Use lazy loading for routes
- Optimize images and assets
- Implement service worker for caching

## Security Considerations

- Use HTTPS in production
- Implement rate limiting
- Validate all inputs
- Use environment variables for secrets
- Implement proper error handling
- Use CORS properly
- Implement CSRF protection
- Regular security updates

## Monitoring

- Set up error tracking (Sentry, etc.)
- Monitor database performance
- Track API response times
- Monitor user activity
- Set up alerts for critical errors
