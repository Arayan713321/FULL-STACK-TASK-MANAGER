// HTTP Status Codes
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500,
};

// Error Messages
export const ERROR_MESSAGES = {
    // Auth errors
    USER_EXISTS: 'An account with this email already exists',
    INVALID_CREDENTIALS: 'Invalid email or password',
    UNAUTHORIZED: 'Please log in to access this resource',
    TOKEN_INVALID: 'Your session has expired. Please log in again',

    // Task errors
    TASK_NOT_FOUND: 'Task not found',
    TASK_ACCESS_DENIED: 'You do not have permission to access this task',

    // Validation errors
    VALIDATION_ERROR: 'Please check your input and try again',

    // Server errors
    SERVER_ERROR: 'Something went wrong. Please try again later',
};

// Success Messages
export const SUCCESS_MESSAGES = {
    USER_REGISTERED: 'Account created successfully',
    USER_LOGGED_IN: 'Welcome back!',
    TASK_CREATED: 'Task created successfully',
    TASK_UPDATED: 'Task updated successfully',
    TASK_DELETED: 'Task deleted successfully',
    PROFILE_UPDATED: 'Profile updated successfully',
};

// Task constants
export const TASK_STATUS = {
    TODO: 'todo',
    IN_PROGRESS: 'in-progress',
    COMPLETED: 'completed',
};

export const TASK_PRIORITY = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
};

// Pagination
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 12;
export const MAX_LIMIT = 100;
