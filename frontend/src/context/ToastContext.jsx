import { createContext, useContext, useState, useCallback } from 'react';
import { TOAST_TYPES } from '../utils/constants';

const ToastContext = createContext(null);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = TOAST_TYPES.INFO, duration = 4000) => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type, duration }]);

        if (duration > 0) {
            setTimeout(() => {
                removeToast(id);
            }, duration);
        }
    }, []);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, []);

    const success = useCallback((message, duration) => {
        addToast(message, TOAST_TYPES.SUCCESS, duration);
    }, [addToast]);

    const error = useCallback((message, duration) => {
        addToast(message, TOAST_TYPES.ERROR, duration);
    }, [addToast]);

    const info = useCallback((message, duration) => {
        addToast(message, TOAST_TYPES.INFO, duration);
    }, [addToast]);

    const warning = useCallback((message, duration) => {
        addToast(message, TOAST_TYPES.WARNING, duration);
    }, [addToast]);

    const value = {
        toasts,
        addToast,
        removeToast,
        success,
        error,
        info,
        warning,
    };

    return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};
