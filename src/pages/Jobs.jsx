import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { MapPin, Clock, IndianRupee, Search, Filter, Briefcase, Star, ChevronDown, RefreshCcw } from 'lucide-react';

import { useJobs } from '../context/JobContext';

const Jobs = () => {
    const { t } = useTranslation();
    const { jobs } = useJobs();
    const [searchTerm, setSearchTerm] = useState('');
    const [jobType, setJobType] = useState('All');
    const [showFilters, setShowFilters] = useState(false);

    const filteredJobs = jobs.filter(job =>
        (job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (jobType === 'All' || job.type === jobType)
    );

    return (
        <div className="container page-container">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                        <Briefcase className="text-primary" /> {t('nav.jobs')}
                    </h1>
                    <p className="text-gray-500 mt-1">Find the best local opportunities near you.</p>
                </div>

                <Button onClick={() => window.location.reload()} variant="ghost" className="flex items-center gap-2 text-gray-600">
                    <RefreshCcw size={16} /> Refresh
                </Button>
            </div>

            {/* Search and Filter Section */}
            <Card className="mb-8 glass-panel !p-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <Input
                            placeholder="Search by job title or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            icon={<Search size={20} />}
                            className="w-full"
                        />
                    </div>

                    <div className="flex gap-2">
                        <div className="relative">
                            <select
                                className="appearance-none h-full pl-4 pr-10 py-2 border rounded-md focus:ring-2 focus:ring-primary focus:outline-none bg-white text-gray-700 font-medium cursor-pointer"
                                value={jobType}
                                onChange={(e) => setJobType(e.target.value)}
                            >
                                <option value="All">All Types</option>
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                        </div>
                    </div>
                </div>
            </Card>

            {/* Jobs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map((job, index) => (
                        <Card
                            key={job.id}
                            className="glass-card hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group border-l-4 border-l-primary"
                        >
                            <div className="flex justify-between items-start mb-3">
                                {job.isNew && (
                                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                                        <Star size={10} fill="currentColor" /> NEW
                                    </span>
                                )}
                                <span className="text-xs text-gray-400 ml-auto flex items-center gap-1">
                                    <Clock size={12} /> {job.posted}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-primary transition-colors">{job.title}</h3>

                            <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <MapPin size={16} className="text-secondary" />
                                    {job.location}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <IndianRupee size={16} className="text-green-600" />
                                    <span className="font-semibold">{job.salary}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Briefcase size={16} className="text-blue-500" />
                                    {job.type}
                                </div>
                            </div>

                            <Button
                                className="w-full mt-2 group-hover:bg-primary-dark transition-colors"
                                onClick={() => window.open(job.applyLink || 'https://docs.google.com/forms/d/e/1FAIpQLScB-bperkVeb5-5DKe-cfZaakCJiLfvQbvcekmXpI1LsaJznw/viewform?usp=dialog', '_blank')}
                            >
                                Apply Now
                            </Button>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-gray-500 glass-panel rounded-lg">
                        <Briefcase size={48} className="mx-auto mb-4 opacity-20" />
                        <h3 className="text-lg font-semibold">No jobs found</h3>
                        <p>Try adjusting your search or filters.</p>
                        <Button
                            variant="ghost"
                            className="mt-4 text-primary"
                            onClick={() => { setSearchTerm(''); setJobType('All'); }}
                        >
                            Clear Filters
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Jobs;
