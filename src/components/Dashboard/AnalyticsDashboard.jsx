import React from 'react';
import { AlertOctagon, CheckCircle, Brain, Activity, Moon, Zap } from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ActivityDistributionChart, SleepQualityChart, WellnessRadarChart } from './AnalyticsCharts';

const AnalyticsDashboard = ({ currentData, history }) => {
    if (!currentData) return null;

    const anomalyScore = currentData.anomalyScore || 0;
    const isAnomaly = anomalyScore > 0.8;

    // Simulate scatter data for Isolation Forest visualization
    const scatterData = history.map((d, i) => ({
        x: d.heartRate,
        y: d.breathingRate,
        z: d.anomalyScore * 100,
        isAnomaly: d.anomalyScore > 0.8
    }));

    // Prepare data for Activity Distribution
    const activityCounts = history.reduce((acc, curr) => {
        const activity = curr.activity || 'Unknown';
        acc[activity] = (acc[activity] || 0) + 1;
        return acc;
    }, {});

    const activityData = Object.keys(activityCounts).map(key => ({
        name: key,
        value: activityCounts[key]
    }));

    // Prepare data for Sleep Quality (Simulated for demo)
    const sleepData = [
        { name: 'Deep', hours: 2.5 },
        { name: 'Light', hours: 4.2 },
        { name: 'REM', hours: 1.8 },
        { name: 'Awake', hours: 0.5 },
    ];

    // Prepare data for Wellness Radar
    const wellnessData = [
        { subject: 'Heart', A: currentData.heartRate > 60 && currentData.heartRate < 100 ? 95 : 70, fullMark: 100 },
        { subject: 'Breath', A: currentData.breathingRate > 12 && currentData.breathingRate < 20 ? 90 : 65, fullMark: 100 },
        { subject: 'Sleep', A: currentData.sleep?.efficiency || 85, fullMark: 100 },
        { subject: 'Activity', A: currentData.motion ? 80 : 60, fullMark: 100 },
        { subject: 'Stress', A: 100 - (currentData.anomalyScore * 100), fullMark: 100 },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Anomaly Score Card */}
                <div className="glass-card p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
                    <h3 className="text-gray-500 font-medium uppercase tracking-wider mb-4">Anomaly Score</h3>
                    <div className="relative w-32 h-32 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="64" cy="64" r="56" stroke="#e5e7eb" strokeWidth="12" fill="none" />
                            <circle
                                cx="64"
                                cy="64"
                                r="56"
                                stroke={isAnomaly ? '#ef4444' : '#22c55e'}
                                strokeWidth="12"
                                fill="none"
                                strokeDasharray={351}
                                strokeDashoffset={351 - (351 * anomalyScore)}
                                className="transition-all duration-1000 ease-out"
                            />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                            <span className={`text-3xl font-bold ${isAnomaly ? 'text-red-600' : 'text-green-600'}`}>
                                {(anomalyScore * 100).toFixed(0)}%
                            </span>
                        </div>
                    </div>
                    <p className="mt-4 text-sm font-medium text-gray-600">
                        {isAnomaly ? 'Unusual Pattern Detected' : 'Normal Behavior'}
                    </p>
                </div>

                {/* Model Status */}
                <div className="glass-card p-6 col-span-2">
                    <div className="flex items-center mb-4">
                        <Brain className="text-purple-600 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">Isolation Forest Model</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-xs text-gray-500 uppercase">Model Accuracy</p>
                            <p className="text-xl font-bold text-gray-900">98.5%</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-xs text-gray-500 uppercase">Training Samples</p>
                            <p className="text-xl font-bold text-gray-900">14,205</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-xs text-gray-500 uppercase">Last Retrain</p>
                            <p className="text-xl font-bold text-gray-900">2h ago</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-xs text-gray-500 uppercase">Inference Time</p>
                            <p className="text-xl font-bold text-gray-900">12ms</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* New Analytics Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 rounded-xl">
                    <div className="flex items-center mb-4">
                        <Activity className="text-blue-600 mr-2" size={20} />
                        <h3 className="text-lg font-semibold text-gray-900">Activity Distribution</h3>
                    </div>
                    <ActivityDistributionChart data={activityData} />
                </div>

                <div className="glass-card p-6 rounded-xl">
                    <div className="flex items-center mb-4">
                        <Moon className="text-indigo-600 mr-2" size={20} />
                        <h3 className="text-lg font-semibold text-gray-900">Sleep Quality</h3>
                    </div>
                    <SleepQualityChart data={sleepData} />
                </div>

                <div className="glass-card p-6 rounded-xl">
                    <div className="flex items-center mb-4">
                        <Zap className="text-yellow-500 mr-2" size={20} />
                        <h3 className="text-lg font-semibold text-gray-900">Wellness Score</h3>
                    </div>
                    <WellnessRadarChart data={wellnessData} />
                </div>
            </div>

            {/* Isolation Forest Visualization */}
            <div className="glass-card p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Feature Space Visualization (HR vs BR)</h3>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid />
                            <XAxis type="number" dataKey="x" name="Heart Rate" unit=" BPM" domain={[50, 120]} />
                            <YAxis type="number" dataKey="y" name="Breathing Rate" unit=" BPM" domain={[10, 25]} />
                            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                            <Scatter name="Samples" data={scatterData} fill="#8884d8">
                                {scatterData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.isAnomaly ? '#ef4444' : '#3b82f6'} />
                                ))}
                            </Scatter>
                        </ScatterChart>
                    </ResponsiveContainer>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                    <span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-1"></span> Normal
                    <span className="inline-block w-3 h-3 bg-red-500 rounded-full ml-4 mr-1"></span> Anomaly
                </p>
            </div>
        </div>
    );
};

export default AnalyticsDashboard;
