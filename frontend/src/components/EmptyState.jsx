const EmptyState = ({
    icon: Icon,
    title,
    description,
    action,
    actionLabel
}) => {
    return (
        <div className="text-center py-12 px-4">
            {Icon && (
                <div className="flex justify-center mb-4">
                    <Icon size={64} className="text-slate-300 dark:text-slate-600" />
                </div>
            )}
            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {title}
            </h3>
            {description && (
                <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
                    {description}
                </p>
            )}
            {action && actionLabel && (
                <button onClick={action} className="btn btn-primary">
                    {actionLabel}
                </button>
            )}
        </div>
    );
};

export default EmptyState;
