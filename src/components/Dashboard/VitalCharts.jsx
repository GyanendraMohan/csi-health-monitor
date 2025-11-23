import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const VitalCharts = ({ data }) => {
    // Reverse data to show oldest to newest left-to-right
    const chartData = [...data].reverse();

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Heart Rate Chart */}
            <div className="glass-card p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Heart Rate Trend</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis
                                dataKey="timestamp"
                                tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                tick={{ fontSize: 10 }}
                                minTickGap={30}
                            />
                            <YAxis domain={[40, 120]} />
                            <Tooltip
                                labelFormatter={(label) => new Date(label).toLocaleTimeString()}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
                            />
                            <ReferenceLine y={60} stroke="green" strokeDasharray="3 3" label={{ value: 'Min', position: 'insideBottomRight', fontSize: 10, fill: 'green' }} />
                            <ReferenceLine y={100} stroke="red" strokeDasharray="3 3" label={{ value: 'Max', position: 'insideTopRight', fontSize: 10, fill: 'red' }} />
                            <Line
                                type="monotone"
                                dataKey="heartRate"
                                stroke="#ef4444"
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 6 }}
                                animationDuration={500}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Breathing Rate Chart */}
            <div className="glass-card p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Breathing Rate Trend</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis
                                dataKey="timestamp"
                                tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                tick={{ fontSize: 10 }}
                                minTickGap={30}
                            />
                            <YAxis domain={[0, 30]} />
                            <Tooltip
                                labelFormatter={(label) => new Date(label).toLocaleTimeString()}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
                            />
                            <ReferenceLine y={12} stroke="blue" strokeDasharray="3 3" label={{ value: 'Min', position: 'insideBottomRight', fontSize: 10, fill: 'blue' }} />
                            <ReferenceLine y={20} stroke="orange" strokeDasharray="3 3" label={{ value: 'Max', position: 'insideTopRight', fontSize: 10, fill: 'orange' }} />
                            <Line
                                type="monotone"
                                dataKey="breathingRate"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 6 }}
                                animationDuration={500}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default VitalCharts;
