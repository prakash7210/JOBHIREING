import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, Globe } from 'lucide-react';
import Button from './Button';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';


const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{
            backgroundColor: 'var(--surface)',
            borderBottom: '1px solid var(--border)',
            padding: '1rem 0',
            position: 'sticky',
            top: 0,
            zIndex: 10
        }}>
            <div className="container flex items-center justify-between">
                <Link to="/">
                    <motion.div
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <img src="/logo.jpg" alt={t('app.title')} style={{ height: '40px', width: '40px', objectFit: 'cover', borderRadius: '50%' }} />
                        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>{t('app.title')}</span>
                    </motion.div>
                </Link>

                <div className="flex items-center gap-4">
                    <div className="hidden md:flex gap-4" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <Link to="/jobs" style={{ fontWeight: 500 }}>{t('nav.jobs')}</Link>
                        <Link to="/post-job" style={{ fontWeight: 500 }}>{t('nav.post_job')}</Link>
                    </div>

                    <div className="flex items-center gap-2">
                        <Globe size={20} color="var(--text-muted)" />
                        <select
                            onChange={(e) => changeLanguage(e.target.value)}
                            value={i18n.language}
                            style={{
                                padding: '0.25rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--border)',
                                backgroundColor: 'transparent',
                                cursor: 'pointer'
                            }}
                        >
                            <option value="en">English</option>
                            <option value="hi">हिन्दी</option>
                            <option value="te">తెలుగు</option>
                            <option value="ta">தமிழ்</option>
                            <option value="kn">ಕನ್ನಡ</option>
                            <option value="ml">മലയാളം</option>
                        </select>
                    </div>

                    <div className="flex gap-2">
                        {isAuthenticated ? (
                            <Button variant="outline" size="sm" onClick={handleLogout}>{t('nav.logout', 'Logout')}</Button>
                        ) : (
                            <Link to="/login">
                                <Button variant="outline" size="sm">{t('nav.login')}</Button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
