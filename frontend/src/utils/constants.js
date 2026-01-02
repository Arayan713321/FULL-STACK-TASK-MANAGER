// Task statuses
export const TASK_STATUS = {
    TODO: 'todo',
    IN_PROGRESS: 'in-progress',
    COMPLETED: 'completed',
};

export const TASK_STATUS_LABELS = {
    [TASK_STATUS.TODO]: 'To Do',
    [TASK_STATUS.IN_PROGRESS]: 'In Progress',
    [TASK_STATUS.COMPLETED]: 'Completed',
};

// Task priorities
export const TASK_PRIORITY = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
};

export const TASK_PRIORITY_LABELS = {
    [TASK_PRIORITY.LOW]: 'Low',
    [TASK_PRIORITY.MEDIUM]: 'Medium',
    [TASK_PRIORITY.HIGH]: 'High',
};

// Priority colors
export const PRIORITY_COLORS = {
    [TASK_PRIORITY.LOW]: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
    [TASK_PRIORITY.MEDIUM]: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
    [TASK_PRIORITY.HIGH]: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
};

// Toast types
export const TOAST_TYPES = {
    SUCCESS: 'success',
    ERROR: 'error',
    INFO: 'info',
    WARNING: 'warning',
};

// Pagination
export const DEFAULT_PAGE_SIZE = 12;
export const PAGE_SIZE_OPTIONS = [6, 12, 24, 48];

// Sort options
export const SORT_OPTIONS = {
    NEWEST: 'newest',
    OLDEST: 'oldest',
    PRIORITY_HIGH: 'priority-high',
    PRIORITY_LOW: 'priority-low',
    DUE_DATE: 'due-date',
};

export const SORT_LABELS = {
    [SORT_OPTIONS.NEWEST]: 'Newest First',
    [SORT_OPTIONS.OLDEST]: 'Oldest First',
    [SORT_OPTIONS.PRIORITY_HIGH]: 'High Priority First',
    [SORT_OPTIONS.PRIORITY_LOW]: 'Low Priority First',
    [SORT_OPTIONS.DUE_DATE]: 'Due Date',
};
