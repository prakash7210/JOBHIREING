import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

const Login = () => {
    const { t } = useTranslation();
    const [isLogin, setIsLogin] = useState(true);
    const [role, setRole] = useState('employee'); // 'employee' or 'owner'
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || "/";

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would normally handle real authentication logic
        login();
        navigate(from, { replace: true });
    };

    useEffect(() => {
        // Save original styles
        const originalBgImage = document.body.style.backgroundImage;
        const originalBgColor = document.body.style.backgroundColor;

        // Apply new styles for Login page
        document.body.style.backgroundImage = 'none';
        document.body.style.backgroundColor = '#ffffff';

        // Cleanup on unmount
        return () => {
            document.body.style.backgroundImage = originalBgImage;
            document.body.style.backgroundColor = originalBgColor;
        };
    }, []);

    return (
        <div className="flex justify-center items-center relative" style={{ minHeight: '80vh', width: '100%' }}>
            {/* Background Text */}
            <div style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontSize: '12vw',
                fontWeight: '900',
                color: 'rgba(59, 130, 246, 0.1)',
                whiteSpace: 'nowrap',
                zIndex: 0,
                pointerEvents: 'none',
                userSelect: 'none'
            }}>
                LOCAL HIRE
            </div>

            <Card className="w-full max-w-md relative z-10" style={{
                width: '100%',
                maxWidth: '450px',
                padding: '2.5rem',
                backgroundColor: 'rgba(255, 255, 255, 0.95)', // Keep card white but slightly distinct
                backdropFilter: 'blur(10px)',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', // Enhance shadow for separation from white bg
                border: '1px solid rgba(0,0,0,0.05)'
            }}>
                <div className="text-center mb-6">
                    <img src="/login-logo.jpg" alt="Local Hire" style={{ height: '80px', margin: '0 auto' }} />
                </div>
                <h2 className="text-2xl font-bold mb-6 text-center" style={{
                    fontSize: '1.75rem',
                    marginBottom: '2rem',
                    textAlign: 'center',
                    color: 'var(--text-main)'
                }}>
                    {isLogin ? t('nav.login') : 'Register'}
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {!isLogin && (
                        <>
                            <div className="flex gap-2 mb-2" style={{ display: 'flex', gap: '0.5rem' }}>
                                <button
                                    type="button"
                                    onClick={() => setRole('employee')}
                                    style={{
                                        flex: 1,
                                        padding: '0.5rem',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--primary)',
                                        backgroundColor: role === 'employee' ? 'var(--primary)' : 'transparent',
                                        color: role === 'employee' ? 'white' : 'var(--primary)',
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    Employee
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('owner')}
                                    style={{
                                        flex: 1,
                                        padding: '0.5rem',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--primary)',
                                        backgroundColor: role === 'owner' ? 'var(--primary)' : 'transparent',
                                        color: role === 'owner' ? 'white' : 'var(--primary)',
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    Owner
                                </button>
                            </div>
                            <Input label="Name" placeholder="John Doe" />
                            <Input label="Phone Number" type="tel" placeholder="+91 98765 43210" />
                            {role === 'owner' && (
                                <Input label="Email" type="email" placeholder="owner@example.com" />
                            )}
                        </>
                    )}
                    <Input label="Username" type="text" placeholder="john_doe" />
                    <Input label="Password" type="password" placeholder="********" />

                    <Button type="submit" className="mt-4" style={{ padding: '0.75rem' }}>
                        {isLogin ? t('nav.login') : 'Register'}
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-sm hover:underline"
                        style={{
                            fontSize: '0.95rem',
                            color: 'var(--primary-dark)', // darker for better visibility
                            fontWeight: 600,
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
                    </button>
                </div>
            </Card>
        </div>
    );
};

export default Login;
