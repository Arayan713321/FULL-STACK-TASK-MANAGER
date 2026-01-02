import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';

const ConfirmDialog = ({
    isOpen,
    onClose,
    onConfirm,
    title = 'Confirm Action',
    message = 'Are you sure you want to proceed?',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    variant = 'danger',
    loading = false
}) => {
    const handleConfirm = async () => {
        await onConfirm();
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title}>
            <div className="text-center mb-6">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900 mb-4">
                    <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-300" />
                </div>
                <p className="text-slate-600 dark:text-slate-300">{message}</p>
            </div>

            <div className="flex gap-3">
                <Button
                    variant="secondary"
                    onClick={onClose}
                    className="flex-1"
                    disabled={loading}
                >
                    {cancelText}
                </Button>
                <Button
                    variant={variant}
                    onClick={handleConfirm}
                    className="flex-1"
                    loading={loading}
                >
                    {confirmText}
                </Button>
            </div>
        </Modal>
    );
};

export default ConfirmDialog;
