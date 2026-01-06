import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

import { motion } from 'framer-motion';

const Home = () => {
    const { t } = useTranslation();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    return (
        <motion.div
            className="flex flex-col gap-4 items-center text-center py-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.div
                className="grid gap-4 mt-16 w-full"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="h-full">
                    <Card>
                        <h3 className="text-xl font-bold mb-2" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{t('home.employer_title')}</h3>
                        <p className="text-gray-600 mb-4">{t('home.employer_desc')}</p>
                        <Link to="/post-job">
                            <Button variant="secondary" className="w-full">{t('home.employer_cta')}</Button>
                        </Link>
                    </Card>
                </motion.div>
                <motion.div variants={itemVariants} className="h-full">
                    <Card>
                        <h3 className="text-xl font-bold mb-2" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{t('home.worker_title')}</h3>
                        <p className="text-gray-600 mb-4">{t('home.worker_desc')}</p>
                        <Link to="/jobs">
                            <Button variant="secondary" className="w-full">{t('home.worker_cta')}</Button>
                        </Link>
                    </Card>
                </motion.div>
            </motion.div>

            <motion.div className="flex gap-4 mt-8" variants={containerVariants}>
                <motion.div variants={itemVariants}>
                    <Link to="/post-job">
                        <Button size="lg">{t('nav.post_job')}</Button>
                    </Link>
                </motion.div>
                <motion.div variants={itemVariants}>
                    <Link to="/jobs">
                        <Button variant="outline" size="lg">{t('nav.jobs')}</Button>
                    </Link>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default Home;
