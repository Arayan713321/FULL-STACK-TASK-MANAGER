# Quick Start Guide

This guide will help you get the Task Manager application up and running in minutes.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - Choose one:
  - Local: [Download MongoDB Community](https://www.mongodb.com/try/download/community)
  - Cloud: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Free tier available)
- **npm** (comes with Node.js) or **yarn**

## Step 1: Backend Setup

### 1.1 Navigate to Backend Directory
```bash
cd backend
```

### 1.2 Install Dependencies
```bash
npm install
```

### 1.3 Configure Environment Variables

Create a `.env` file in the `backend` directory:
```bash
# On Windows (PowerShell)
Copy-Item .env.example .env

# On Mac/Linux
cp .env.example .env
```

Edit the `.env` file with your settings:

**For Local MongoDB:**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

**For MongoDB Atlas:**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/task-manager?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

> **Important:** Generate a secure JWT_SECRET for production:
> ```bash
> node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
> ```

### 1.4 Start MongoDB (if using local)
```bash
# Windows
mongod

# Mac (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### 1.5 Start Backend Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server running in development mode on port 5000
```

## Step 2: Frontend Setup

### 2.1 Open New Terminal and Navigate to Frontend
```bash
cd frontend
```

### 2.2 Install Dependencies
```bash
npm install
```

### 2.3 Start Development Server
```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## Step 3: Access the Application

1. Open your browser and go to: **http://localhost:5173**
2. You'll be redirected to the login page
3. Click "Create one" to register a new account
4. Fill in your details and register
5. You'll be automatically logged in and redirected to the dashboard

## Step 4: Test the Application

### Create Your First Task
1. Click the "New Task" button
2. Fill in:
   - Title: "My First Task"
   - Description: "Testing the task manager"
   - Status: "To Do"
   - Priority: "High"
3. Click "Create Task"

### Try Other Features
- ✅ Search for tasks
- ✅ Filter by status and priority
- ✅ Edit a task
- ✅ Mark a task as completed
- ✅ Delete a task
- ✅ Update your profile

## Troubleshooting

### Backend Issues

**Error: "MongoDB connection failed"**
- Ensure MongoDB is running
- Check your MONGODB_URI in `.env`
- For Atlas, verify your IP is whitelisted

**Error: "Port 5000 already in use"**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Frontend Issues

**Error: "Cannot connect to backend"**
- Ensure backend is running on port 5000
- Check browser console for CORS errors
- Verify `vite.config.js` proxy settings

**Error: "Module not found"**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## API Testing with Postman

1. Import `postman_collection.json` into Postman
2. Set the `base_url` variable to `http://localhost:5000/api`
3. Register a user using the "Register User" request
4. Copy the token from the response
5. Set the `token` variable in Postman
6. Test all other endpoints

## Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

The production build will be in `frontend/dist/`

## Next Steps

- Read [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API details
- Check [SCALING_NOTES.md](./SCALING_NOTES.md) for deployment strategies
- Explore the code structure in respective README files

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review the error logs in the terminal
3. Ensure all prerequisites are installed correctly

---

**Congratulations! Your Task Manager is now running! 🎉**
