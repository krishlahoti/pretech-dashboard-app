import React from 'react';
import { motion } from 'motion/react';
import { Factory, LogOut, ChevronRight } from 'lucide-react';
import { FactoryLocation } from '../types';

interface MainMenuProps {
  onSelectLocation: (location: FactoryLocation) => void;
  onLogout: () => void;
}

const LOCATIONS: FactoryLocation[] = [
  {
    id: 'ambad',
    name: 'Ambad',
    description: 'Monitor instances and gauge metrics for Ambad location.'
  },
  {
    id: 'gonda',
    name: 'Gonda',
    description: 'Monitor instances and gauge metrics for Gonda location.'
  }
];

export const MainMenu: React.FC<MainMenuProps> = ({ onSelectLocation, onLogout }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-500 to-emerald-500 p-6 flex flex-col items-center">
      <div className="w-full max-w-md space-y-6 mt-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 shadow-xl"
        >
          <h1 className="text-3xl font-bold text-slate-900">Main Menu</h1>
          <p className="text-slate-500 mt-1">Choose where you'd like to go</p>
        </motion.div>

        {LOCATIONS.map((loc, index) => (
          <motion.button
            key={loc.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelectLocation(loc)}
            className="w-full bg-white rounded-3xl p-6 shadow-lg flex flex-col text-left group hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`p-3 rounded-xl ${loc.id === 'ambad' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                <Factory className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-slate-900">{loc.name}</h2>
                <p className="text-sm text-slate-500">View {loc.name} dashboard</p>
              </div>
              <ChevronRight className="text-slate-300 group-hover:text-slate-500 transition-colors" />
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              {loc.description}
            </p>
          </motion.button>
        ))}

        <div className="flex justify-center pt-8">
          <button 
            onClick={onLogout}
            className="bg-white/90 backdrop-blur-sm text-slate-900 px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:bg-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
