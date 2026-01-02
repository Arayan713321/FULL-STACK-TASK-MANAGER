# API Documentation

Complete API reference for the Task Manager application.

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User
Create a new user account.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "65abc123def456789",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "User already exists"
}
```

---

### Login User
Authenticate and receive JWT token.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "65abc123def456789",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

## User Profile Endpoints

### Get User Profile
Retrieve logged-in user's profile.

**Endpoint:** `GET /user/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "65abc123def456789",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### Update User Profile
Update user information.

**Endpoint:** `PUT /user/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "password": "newpassword123"  // Optional
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "65abc123def456789",
    "name": "John Updated",
    "email": "john.updated@example.com"
  }
}
```

---

## Task Endpoints

### Get All Tasks
Retrieve all tasks for the authenticated user with optional filters.

**Endpoint:** `GET /tasks`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): Filter by status (`todo`, `in-progress`, `completed`)
- `priority` (optional): Filter by priority (`low`, `medium`, `high`)
- `search` (optional): Search in title and description

**Example:**
```
GET /tasks?status=todo&priority=high&search=urgent
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "65abc456def789012",
      "title": "Complete project documentation",
      "description": "Write comprehensive API docs",
      "status": "in-progress",
      "priority": "high",
      "user": "65abc123def456789",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T14:20:00.000Z"
    },
    {
      "_id": "65abc789def012345",
      "title": "Review pull requests",
      "description": "Check and approve pending PRs",
      "status": "todo",
      "priority": "medium",
      "user": "65abc123def456789",
      "createdAt": "2024-01-16T09:15:00.000Z",
      "updatedAt": "2024-01-16T09:15:00.000Z"
    }
  ]
}
```

---

### Get Single Task
Retrieve a specific task by ID.

**Endpoint:** `GET /tasks/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "65abc456def789012",
    "title": "Complete project documentation",
    "description": "Write comprehensive API docs",
    "status": "in-progress",
    "priority": "high",
    "user": "65abc123def456789",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T14:20:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Task not found"
}
```

---

### Create Task
Create a new task.

**Endpoint:** `POST /tasks`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "New task title",
  "description": "Task description (optional)",
  "status": "todo",
  "priority": "medium"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "65abc999def111222",
    "title": "New task title",
    "description": "Task description (optional)",
    "status": "todo",
    "priority": "medium",
    "user": "65abc123def456789",
    "createdAt": "2024-01-17T11:00:00.000Z",
    "updatedAt": "2024-01-17T11:00:00.000Z"
  }
}
```

---

### Update Task
Update an existing task.

**Endpoint:** `PUT /tasks/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Updated task title",
  "description": "Updated description",
  "status": "completed",
  "priority": "low"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "65abc456def789012",
    "title": "Updated task title",
    "description": "Updated description",
    "status": "completed",
    "priority": "low",
    "user": "65abc123def456789",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-17T12:00:00.000Z"
  }
}
```

---

### Delete Task
Delete a task.

**Endpoint:** `DELETE /tasks/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {}
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Not authorized"
}
```

---

## Status Codes

- `200` - OK (Success)
- `201` - Created (Resource created successfully)
- `400` - Bad Request (Invalid input)
- `401` - Unauthorized (Missing or invalid token)
- `404` - Not Found (Resource not found)
- `500` - Internal Server Error

---

## Error Handling

All errors follow this format:
```json
{
  "success": false,
  "message": "Error description"
}
```

Common error messages:
- "User already exists" - Email already registered
- "Invalid credentials" - Wrong email or password
- "Not authorized, no token" - Missing JWT token
- "Not authorized, token failed" - Invalid or expired token
- "Task not found" - Task doesn't exist
- "Not authorized" - User doesn't own the resource

---

## Rate Limiting

- **Limit:** 100 requests per 10 minutes per IP
- **Response when exceeded (429):**
```json
{
  "success": false,
  "message": "Too many requests, please try again later"
}
```

---

## Data Validation

### User Registration
- `name`: Required, 2-50 characters
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters

### Task Creation/Update
- `title`: Required, maximum 100 characters
- `description`: Optional, maximum 500 characters
- `status`: Enum (`todo`, `in-progress`, `completed`)
- `priority`: Enum (`low`, `medium`, `high`)

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Tasks
```bash
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"title":"New Task","status":"todo","priority":"medium"}'
```

---

For a complete collection of API requests, import the `postman_collection.json` file into Postman.
