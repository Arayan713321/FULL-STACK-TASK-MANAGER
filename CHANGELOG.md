# Changelog

All notable changes to the Task Manager application will be documented in this file.

## [2.0.0] - 2025-12-30

### 🎨 UX Enhancements

#### Added
- **Toast Notification System**: Beautiful toast notifications for success, error, info, and warning messages
  - Auto-dismiss after 4 seconds
  - Stacked notifications with smooth animations
  - Color-coded by type with icons
  
- **Loading Skeletons**: Improved perceived performance with skeleton loading states
  - Card skeleton for task lists
  - List skeleton for other content
  
- **Empty States**: Friendly empty state components
  - Customizable icon, title, description, and action button
  - Used throughout the app for better UX
  
- **Confirmation Dialogs**: Prevent accidental destructive actions
  - Confirm before deleting tasks
  - Warning icon and clear messaging

- **Dark Mode**: Full dark mode support
  - System preference detection
  - Manual toggle in navbar
  - Persistent theme preference in localStorage
  - Smooth transitions between themes
  - Dark mode styles for all components

### 📅 New Features

#### Task Management
- **Due Dates**: Set due dates for tasks
  - Visual due date indicators
  - Overdue warnings with red badges
  - "Due today", "Due tomorrow", "Due in X days" formatting
  - Calendar and alert icons

#### Backend Improvements
- **Pagination**: Server-side pagination for task lists
  - Configurable page size (default: 12 tasks)
  - Maximum limit: 100 tasks per page
  - Total count and page information in response

- **Advanced Sorting**: Multiple sort options
  - Newest first (default)
  - Oldest first
  - High priority first
  - Low priority first
  - By due date

- **Enhanced Filtering**: Improved query performance
  - Filter by status (todo, in-progress, completed)
  - Filter by priority (low, medium, high)
  - Search in title and description
  - Combined filters support

### 🔧 Technical Improvements

#### Code Quality
- **Centralized Constants**: Frontend and backend constants
  - Task statuses and priorities
  - Toast types
  - HTTP status codes
  - Error and success messages
  - Sort and pagination options

- **User-Safe Error Messages**: Improved error handling
  - Friendly error messages for users
  - Detailed logging for developers
  - Consistent error format across API

#### Performance
- **Database Indexing**: Optimized queries
  - Indexed user + status
  - Indexed user + priority
  - Faster task retrieval

### 🎯 UI/UX Polish

- Smooth theme transitions
- Consistent dark mode across all pages
- Enhanced color palette for dark mode
- Improved accessibility with ARIA labels
- Better visual hierarchy
- Responsive design improvements

### 📚 Documentation

- Updated README with new features
- Created CHANGELOG.md
- Enhanced API documentation
- Updated setup instructions

## [1.0.0] - 2025-12-30

### Initial Release

- User authentication (register, login, logout)
- JWT-based auth with bcrypt password hashing
- Task CRUD operations
- User profile management
- Search and filter tasks
- Responsive UI with TailwindCSS
- RESTful API with Express and MongoDB
- Form validation with React Hook Form and Zod
- Protected routes
- Comprehensive documentation
