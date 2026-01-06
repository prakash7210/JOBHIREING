import React from 'react';

const Card = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`bg-white rounded-lg shadow-md p-4 ${className}`}
            style={{
                backgroundColor: 'var(--surface)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-md)',
                padding: '1.5rem',
                border: '1px solid var(--border)',
                ...props.style
            }}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
