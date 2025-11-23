import React from 'react';
import StatusBadge from './StatusBadge';
import { Clock } from 'lucide-react';

const CSITable = ({ data }) => {
    // Helper to calculate average amplitude for display
    const getAvgAmp = (arr) => (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1);

    return (
        <div className="glass-card rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100/50 flex items-center justify-between bg-white/30">
                <h3 className="text-lg font-semibold text-gray-900">Recent CSI Readings</h3>
                <div className="text-sm text-gray-500 flex items-center">
                    <Clock size={16} className="mr-1" />
                    Last 20 records
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 text-xs uppercase font-semibold text-gray-500">
                        <tr>
                            <th className="px-6 py-3">Timestamp</th>
                            <th className="px-6 py-3">Breathing (BPM)</th>
                            <th className="px-6 py-3">Heart Rate (BPM)</th>
                            <th className="px-6 py-3">Motion</th>
                            <th className="px-6 py-3">Avg Amplitude</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {data.map((row) => (
                            <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-3 font-mono text-xs">
                                    {new Date(row.timestamp).toLocaleTimeString()}
                                </td>
                                <td className="px-6 py-3 font-medium text-gray-900">{row.breathingRate}</td>
                                <td className="px-6 py-3 font-medium text-gray-900">{row.heartRate}</td>
                                <td className="px-6 py-3">
                                    <StatusBadge status={row.motion} />
                                </td>
                                <td className="px-6 py-3">
                                    <div className="flex items-center">
                                        <span className="font-medium mr-2">{getAvgAmp(row.amplitude)}</span>
                                        <div className="h-1.5 w-16 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-blue-500 rounded-full"
                                                style={{ width: `${Math.min(getAvgAmp(row.amplitude), 100)}%` }}
                                            />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {data.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-6 py-8 text-center text-gray-400">
                                    Waiting for data stream...
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CSITable;
