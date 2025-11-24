import React, { useEffect } from 'react';
import { AlertTriangle, Phone, BellRing } from 'lucide-react';

const FallAlert = ({ isDetected, onDismiss }) => {
    useEffect(() => {
        if (isDetected) {
            // Play alert sound (simulated)
            const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3');
            audio.play().catch(e => console.log('Audio play failed (user interaction needed first)'));
        }
    }, [isDetected]);

    if (!isDetected) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-red-900/90 backdrop-blur-sm animate-pulse-soft">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl border-4 border-red-500 text-center transform scale-100 animate-bounce-in">
                <div className="flex justify-center mb-6">
                    <div className="bg-red-100 p-6 rounded-full animate-ping-slow">
                        <AlertTriangle size={64} className="text-red-600" />
                    </div>
                </div>

                <h2 className="text-4xl font-bold text-red-600 mb-2">FALL DETECTED!</h2>
                <p className="text-gray-600 mb-8 text-lg">High impact anomaly detected in Living Room.</p>

                <div className="space-y-4">
                    <button
                        onClick={onDismiss}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center text-lg transition-colors shadow-lg hover:shadow-red-500/50"
                    >
                        <BellRing className="mr-2" />
                        Dismiss Alert
                    </button>

                    <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-xl flex items-center justify-center transition-colors">
                        <Phone className="mr-2" size={20} />
                        Call Emergency Contacts
                    </button>
                </div>

                <div className="mt-6 text-sm text-gray-400">
                    Auto-alerting emergency services in <span className="font-mono font-bold text-red-500">30s</span>
                </div>
            </div>
        </div>
    );
};

export default FallAlert;
