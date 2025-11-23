import React from 'react';
import { Moon, Activity, UserMinus, Clock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SleepDashboard = ({ currentData, history }) => {
    if (!currentData) return null;

    const isSleeping = currentData.activity === 'Lying Down';

    // Map sleep stages to numeric values for charting
    const stageMap = { 'Awake': 4, 'REM': 3, 'Light Sleep': 2, 'Deep Sleep': 1 };
    const chartData = [...history].reverse().map(d => ({
        time: d.timestamp,
        stage: d.sleep.stage ? stageMap[d.sleep.stage] : 0,
        hrv: d.sleep.hrv
    }));

    return (
        <div className="space-y-6">
            {/* Sleep Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-card p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500 uppercase">Current Stage</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">
                                {isSleeping ? currentData.sleep.stage : 'Awake'}
                            </h3>
                        </div>
                        <div className="bg-indigo-50 p-3 rounded-lg">
                            <Moon className="text-indigo-600" size={24} />
                        </div>
                    </div>
                    <div className="mt-4 text-sm text-gray-400">
                        {isSleeping ? 'Monitoring sleep cycles...' : 'User is active'}
                    </div>
                </div>

                <div className="glass-card p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500 uppercase">Posture</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">
                                {isSleeping ? currentData.sleep.posture : '--'}
                            </h3>
                        </div>
                        <div className="bg-blue-50 p-3 rounded-lg">
                            <UserMinus className="text-blue-600" size={24} />
                        </div>
                    </div>
                    <div className="mt-4 text-sm text-gray-400">
                        Position tracking active
                    </div>
                </div>

                <div className="glass-card p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-medium text-gray-500 uppercase">HRV (ms)</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">
                                {isSleeping ? currentData.sleep.hrv : '--'}
                            </h3>
                        </div>
                        <div className="bg-pink-50 p-3 rounded-lg">
                            <Activity className="text-pink-600" size={24} />
                        </div>
                    </div>
                    <div className="mt-4 text-sm text-gray-400">
                        Heart Rate Variability
                    </div>
                </div>
            </div>

            {/* Hypnogram Chart */}
            <div className="glass-card p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Sleep Hypnogram (Real-time)</h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis
                                dataKey="time"
                                tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                tick={{ fontSize: 10 }}
                            />
                            <YAxis
                                domain={[0, 4]}
                                ticks={[1, 2, 3, 4]}
                                tickFormatter={(val) => ['Deep', 'Light', 'REM', 'Awake'][4 - val]}
                                width={60}
                                tick={{ fontSize: 10 }}
                            />
                            <Tooltip
                                labelFormatter={(label) => new Date(label).toLocaleTimeString()}
                                formatter={(value) => [['Deep', 'Light', 'REM', 'Awake'][4 - value], 'Stage']}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Area
                                type="stepAfter"
                                dataKey="stage"
                                stroke="#6366f1"
                                fill="url(#colorStage)"
                                strokeWidth={2}
                            />
                            <defs>
                                <linearGradient id="colorStage" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default SleepDashboard;
