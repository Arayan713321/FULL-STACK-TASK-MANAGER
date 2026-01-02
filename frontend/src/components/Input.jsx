import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, type = 'text', className = '', ...props }, ref) => {
    return (
        <div className="mb-4">
            {label && <label className="label">{label}</label>}
            <input
                type={type}
                ref={ref}
                className={`input ${error ? 'border-red-500 focus:ring-red-500' : ''} ${className}`}
                {...props}
            />
            {error && <p className="error-text">{error}</p>}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
