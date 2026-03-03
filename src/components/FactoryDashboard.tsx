import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, RefreshCw, AlertCircle, X } from 'lucide-react';
import { FactoryLocation, Autoclave } from '../types';
import { Gauge } from './Gauge';

interface FactoryDashboardProps {
  location: FactoryLocation;
  onBack: () => void;
}

export const FactoryDashboard: React.FC<FactoryDashboardProps> = ({ location, onBack }) => {
  const [autoclaves, setAutoclaves] = useState<Autoclave[]>([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [nextUpdate, setNextUpdate] = useState(10);
  const [showError, setShowError] = useState(false);

  // Initialize and simulate real-time data
  useEffect(() => {
    const initialData: Autoclave[] = Array.from({ length: 3 }, (_, i) => ({
      id: i + 1,
      name: `Autoclave ${i + 1}`,
      stats: {
        temp: 65 + Math.floor(Math.random() * 20),
        pressure: 75 + Math.floor(Math.random() * 20),
        flow: 40 + Math.floor(Math.random() * 15),
      }
    }));
    setAutoclaves(initialData);

    const timer = setInterval(() => {
      setNextUpdate(prev => {
        if (prev <= 1) {
          // Trigger data update when timer reaches 0
          setAutoclaves(current => current.map(ac => ({
            ...ac,
            stats: {
              temp: Math.max(0, Math.min(100, ac.stats.temp + (Math.random() * 4 - 2))),
              pressure: Math.max(0, Math.min(120, ac.stats.pressure + (Math.random() * 6 - 3))),
              flow: Math.max(0, Math.min(80, ac.stats.flow + (Math.random() * 4 - 2))),
            }
          })));
          setLastUpdate(new Date());
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-100">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 font-medium mb-6 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Menu
        </button>
        
        <h1 className="text-3xl font-bold text-slate-900 mb-1">{location.name} Dashboard</h1>
        <p className="text-slate-500">Monitoring 12 autoclaves with gauge metrics</p>
      </div>

      {/* Status Bar */}
      <div className="px-6 py-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full font-bold text-xs uppercase tracking-wider">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            Live
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
              <RefreshCw className="w-3 h-3" />
              Updated {lastUpdate.toLocaleTimeString([], { hour12: false })}
            </div>
            <div className="mt-1 bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-lg text-[10px] font-bold flex items-center gap-1">
              <RefreshCw className="w-2.5 h-2.5 animate-spin-slow" />
              Next in 0:{nextUpdate.toString().padStart(2, '0')}
            </div>
          </div>
        </div>
      </div>

      {/* Machine Grid */}
      <div className="flex-1 px-6 pb-24 space-y-4">
        {autoclaves.map((ac) => (
          <motion.div 
            key={ac.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100"
          >
            <h2 className="text-xl font-bold text-slate-900 mb-6">{ac.name}</h2>
            <div className="grid grid-cols-3 gap-4">
              <Gauge 
                value={Math.round(ac.stats.temp)} 
                max={100} 
                label="Temp" 
                unit="°C" 
                color="#EF4444" 
              />
              <Gauge 
                value={Math.round(ac.stats.pressure)} 
                max={120} 
                label="Pressure" 
                unit="PSI" 
                color="#3B82F6" 
              />
              <Gauge 
                value={Math.round(ac.stats.flow)} 
                max={80} 
                label="Flow" 
                unit="L/m" 
                color="#10B981" 
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Error Toast */}
      {showError && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-6 left-6 right-6"
        >
          <div className="bg-black text-white p-4 rounded-2xl flex items-center gap-3 shadow-2xl">
            <div className="bg-red-500 p-1.5 rounded-full">
              <AlertCircle className="w-5 h-5" />
            </div>
            <p className="flex-1 text-sm font-medium">10s timeout exceeded</p>
            <button 
              onClick={() => setShowError(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
