# 🚀 SETUP INSTRUCTIONS - START HERE

## Welcome to Your Task Manager Application!

This is a **complete, production-ready full-stack application** built with the MERN stack. Follow these simple steps to get started.

---

## ⚡ Quick Setup (5 Minutes)

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Backend Environment

**Create a `.env` file** in the `backend` folder with this content:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=my_super_secret_jwt_key_for_development_only
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

> **Note:** You can use MongoDB Atlas (cloud) instead of local MongoDB. See [QUICK_START.md](./QUICK_START.md) for details.

### Step 3: Start Backend Server
```bash
# Make sure you're in the backend folder
npm run dev
```

You should see: `✅ MongoDB Connected` and `🚀 Server running on port 5000`

### Step 4: Install Frontend Dependencies (New Terminal)
```bash
cd frontend
npm install
```

### Step 5: Start Frontend Server
```bash
# Make sure you're in the frontend folder
npm run dev
```

You should see: `➜ Local: http://localhost:5173/`

### Step 6: Open Your Browser
Go to **http://localhost:5173** and start using the app!

---

## 📋 What You Can Do

1. **Register** a new account
2. **Login** to your dashboard
3. **Create** tasks with different priorities
4. **Search** and **filter** your tasks
5. **Update** your profile
6. **Manage** tasks (edit, delete, mark complete)

---

## 📚 Documentation

- **[README.md](./README.md)** - Project overview
- **[QUICK_START.md](./QUICK_START.md)** - Detailed setup guide
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference
- **[SCALING_NOTES.md](./SCALING_NOTES.md)** - Deployment & scaling strategies
- **[postman_collection.json](./postman_collection.json)** - API testing collection

---

## 🆘 Need Help?

### MongoDB Not Running?
**Option 1:** Install MongoDB locally from https://www.mongodb.com/try/download/community

**Option 2:** Use MongoDB Atlas (free cloud database):
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `MONGODB_URI` in `.env`

### Port Already in Use?
Change the `PORT` in backend `.env` to a different number (e.g., 5001)

### Other Issues?
Check [QUICK_START.md](./QUICK_START.md) for troubleshooting

---

## ✨ Features Included

✅ JWT Authentication  
✅ Task CRUD Operations  
✅ Search & Filter  
✅ User Profile Management  
✅ Responsive Design  
✅ Modern UI with TailwindCSS  
✅ Form Validation  
✅ Error Handling  
✅ Security Best Practices  
✅ Production Ready  

---

## 🎯 Tech Stack

**Backend:** Node.js, Express, MongoDB, JWT, bcrypt  
**Frontend:** React, Vite, TailwindCSS, React Hook Form, Zod  

---

**Ready to start? Run the commands above and you're good to go! 🚀**
