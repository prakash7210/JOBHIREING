import React, { createContext, useContext, useState } from 'react';

const JobContext = createContext();

export const useJobs = () => {
    return useContext(JobContext);
};

const INITIAL_JOBS = [
    { id: 1, title: 'Watchman Needed', location: 'Hyderabad, Ameerpet', salary: '15,000/mo', type: 'Full-time', posted: '2 days ago', isNew: true, applyLink: 'https://docs.google.com/forms/d/e/1FAIpQLScB-bperkVeb5-5DKe-cfZaakCJiLfvQbvcekmXpI1LsaJznw/viewform?usp=dialog' },
    { id: 2, title: 'Electrician for Shop', location: 'Chennai, T. Nagar', salary: '500/visit', type: 'Contract', posted: '1 day ago', isNew: true, applyLink: 'https://docs.google.com/forms/d/e/1FAIpQLScB-bperkVeb5-5DKe-cfZaakCJiLfvQbvcekmXpI1LsaJznw/viewform?usp=dialog' },
    { id: 3, title: 'Sales Boy', location: 'Kalyandurg , t-Circle', salary: '12,000/mo', type: 'Full-time', posted: '4 hours ago', isNew: true, applyLink: 'https://docs.google.com/forms/d/e/1FAIpQLScB-bperkVeb5-5DKe-cfZaakCJiLfvQbvcekmXpI1LsaJznw/viewform?usp=dialog' },
    { id: 4, title: 'Plumber Helper', location: 'Bangalore, Indiranagar', salary: '800/day', type: 'Part-time', posted: 'Just now', isNew: true, applyLink: 'https://docs.google.com/forms/d/e/1FAIpQLScB-bperkVeb5-5DKe-cfZaakCJiLfvQbvcekmXpI1LsaJznw/viewform?usp=dialog' },
    { id: 5, title: 'Driver (Ola/Uber)', location: 'Hyderabad, Gachibowli', salary: '25,000/mo', type: 'Full-time', posted: '1 week ago', isNew: false, applyLink: 'https://docs.google.com/forms/d/e/1FAIpQLScB-bperkVeb5-5DKe-cfZaakCJiLfvQbvcekmXpI1LsaJznw/viewform?usp=dialog' },
    { id: 6, title: 'House keeper', location: 'Anantapur , sai nagar', salary: '10,000/mo', type: 'Part-time', posted: '3 days ago', isNew: false, applyLink: 'https://docs.google.com/forms/d/e/1FAIpQLScB-bperkVeb5-5DKe-cfZaakCJiLfvQbvcekmXpI1LsaJznw/viewform?usp=dialog' },
    { id: 7, title: 'teacher', location: 'Anantapur , kamala nagar', salary: '30,000/mo', type: 'Part-time', posted: '1 days ago', isNew: false, applyLink: 'https://docs.google.com/forms/d/e/1FAIpQLScB-bperkVeb5-5DKe-cfZaakCJiLfvQbvcekmXpI1LsaJznw/viewform?usp=dialog' },
    { id: 8, title: 'office boy', location: 'Rajamapet , boyanapalle', salary: '18,000/mo', type: 'Part-time', posted: '2 days ago', isNew: false, applyLink: 'https://docs.google.com/forms/d/e/1FAIpQLScB-bperkVeb5-5DKe-cfZaakCJiLfvQbvcekmXpI1LsaJznw/viewform?usp=dialog' },
];

export const JobProvider = ({ children }) => {
    const [jobs, setJobs] = useState(INITIAL_JOBS);

    const addJob = (newJob) => {
        const jobWithId = {
            ...newJob,
            id: jobs.length + 1,
            posted: 'Just now',
            isNew: true
        };
        setJobs([jobWithId, ...jobs]);
    };

    return (
        <JobContext.Provider value={{ jobs, addJob }}>
            {children}
        </JobContext.Provider>
    );
};
