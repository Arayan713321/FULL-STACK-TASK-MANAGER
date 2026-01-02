# Frontend - Task Manager UI

Modern, responsive React application for task management built with Vite and TailwindCSS.

## 🏗️ Architecture

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.jsx       # Button component
│   │   ├── Card.jsx         # Card container
│   │   ├── Input.jsx        # Form input
│   │   ├── Modal.jsx        # Modal dialog
│   │   ├── Navbar.jsx       # Navigation bar
│   │   └── TaskCard.jsx     # Task display card
│   ├── context/
│   │   └── AuthContext.jsx  # Authentication state
│   ├── pages/
│   │   ├── Login.jsx        # Login page
│   │   ├── Register.jsx     # Registration page
│   │   ├── Dashboard.jsx    # Main dashboard
│   │   └── Profile.jsx      # User profile
│   ├── routes/
│   │   └── ProtectedRoute.jsx  # Route protection
│   ├── services/
│   │   ├── api.js           # Axios instance
│   │   ├── authService.js   # Auth API calls
│   │   └── taskService.js   # Task API calls
│   ├── styles/
│   │   └── index.css        # Global styles
│   ├── utils/
│   │   └── validationSchemas.js  # Zod schemas
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🔧 Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment (optional):
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## 🎨 Component Library

### Core Components

#### Button
Reusable button with variants and loading state.
```jsx
<Button variant="primary" loading={false}>
  Click Me
</Button>
```

Variants: `primary`, `secondary`, `danger`

#### Input
Form input with label and error handling.
```jsx
<Input 
  label="Email" 
  type="email" 
  error={errors.email?.message}
  {...register('email')}
/>
```

#### Card
Container component with consistent styling.
```jsx
<Card className="custom-class">
  Content here
</Card>
```

#### Modal
Dialog component with backdrop and animations.
```jsx
<Modal isOpen={isOpen} onClose={handleClose} title="Modal Title">
  Modal content
</Modal>
```

#### TaskCard
Task display with status, priority, and actions.
```jsx
<TaskCard 
  task={taskData} 
  onEdit={handleEdit} 
  onDelete={handleDelete}
/>
```

## 🔐 Authentication Flow

1. **Registration**
   - User fills registration form
   - Form validated with Zod
   - API call to `/api/auth/register`
   - JWT token stored in localStorage
   - Redirect to dashboard

2. **Login**
   - User enters credentials
   - Form validated
   - API call to `/api/auth/login`
   - JWT token stored
   - Redirect to dashboard

3. **Protected Routes**
   - Check for JWT token
   - Verify authentication
   - Redirect to login if not authenticated

4. **Logout**
   - Clear localStorage
   - Redirect to login

## 📱 Pages

### Login (`/login`)
- Email and password form
- Form validation with Zod
- Error handling
- Link to registration

### Register (`/register`)
- Full name, email, password fields
- Password confirmation
- Form validation
- Link to login

### Dashboard (`/dashboard`)
- Task statistics (To Do, In Progress, Completed)
- Search functionality
- Filter by status and priority
- Create new task
- Edit/delete tasks
- Task cards with status indicators

### Profile (`/profile`)
- View user information
- Update name and email
- Change password
- Success/error notifications

## 🎨 Styling

Built with TailwindCSS featuring:
- Custom color palette (primary blues)
- Gradient backgrounds
- Smooth animations
- Responsive breakpoints
- Custom utility classes

### Custom Classes
- `.container-custom` - Max-width container with padding
- `.card` - Card styling
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger` - Button variants
- `.input` - Input field styling
- `.glass` - Glassmorphism effect
- `.gradient-primary` - Primary gradient

## 🔄 State Management

### Auth Context
Provides authentication state and methods:
```jsx
const { user, login, register, logout, isAuthenticated } = useAuth();
```

## 📡 API Integration

### Axios Configuration
- Base URL: `/api`
- Automatic JWT token attachment
- Response/error interceptors
- Auto-redirect on 401

### Services

#### authService
- `register(userData)` - Register user
- `login(credentials)` - Login user
- `logout()` - Logout user
- `getProfile()` - Get user profile
- `updateProfile(userData)` - Update profile

#### taskService
- `getTasks(filters)` - Get all tasks
- `getTask(id)` - Get single task
- `createTask(taskData)` - Create task
- `updateTask(id, taskData)` - Update task
- `deleteTask(id)` - Delete task

## ✅ Form Validation

Using Zod schemas for validation:
- Registration: name, email, password, confirmPassword
- Login: email, password
- Task: title, description, status, priority
- Profile: name, email, password (optional)

## 🎯 Features

- ✅ JWT Authentication
- ✅ Protected Routes
- ✅ Form Validation
- ✅ Error Handling
- ✅ Loading States
- ✅ Responsive Design
- ✅ Search & Filter
- ✅ CRUD Operations
- ✅ Smooth Animations
- ✅ Modern UI/UX

## 📦 Dependencies

- **react** - UI library
- **react-dom** - React DOM rendering
- **react-router-dom** - Routing
- **axios** - HTTP client
- **react-hook-form** - Form handling
- **zod** - Schema validation
- **@hookform/resolvers** - Form validation integration
- **lucide-react** - Icon library
- **tailwindcss** - Utility-first CSS
- **vite** - Build tool

## 🚀 Build & Deploy

```bash
# Build for production
npm run build

# Output in dist/ directory
# Deploy dist/ to your hosting service
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette.

### Components
All components are in `src/components/` and can be easily customized.

### Layouts
Modify page layouts in `src/pages/`.

---

For API integration details, see [API_DOCUMENTATION.md](../API_DOCUMENTATION.md)
