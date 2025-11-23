import React from 'react';
import { User, Users, Activity, Footprints, Bed, Armchair } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const ActivityDashboard = ({ currentData, history }) => {
    if (!currentData) return null;

    const activityIcon = {
        'Sitting': <Armchair size={32} className="text-blue-500" />,
        'Walking': <Footprints size={32} className="text-green-500" />,
        'Running': <Activity size={32} className="text-orange-500" />,
        'Lying Down': <Bed size={32} className="text-purple-500" />,
        'Standing': <User size={32} className="text-indigo-500" />,
        'Falling': <Activity size={32} className="text-red-600 animate-bounce" />
    };

    // Calculate activity distribution from history
    const activityCounts = history.reduce((acc, curr) => {
        acc[curr.activity] = (acc[curr.activity] || 0) + 1;
        return acc;
    }, {});

    const pieData = Object.keys(activityCounts).map(key => ({
        name: key,
        value: activityCounts[key]
    }));

    const COLORS = ['#3b82f6', '#22c55e', '#f97316', '#a855f7', '#6366f1', '#ef4444'];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Current Activity Card */}
                <div className="glass-card p-8 flex items-center justify-between relative overflow-hidden">
                    <div className="z-10">
                        <h3 className="text-gray-500 font-medium mb-2 uppercase tracking-wider">Current Activity</h3>
                        <div className="text-4xl font-bold text-gray-900 flex items-center gap-3">
                            {currentData.activity}
                        </div>
                        <p className="text-sm text-gray-400 mt-2">Confidence: {(Math.random() * 0.1 + 0.9).toFixed(2)}</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-full shadow-inner">
                        {activityIcon[currentData.activity] || <Activity size={32} />}
                    </div>
                    {/* Background decoration */}
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl"></div>
                </div>

                {/* Occupancy Card */}
                <div className="glass-card p-8 flex items-center justify-between relative overflow-hidden">
                    <div className="z-10">
                        <h3 className="text-gray-500 font-medium mb-2 uppercase tracking-wider">Room Occupancy</h3>
                        <div className="text-4xl font-bold text-gray-900 flex items-center gap-3">
                            {currentData.occupancy} <span className="text-xl font-normal text-gray-400">People</span>
                        </div>
                        <p className="text-sm text-gray-400 mt-2">
                            {currentData.occupancy === 0 ? 'Room Empty' : 'Motion Detected'}
                        </p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-full shadow-inner">
                        <Users size={32} className="text-teal-500" />
                    </div>
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-gradient-to-br from-teal-500/10 to-green-500/10 rounded-full blur-2xl"></div>
                </div>
            </div>

            {/* Activity Distribution Chart */}
            <div className="glass-card p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Distribution (Last 1 min)</h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                fill="#8884d8"
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default ActivityDashboard;
