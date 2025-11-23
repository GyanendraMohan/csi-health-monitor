import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CSISpectrum = ({ data }) => {
    if (!data) return null;

    // Transform array data for Recharts
    const amplitudeData = data.amplitude.map((val, index) => ({
        subcarrier: index + 1,
        amplitude: val,
    }));

    const phaseData = data.phase.map((val, index) => ({
        subcarrier: index + 1,
        phase: val,
    }));

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Amplitude Spectrum */}
            <div className="glass-card p-6 rounded-xl">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">CSI Amplitude Spectrum</h3>
                    <span className="text-xs font-mono text-gray-500">30 Sub-carriers</span>
                </div>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={amplitudeData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="subcarrier" tick={{ fontSize: 10 }} />
                            <YAxis />
                            <Tooltip
                                cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
                            />
                            <Bar dataKey="amplitude" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                                {amplitudeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={`hsl(217, 91%, ${60 - (entry.amplitude / 100) * 20}%)`} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Phase Spectrum */}
            <div className="glass-card p-6 rounded-xl">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">CSI Phase Spectrum</h3>
                    <span className="text-xs font-mono text-gray-500">Radians (-π to π)</span>
                </div>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={phaseData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="subcarrier" tick={{ fontSize: 10 }} />
                            <YAxis domain={[-4, 4]} />
                            <Tooltip
                                cursor={{ fill: 'rgba(168, 85, 247, 0.1)' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(255, 255, 255, 0.9)' }}
                            />
                            <Bar dataKey="phase" fill="#a855f7" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default CSISpectrum;
