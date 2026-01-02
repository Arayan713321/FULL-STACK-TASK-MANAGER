const LoadingSkeleton = ({ type = 'card', count = 1 }) => {
    if (type === 'card') {
        return (
            <>
                {Array.from({ length: count }).map((_, index) => (
                    <div key={index} className="card animate-pulse">
                        <div className="flex items-start gap-3">
                            <div className="w-5 h-5 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                            <div className="flex-1 space-y-3">
                                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
                                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
                                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
                                <div className="flex gap-2 mt-3">
                                    <div className="h-6 w-16 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                                    <div className="h-6 w-20 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </>
        );
    }

    if (type === 'list') {
        return (
            <div className="space-y-3 animate-pulse">
                {Array.from({ length: count }).map((_, index) => (
                    <div key={index} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                        <div className="flex-1 space-y-2">
                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                            <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return null;
};

export default LoadingSkeleton;
