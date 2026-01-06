import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1, padding: '2rem 0' }}>
                <div className="container">
                    {children}
                </div>
            </main>
            <footer style={{
                padding: '2rem 0',
                textAlign: 'center',
                borderTop: '1px solid var(--border)',
                color: 'var(--text-muted)',
                marginTop: 'auto'
            }}>
                <div className="container">
                    &copy; {new Date().getFullYear()} Local Hire. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Layout;
