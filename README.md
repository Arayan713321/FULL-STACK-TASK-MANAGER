# Task Manager - Full Stack Application v2.0

A production-ready full-stack task management application built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring JWT authentication, CRUD operations, dark mode, and a modern responsive UI with advanced UX enhancements.

## 🚀 Features

### Authentication System
- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes
- Auto-logout on token expiry

### Task Management
- Create, Read, Update, Delete tasks
- Task status tracking (To Do, In Progress, Completed)
- Priority levels (Low, Medium, High)
- **Due dates with overdue indicators**
- Search and filter functionality
- **Server-side pagination** (configurable page size)
- **Advanced sorting** (by date, priority, due date)

### User Profile
- View and update profile information
- Change password
- Profile creation timestamp

### Modern UI/UX ✨
- **Toast notifications** (success, error, info, warning)
- **Loading skeletons** for better perceived performance
- **Empty states** with friendly messages
- **Confirmation dialogs** for destructive actions
- **Dark mode** with system preference detection
- Responsive design with TailwindCSS
- Smooth animations and transitions
- Clean and intuitive interface

## 📁 Project Structure

```
FULL STACK ASSIGNMENT/
├── backend/                 # Node.js + Express backend
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Auth & error handling
│   │   ├── models/         # MongoDB schemas
│   │   └── routes/         # API routes
│   ├── server.js           # Entry point
│   ├── package.json
│   └── .env.example
│
└── frontend/               # React + Vite frontend
    ├── src/
    │   ├── components/     # Reusable UI components
    │   ├── context/        # Auth context
    │   ├── pages/          # Page components
    │   ├── routes/         # Route protection
    │   ├── services/       # API services
    │   ├── styles/         # Global styles
    │   └── utils/          # Validation schemas
    ├── package.json
    └── .env.example
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **TailwindCSS** - Styling
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Axios** - HTTP client
- **Lucide React** - Icons

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

5. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional):
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

5. Open browser at `http://localhost:5173`

## 🔑 API Endpoints

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API documentation.

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### User Profile
- `GET /api/user/profile` - Get user profile (Protected)
- `PUT /api/user/profile` - Update user profile (Protected)

### Tasks
- `GET /api/tasks` - Get all tasks with pagination, sorting, and filtering (Protected)
  - Query params: `page`, `limit`, `sort`, `status`, `priority`, `search`
- `GET /api/tasks/:id` - Get single task (Protected)
- `POST /api/tasks` - Create task with optional due date (Protected)
- `PUT /api/tasks/:id` - Update task (Protected)
- `DELETE /api/tasks/:id` - Delete task (Protected)

## 🧪 Testing

Import the Postman collection from `postman_collection.json` to test all API endpoints.

## 🔒 Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token authentication
- Protected API routes
- Input validation and sanitization
- Rate limiting (100 requests per 10 minutes)
- Helmet.js security headers
- CORS configuration

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1920px and above)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 What's New in v2.0

### UX Enhancements
- ✨ **Toast Notifications**: Beautiful, non-intrusive notifications for all user actions
- ⏳ **Loading Skeletons**: Improved perceived performance during data fetching
- 📭 **Empty States**: Friendly messages when there's no data to display
- ⚠️ **Confirmation Dialogs**: Prevent accidental deletions with confirmation prompts
- 🌙 **Dark Mode**: Full dark mode support with manual toggle and system preference detection

### New Features
- 📅 **Due Dates**: Set and track task due dates with overdue warnings
- 📄 **Pagination**: Server-side pagination for better performance with large datasets
- 🔀 **Advanced Sorting**: Sort tasks by date, priority, or due date
- 🎨 **Enhanced UI**: Improved visual hierarchy and color-coded priorities

### Technical Improvements
- 🏗️ **Centralized Constants**: Better code organization and maintainability
- 🛡️ **User-Safe Errors**: Friendly error messages for better UX
- ⚡ **Performance**: Optimized database queries with proper indexing
- 📚 **Documentation**: Comprehensive CHANGELOG and updated docs

See [CHANGELOG.md](./CHANGELOG.md) for detailed release notes.

## 🚀 Deployment

See [SCALING_NOTES.md](./SCALING_NOTES.md) for deployment strategies and scaling recommendations.

## 📄 License

ISC

## 👨‍💻 Author

Built as a Frontend Developer Intern assignment demonstrating full-stack development capabilities.

---

**Note:** This is a production-ready application with proper error handling, security measures, and scalable architecture.
