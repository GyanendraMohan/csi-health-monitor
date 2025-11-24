import React, { useState, useEffect } from 'react';
import { Activity, Wind, Heart, Wifi, BarChart2, Zap, Moon, Home, Brain, AlertTriangle, Settings, Loader2 } from 'lucide-react';
import useCSISimulation from './hooks/useCSISimulation';
import MetricCard from './components/Dashboard/MetricCard';
import CSITable from './components/Dashboard/CSITable';
import StatusBadge from './components/Dashboard/StatusBadge';
import VitalCharts from './components/Dashboard/VitalCharts';
import CSISpectrum from './components/Dashboard/CSISpectrum';
import FallAlert from './components/Dashboard/FallAlert';
import ActivityDashboard from './components/Dashboard/ActivityDashboard';
import SleepDashboard from './components/Dashboard/SleepDashboard';
import SmartHomeDashboard from './components/Dashboard/SmartHomeDashboard';
import AnalyticsDashboard from './components/Dashboard/AnalyticsDashboard';
import SettingsModal from './components/common/SettingsModal';
import { ToastProvider, useToast } from './components/common/Toast';

// Wrapper component to use the Toast hook
const DashboardContent = () => {
  const { currentData, history, triggerFall, dismissFall, isFallDetected } = useCSISimulation();
  const [activeTab, setActiveTab] = useState('live');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { addToast } = useToast();

  // Simulate device connection lifecycle (Toast only, no blocking UI)
  useEffect(() => {
    const timer1 = setTimeout(() => {
      addToast('CSI Sensor Device Connected', 'success');
    }, 2500);
    return () => clearTimeout(timer1);
  }, [addToast]);

  const tabs = [
    { id: 'live', label: 'Live Monitoring', icon: <Activity size={18} /> },
    { id: 'sleep', label: 'Sleep Lab', icon: <Moon size={18} /> },
    { id: 'home', label: 'Smart Home', icon: <Home size={18} /> },
    { id: 'analytics', label: 'AI Analytics', icon: <Brain size={18} /> },
  ];

  return (
    <div className="min-h-screen font-sans text-gray-900 pb-12 selection:bg-blue-100 selection:text-blue-900 transition-colors duration-300">
      <FallAlert isDetected={isFallDetected} onDismiss={dismissFall} />
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />

      {/* Header */}
      <header className="glass-header sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2.5 rounded-xl text-white shadow-lg shadow-blue-200 animate-float">
              <Wifi size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">CSI Health Monitor</h1>
              <p className="text-xs text-gray-500 font-medium">Real-time Sensor Analytics</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 md:space-x-6">
            <button
              onClick={triggerFall}
              className="hidden md:flex items-center space-x-2 px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded-full transition-colors cursor-pointer"
              title="Simulate Fall Event"
            >
              <AlertTriangle size={14} />
              <span className="text-xs font-bold">Test Alert</span>
            </button>

            <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-white/50 rounded-full border border-white/20 shadow-sm">
              <Zap size={14} className="text-yellow-500 fill-yellow-500 animate-pulse" />
              <span className="text-xs font-semibold text-gray-600">Live Stream Active</span>
            </div>

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-gray-500 hover:text-gray-700 transition-colors rounded-full hover:bg-gray-100"
            >
              <Settings size={24} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Key Metrics - Always Visible (Restored from Previous UI) */}
        <section className="animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MetricCard
              title="Breathing Rate"
              value={currentData ? currentData.breathingRate : '--'}
              unit="BPM"
              icon={Wind}
              color="blue"
              trend={true}
            />
            <MetricCard
              title="Heart Rate"
              value={currentData ? currentData.heartRate : '--'}
              unit="BPM"
              icon={Heart}
              color="red"
              trend={true}
            />
            <MetricCard
              title="Motion Status"
              value={currentData ? <StatusBadge status={currentData.motion} label={currentData.motion ? "Detected" : "Clear"} /> : '--'}
              unit=""
              icon={Activity}
              color={currentData?.motion ? "red" : "green"}
            />
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-200/50 p-1 rounded-xl backdrop-blur-sm w-fit mx-auto mb-8 overflow-x-auto max-w-full">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center space-x-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap
                ${activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'}
              `}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          {activeTab === 'live' && (
            <div className="space-y-8">
              <ActivityDashboard currentData={currentData} history={history} />

              <section>
                <div className="flex items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-900 flex items-center">
                    <Activity className="mr-2 text-indigo-600" size={20} />
                    Health Trends
                  </h2>
                </div>
                <VitalCharts data={history} />
              </section>

              <section>
                <div className="flex items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-900 flex items-center">
                    <BarChart2 className="mr-2 text-purple-600" size={20} />
                    Signal Analysis
                  </h2>
                </div>
                <CSISpectrum data={currentData} />
              </section>

              <section>
                <CSITable data={history} />
              </section>
            </div>
          )}

          {activeTab === 'sleep' && (
            <SleepDashboard currentData={currentData} history={history} />
          )}

          {activeTab === 'home' && (
            <SmartHomeDashboard currentData={currentData} />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsDashboard currentData={currentData} history={history} />
          )}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <ToastProvider>
      <DashboardContent />
    </ToastProvider>
  );
}

export default App;
