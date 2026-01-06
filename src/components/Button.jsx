import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';



    // Note: Using inline styles for dynamic variables usage if needed, but classes are cleaner.
    // Since we are using vanilla CSS variables, we can map these classes to CSS or just use style prop for dynamic colors if needed.
    // For now, I'll use a mix of utility classes I defined in index.css and inline styles for specific variant handling if complex.
    // Actually, let's stick to a clean style object or className construction.

    // To keep it simple without a large utility class library, I'll use style objects for the core variant logic 
    // or just rely on the global CSS classes I haven't fully defined yet? 
    // I defined some utilities, but not a full Tailwind-like set. 
    // Let's use a CSS module or just scoped styles? 
    // For simplicity in this vanilla setup, I'll add a specific class for buttons in index.css or use inline styles.
    // Let's use inline styles for the specific variant colors to ensure they work with the variables defined.

    const getVariantStyle = () => {
        switch (variant) {
            case 'primary': return { backgroundColor: 'var(--primary)', color: 'white', border: 'none' };
            case 'secondary': return { backgroundColor: 'var(--secondary)', color: 'white', border: 'none' };
            case 'outline': return { backgroundColor: 'transparent', color: 'var(--primary)', border: '2px solid var(--primary)' };
            case 'ghost': return { backgroundColor: 'transparent', color: 'var(--text-main)', border: 'none' };
            default: return {};
        }
    };

    const getSizeStyle = () => {
        switch (size) {
            case 'sm': return { padding: '0.375rem 0.75rem', fontSize: '0.875rem' };
            case 'md': return { padding: '0.5rem 1rem', fontSize: '1rem' };
            case 'lg': return { padding: '0.75rem 1.5rem', fontSize: '1.125rem' };
            default: return {};
        }
    };

    return (
        <button
            className={`${baseStyles} ${className}`}
            style={{
                ...getVariantStyle(),
                ...getSizeStyle(),
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s',
                ...props.style
            }}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
