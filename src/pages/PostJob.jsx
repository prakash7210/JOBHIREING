import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { Briefcase, MapPin, IndianRupee, Phone, User, FileText, AlertCircle } from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import { useJobs } from '../context/JobContext';

const PostJob = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { addJob } = useJobs();
    const [isUrgent, setIsUrgent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Collect form data via FormData or explicit refs/state would be better, 
        // but for now we'll do a simple extraction from the form elements
        const form = e.target;
        const newJob = {
            title: form.elements[0].value, // Job Title
            location: form.elements[5].value, // Location (Area) - index might vary based on rendered order of inputs
            salary: form.elements[7].value, // Salary - adjusted index check needed if strictly relying on index
            // A safer way is ensuring inputs have names and using FormData
        };

        // Let's improve the robustness by adding names to inputs in the next step or using FormData correctly here
        const formData = new FormData(form);
        const jobData = {
            title: formData.get('title') || 'New Job',
            location: formData.get('location') || 'Unknown Location',
            salary: formData.get('salary') || 'Negotiable',
            type: formData.get('jobType') || 'Full-time',
            posted: 'Just now',
            isNew: true
        };

        addJob(jobData);
        navigate('/jobs');
    };

    return (
        <div className="container page-container flex justify-center items-center">
            <Card className="w-full max-w-2xl glass-panel animate-fade-in shadow-xl !p-10">
                <div className="mb-8 border-b pb-4">
                    <h1 className="text-3xl font-bold text-primary flex items-center gap-2">
                        <Briefcase className="w-8 h-8" />
                        {t('nav.post_job')}
                    </h1>
                    <p className="text-gray-500 mt-2">Find the perfect employee for your needs.</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                    {/* Job Details Section */}
                    <div className="space-y-4">
                        <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                            <FileText size={20} /> Job Details
                        </h2>

                        <div className="grid md:grid-cols-2 gap-4">
                            <Input
                                label="Job Title"
                                name="title"
                                placeholder="e.g. Watchman, Electrician"
                                required
                                icon={<Briefcase size={18} />}
                            />

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-gray-700">Workplace Type</label>
                                <select className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary focus:outline-none bg-white">
                                    <option>Shop</option>
                                    <option>Industry / Factory</option>
                                    <option>Office</option>
                                    <option>Home / Personal</option>
                                    <option>Construction Site</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <Input
                                label="Vacancies"
                                type="number"
                                placeholder="e.g. 2"
                                min="1"
                                icon={<User size={18} />}
                            />
                            <Input
                                label="Experience"
                                placeholder="e.g. 1 Year"
                                icon={<Briefcase size={18} />}
                            />
                        </div>

                        <div className="flex flex-col gap-4">
                            <Input
                                label="Location (Area)"
                                name="location"
                                placeholder="e.g. Hyderabad, Ameerpet"
                                required
                                icon={<MapPin size={18} />}
                            />
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-gray-700">Full Address</label>
                                <textarea
                                    className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary focus:outline-none min-h-[80px]"
                                    placeholder="#123, Street Name, Near Landmark..."
                                ></textarea>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <Input
                                label="Salary / Wage"
                                name="salary"
                                placeholder="e.g. 15000/month or 500/day"
                                icon={<IndianRupee size={18} />}
                            />
                            <div className="flex flex-col gap-3">
                                <label className="text-sm font-bold text-gray-700">Job Type</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {['Full-time', 'Part-time', 'Contract', 'Daily Wage', 'One-time Visit'].map((type) => (
                                        <label key={type} className="flex items-center gap-2 p-2 border rounded-md cursor-pointer hover:bg-gray-50 transition-colors text-sm">
                                            <input
                                                type="radio"
                                                name="jobType"
                                                className="w-4 h-4 text-primary focus:ring-primary border-gray-300"
                                            />
                                            <span className="text-gray-700 font-medium">{type}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-gray-700">Description</label>
                            <textarea
                                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary focus:outline-none min-h-[100px]"
                                placeholder="Describe the job requirements, working hours, etc."
                            ></textarea>
                        </div>
                    </div>

                    {/* Contact Info Section */}
                    <div className="space-y-4 pt-4 border-t">
                        <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                            <User size={20} /> Contact Information
                        </h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            <Input
                                label="Contact Name"
                                placeholder="Who should they call?"
                                required
                                icon={<User size={18} />}
                            />
                            <Input
                                label="Phone Number"
                                placeholder="e.g. 9848012345"
                                required
                                type="tel"
                                icon={<Phone size={18} />}
                            />
                        </div>
                    </div>

                    {/* Urgent Toggle */}
                    <div className="flex items-center gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-md cursor-pointer hover:bg-yellow-100 transition-colors" onClick={() => setIsUrgent(!isUrgent)}>
                        <div className={`w-6 h-6 rounded border flex items-center justify-center ${isUrgent ? 'bg-primary border-primary text-white' : 'bg-white border-gray-300'}`}>
                            {isUrgent && <div className="w-3 h-3 bg-white rounded-full" />}
                        </div>
                        <div className="flex-1">
                            <span className="font-bold text-gray-800 flex items-center gap-2">
                                <AlertCircle size={18} className="text-primary" /> Urgent Hiring
                            </span>
                            <p className="text-xs text-gray-500">Check this to highlight your job at the top of the list.</p>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-4">
                        <Button type="button" variant="ghost" className="text-gray-600 hover:text-gray-900">{t('common.cancel')}</Button>
                        <Button type="submit" className="px-8 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                            Post Job
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default PostJob;
