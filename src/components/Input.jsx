import React from 'react';

const Input = ({ label, error, icon, className = '', ...props }) => {
    return (
        <div className={`flex flex-col gap-2 ${className}`}>
            {label && (
                <label className="text-sm font-bold text-gray-700">
                    {label}
                </label>
            )}
            <div className="relative">
                {icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        {icon}
                    </div>
                )}
                <input
                    className={`w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${icon ? 'pl-10' : 'px-3'} py-2`}
                    style={{
                        backgroundColor: '#ffffff',
                        color: 'var(--text-main)',
                        borderColor: error ? 'red' : 'var(--border)'
                    }}
                    {...props}
                />
            </div>
            {error && (
                <span className="text-xs text-red-500">
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input;
