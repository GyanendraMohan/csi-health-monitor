import React from 'react';

const StatusBadge = ({ status, label }) => {
    const isDanger = status === 'Detected' || status === true;

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${isDanger ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
            }`}>
            {label || (isDanger ? 'Motion Detected' : 'Clear')}
        </span>
    );
};

export default StatusBadge;
