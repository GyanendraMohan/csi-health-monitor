import React from 'react';
import { TrendingUp, Activity, Heart } from 'lucide-react';

const MetricCard = ({ title, value, unit, icon: Icon, color, trend }) => {
    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600 border-blue-200',
        red: 'bg-red-50 text-red-600 border-red-200',
        green: 'bg-green-50 text-green-600 border-green-200',
        purple: 'bg-purple-50 text-purple-600 border-purple-200',
    };

    const baseColor = colorClasses[color] || colorClasses.blue;

    return (
        <div className="glass-card p-6 rounded-xl">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
                    <div className="flex items-baseline mt-1">
                        <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
                        <span className="ml-2 text-sm text-gray-500 font-medium">{unit}</span>
                    </div>
                </div>
                <div className={`p-3 rounded-lg ${baseColor}`}>
                    <Icon size={24} />
                </div>
            </div>
            {trend && (
                <div className="flex items-center text-sm text-green-600">
                    <TrendingUp size={16} className="mr-1" />
                    <span className="font-medium">Normal Range</span>
                </div>
            )}
        </div>
    );
};

export default MetricCard;
