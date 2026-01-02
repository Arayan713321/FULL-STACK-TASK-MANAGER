# Backend - Task Manager API

RESTful API for the Task Manager application built with Node.js, Express, and MongoDB.

## 🏗️ Architecture

```
backend/
├── src/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   ├── userController.js  # User profile logic
│   │   └── taskController.js  # Task CRUD logic
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   └── errorHandler.js    # Error handling
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Task.js            # Task schema
│   └── routes/
│       ├── auth.js            # Auth routes
│       ├── user.js            # User routes
│       └── tasks.js           # Task routes
└── server.js                  # App entry point
```

## 🔧 Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

3. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## 📡 API Routes

### Authentication Routes (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user

### User Routes (`/api/user`)
- `GET /profile` - Get user profile (Protected)
- `PUT /profile` - Update user profile (Protected)

### Task Routes (`/api/tasks`)
- `GET /` - Get all tasks with filters (Protected)
- `GET /:id` - Get single task (Protected)
- `POST /` - Create new task (Protected)
- `PUT /:id` - Update task (Protected)
- `DELETE /:id` - Delete task (Protected)

## 🗄️ Database Models

### User Model
```javascript
{
  name: String (required, max 50 chars),
  email: String (required, unique, validated),
  password: String (required, hashed, min 6 chars),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Model
```javascript
{
  title: String (required, max 100 chars),
  description: String (optional, max 500 chars),
  status: Enum ['todo', 'in-progress', 'completed'],
  priority: Enum ['low', 'medium', 'high'],
  user: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication

Uses JWT (JSON Web Tokens) for authentication:
- Tokens expire in 7 days (configurable)
- Tokens must be sent in `Authorization` header as `Bearer <token>`
- Protected routes verify token using middleware

## 🛡️ Security Features

- **bcrypt** - Password hashing with 10 salt rounds
- **helmet** - Security headers
- **CORS** - Configured for frontend origin
- **Rate Limiting** - 100 requests per 10 minutes
- **Input Validation** - Mongoose schema validation
- **Error Handling** - Centralized error middleware

## 📊 Query Parameters

### Get Tasks (`GET /api/tasks`)
- `status` - Filter by status (todo, in-progress, completed)
- `priority` - Filter by priority (low, medium, high)
- `search` - Search in title and description

Example:
```
GET /api/tasks?status=todo&priority=high&search=urgent
```

## 🚀 Performance

- Database indexes on frequently queried fields
- Efficient query patterns
- Connection pooling with Mongoose

## 📝 Error Responses

All errors follow this format:
```json
{
  "success": false,
  "message": "Error description"
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

## 🧪 Testing

Use the provided Postman collection or test with curl:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variables
- **cors** - CORS middleware
- **helmet** - Security headers
- **express-rate-limit** - Rate limiting
- **express-validator** - Input validation

## 🔄 Development

- **nodemon** - Auto-restart on file changes
- Run `npm run dev` for development mode

---

For detailed API documentation, see [API_DOCUMENTATION.md](../API_DOCUMENTATION.md)
