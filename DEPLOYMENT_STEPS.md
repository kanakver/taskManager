# 🚀 Task Manager App - Deployment Guide

## 📋 Prerequisites

Before deploying, ensure you have:
- Node.js (v16 or higher)
- MongoDB Atlas account (free tier available)
- GitHub account
- Vercel account (for frontend)
- Railway/Render account (for backend)

## 🎯 Quick Deployment (Recommended)

### 1. **Backend Deployment (Railway)**

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy Backend**
   ```bash
   # Connect your GitHub repository
   # Select the backend folder as root directory
   ```

3. **Set Environment Variables in Railway**
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager
   JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
   PORT=5000
   CLIENT_URL=https://your-frontend-domain.vercel.app
   ```

4. **Get Backend URL**
   - Railway will provide a URL like: `https://your-app.railway.app`

### 2. **Frontend Deployment (Vercel)**

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Deploy Frontend**
   ```bash
   # Connect your GitHub repository
   # Select the frontend/TaskManager folder as root directory
   ```

3. **Update API URL**
   - In `frontend/TaskManager/src/services/api.js`
   - Change `API_BASE_URL` to your Railway backend URL

4. **Set Environment Variables in Vercel**
   ```
   VITE_API_URL=https://your-backend.railway.app/api
   ```

### 3. **Database Setup (MongoDB Atlas)**

1. **Create MongoDB Atlas Account**
   - Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
   - Create a free account

2. **Create Cluster**
   - Choose M0 (Free) tier
   - Select a region close to your users
   - Create cluster

3. **Configure Database Access**
   - Go to Database Access
   - Add new database user
   - Set username and password
   - Give read/write access

4. **Configure Network Access**
   - Go to Network Access
   - Add IP address (0.0.0.0/0 for all IPs)
   - Or add your deployment platform IPs

5. **Get Connection String**
   - Go to Clusters → Connect
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` and `<dbname>`

## 🔧 Manual Deployment Steps

### Backend Deployment

#### Option 1: Railway
```bash
# 1. Install Railway CLI
npm install -g @railway/cli

# 2. Login to Railway
railway login

# 3. Initialize project
cd backend
railway init

# 4. Deploy
railway up
```

#### Option 2: Render
```bash
# 1. Connect GitHub repository to Render
# 2. Set build command: npm install
# 3. Set start command: npm start
# 4. Add environment variables
```

#### Option 3: Heroku
```bash
# 1. Install Heroku CLI
# 2. Login to Heroku
heroku login

# 3. Create app
heroku create your-app-name

# 4. Set environment variables
heroku config:set MONGO_URI=your_mongo_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set CLIENT_URL=your_frontend_url

# 5. Deploy
git push heroku main
```

### Frontend Deployment

#### Option 1: Vercel
```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy
cd frontend/TaskManager
vercel

# 4. Set environment variables
vercel env add VITE_API_URL
```

#### Option 2: Netlify
```bash
# 1. Build the project
cd frontend/TaskManager
npm run build

# 2. Deploy to Netlify
# - Drag and drop dist folder to Netlify
# - Or connect GitHub repository
```

#### Option 3: GitHub Pages
```bash
# 1. Install gh-pages
npm install --save-dev gh-pages

# 2. Add to package.json
"homepage": "https://yourusername.github.io/task-manager",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}

# 3. Deploy
npm run deploy
```

## 🌐 Environment Variables

### Backend (.env)
```env
# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager

# JWT Secret (generate a strong secret key)
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random

# Server
PORT=5000

# Client URL (for CORS)
CLIENT_URL=https://your-frontend-domain.vercel.app
```

### Frontend (.env)
```env
# API Base URL
VITE_API_URL=https://your-backend.railway.app/api
```

## 🔗 Domain Configuration

### Custom Domain (Optional)
1. **Backend (Railway)**
   - Go to Railway dashboard
   - Select your project
   - Go to Settings → Domains
   - Add custom domain

2. **Frontend (Vercel)**
   - Go to Vercel dashboard
   - Select your project
   - Go to Settings → Domains
   - Add custom domain

## 🚨 Common Issues & Solutions

### 1. CORS Errors
**Problem**: Frontend can't connect to backend
**Solution**: 
- Check `CLIENT_URL` in backend environment variables
- Ensure frontend URL matches exactly

### 2. Database Connection Issues
**Problem**: Backend can't connect to MongoDB
**Solution**:
- Verify MongoDB Atlas cluster is running
- Check network access settings
- Verify connection string format

### 3. Build Failures
**Problem**: Frontend build fails
**Solution**:
- Check Node.js version compatibility
- Clear node_modules and reinstall
- Check for TypeScript errors

### 4. Environment Variables Not Loading
**Problem**: Environment variables not accessible
**Solution**:
- Restart the deployment
- Check variable names (case-sensitive)
- Verify deployment platform settings

## 📊 Monitoring & Maintenance

### 1. **Backend Monitoring**
- Railway: Built-in metrics and logs
- Render: Health checks and logs
- Heroku: Add-ons for monitoring

### 2. **Frontend Monitoring**
- Vercel: Built-in analytics
- Netlify: Analytics add-on
- Google Analytics integration

### 3. **Database Monitoring**
- MongoDB Atlas: Built-in monitoring
- Set up alerts for connection issues
- Monitor database usage

## 🔄 Updates & Maintenance

### 1. **Updating Backend**
```bash
# 1. Make changes to code
# 2. Commit to GitHub
# 3. Railway/Render will auto-deploy
```

### 2. **Updating Frontend**
```bash
# 1. Make changes to code
# 2. Commit to GitHub
# 3. Vercel will auto-deploy
```

### 3. **Database Migrations**
```bash
# 1. Update models in backend
# 2. Deploy backend
# 3. MongoDB will handle schema updates
```

## 🎉 Post-Deployment Checklist

- [ ] Backend is accessible via URL
- [ ] Frontend is accessible via URL
- [ ] Database connection is working
- [ ] User registration works
- [ ] User login works
- [ ] Task creation works
- [ ] Task management works
- [ ] Search and filter work
- [ ] Responsive design works on mobile
- [ ] Error handling works properly

## 📱 Testing Your Deployment

### 1. **Test User Flow**
1. Register a new account
2. Login with the account
3. Create a new task
4. Edit the task
5. Delete the task
6. Test search and filter

### 2. **Test Mobile Responsiveness**
1. Open on mobile device
2. Test all features
3. Check navigation
4. Verify forms work

### 3. **Test Performance**
1. Check page load times
2. Test with multiple tasks
3. Verify search performance
4. Check pagination

## 🆘 Support & Troubleshooting

### Getting Help
1. Check deployment platform logs
2. Check browser console for errors
3. Check network tab for API calls
4. Verify environment variables

### Common Commands
```bash
# Check backend logs
railway logs

# Check frontend build
npm run build

# Test locally
npm run dev
```

## 🎯 Production Optimization

### 1. **Performance**
- Enable gzip compression
- Optimize images
- Use CDN for static assets
- Implement caching

### 2. **Security**
- Use HTTPS
- Set secure headers
- Implement rate limiting
- Regular security updates

### 3. **Monitoring**
- Set up error tracking (Sentry)
- Monitor performance
- Set up alerts
- Regular backups

---

## 🚀 Quick Start Commands

```bash
# 1. Clone repository
git clone <your-repo-url>
cd task-manager

# 2. Setup locally
npm run setup

# 3. Start development
npm start

# 4. Test the app
npm test
```

Your Task Manager app is now ready for production! 🎉
