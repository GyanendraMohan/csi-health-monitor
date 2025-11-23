import React from 'react';
import { Lightbulb, Fan, Bell, ShieldCheck, HeartPulse, Calendar } from 'lucide-react';

const SmartHomeDashboard = ({ currentData }) => {
    if (!currentData) return null;

    const automations = [
        {
            id: 1,
            name: 'Night Light',
            condition: 'Motion detected after 10 PM',
            action: 'Turn ON Hallway Lights',
            active: true,
            icon: <Lightbulb className="text-yellow-500" />
        },
        {
            id: 2,
            name: 'Climate Control',
            condition: 'Occupancy > 2 people',
            action: 'Set Fan Speed to High',
            active: currentData.occupancy > 2,
            icon: <Fan className="text-blue-500" />
        },
        {
            id: 3,
            name: 'Fall Alert',
            condition: 'Sudden amplitude spike',
            action: 'Notify Emergency Contacts',
            active: true,
            icon: <Bell className="text-red-500" />
        },
        {
            id: 4,
            name: 'Intruder Alarm',
            condition: 'Motion when Away',
            action: 'Trigger Siren',
            active: false,
            icon: <ShieldCheck className="text-green-500" />
        },
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Automation Rules */}
            <div className="glass-card p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Smart Home Automations</h3>
                <div className="space-y-4">
                    {automations.map((auto) => (
                        <div key={auto.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <div className="flex items-center space-x-4">
                                <div className="bg-white p-2 rounded-full shadow-sm">
                                    {auto.icon}
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">{auto.name}</h4>
                                    <p className="text-xs text-gray-500">{auto.condition} → {auto.action}</p>
                                </div>
                            </div>
                            <div className={`w-3 h-3 rounded-full ${auto.active ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Elderly Care Summary */}
            <div className="glass-card p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Elderly Care Daily Summary</h3>
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <HeartPulse className="text-red-500" />
                            <span className="text-gray-700 font-medium">Health Score</span>
                        </div>
                        <span className="text-2xl font-bold text-green-600">92/100</span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '92%' }}></div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="bg-blue-50 p-4 rounded-lg text-center">
                            <p className="text-xs text-gray-500 uppercase">Avg Heart Rate</p>
                            <p className="text-xl font-bold text-blue-700">72 BPM</p>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-lg text-center">
                            <p className="text-xs text-gray-500 uppercase">Sleep Quality</p>
                            <p className="text-xl font-bold text-purple-700">Good</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2 text-sm text-gray-500 mt-4">
                        <Calendar size={16} />
                        <span>Last check-in: Today, 08:00 AM</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SmartHomeDashboard;
