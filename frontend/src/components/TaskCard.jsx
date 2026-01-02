import { Edit2, Trash2, CheckCircle, Circle, Clock, Calendar, AlertCircle } from 'lucide-react';
import Card from './Card';
import { PRIORITY_COLORS, TASK_STATUS_LABELS } from '../utils/constants';

const TaskCard = ({ task, onEdit, onDelete }) => {
    const statusIcons = {
        'todo': <Circle size={20} className="text-slate-400 dark:text-slate-500" />,
        'in-progress': <Clock size={20} className="text-blue-500" />,
        'completed': <CheckCircle size={20} className="text-green-500" />,
    };

    // Check if task is overdue
    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

    // Format due date
    const formatDueDate = (date) => {
        if (!date) return null;
        const dueDate = new Date(date);
        const today = new Date();
        const diffTime = dueDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Due today';
        if (diffDays === 1) return 'Due tomorrow';
        if (diffDays < 0) return `Overdue by ${Math.abs(diffDays)} day${Math.abs(diffDays) > 1 ? 's' : ''}`;
        if (diffDays <= 7) return `Due in ${diffDays} days`;
        return dueDate.toLocaleDateString();
    };

    return (
        <Card className="hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                    <div className="mt-1">{statusIcons[task.status]}</div>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-1 truncate">{task.title}</h3>
                        {task.description && (
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">{task.description}</p>
                        )}
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${PRIORITY_COLORS[task.priority]}`}>
                                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                {TASK_STATUS_LABELS[task.status]}
                            </span>
                            {task.dueDate && (
                                <span className={`text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1 ${isOverdue
                                        ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                                    }`}>
                                    {isOverdue ? <AlertCircle size={12} /> : <Calendar size={12} />}
                                    {formatDueDate(task.dueDate)}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => onEdit(task)}
                        className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg transition-colors"
                        title="Edit task"
                    >
                        <Edit2 size={18} />
                    </button>
                    <button
                        onClick={() => onDelete(task._id)}
                        className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg transition-colors"
                        title="Delete task"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </Card>
    );
};

export default TaskCard;
