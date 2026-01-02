import { useEffect } from 'react';
import { X, CheckCircle, XCircle, Info, AlertTriangle } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { TOAST_TYPES } from '../utils/constants';

const Toast = ({ id, message, type, onClose }) => {
    const icons = {
        [TOAST_TYPES.SUCCESS]: <CheckCircle size={20} />,
        [TOAST_TYPES.ERROR]: <XCircle size={20} />,
        [TOAST_TYPES.INFO]: <Info size={20} />,
        [TOAST_TYPES.WARNING]: <AlertTriangle size={20} />,
    };

    const styles = {
        [TOAST_TYPES.SUCCESS]: 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900 dark:border-green-700 dark:text-green-200',
        [TOAST_TYPES.ERROR]: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900 dark:border-red-700 dark:text-red-200',
        [TOAST_TYPES.INFO]: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900 dark:border-blue-700 dark:text-blue-200',
        [TOAST_TYPES.WARNING]: 'bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900 dark:border-yellow-700 dark:text-yellow-200',
    };

    return (
        <div className={`flex items-center gap-3 p-4 rounded-lg border shadow-lg animate-slide-up ${styles[type]}`}>
            <div className="flex-shrink-0">{icons[type]}</div>
            <p className="flex-1 text-sm font-medium">{message}</p>
            <button
                onClick={() => onClose(id)}
                className="flex-shrink-0 hover:opacity-70 transition-opacity"
            >
                <X size={18} />
            </button>
        </div>
    );
};

const ToastContainer = () => {
    const { toasts, removeToast } = useToast();

    return (
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-md">
            {toasts.map((toast) => (
                <Toast
                    key={toast.id}
                    {...toast}
                    onClose={removeToast}
                />
            ))}
        </div>
    );
};

export default ToastContainer;
