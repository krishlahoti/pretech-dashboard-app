import React from 'react';
import { motion } from 'motion/react';

interface GaugeProps {
  value: number;
  max: number;
  label: string;
  unit: string;
  color: string;
}

export const Gauge: React.FC<GaugeProps> = ({ value, max, label, unit, color }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const halfCircumference = circumference / 2;
  const percentage = Math.min(value / max, 1);
  const strokeDashoffset = halfCircumference * (1 - percentage);

  // Rotation for the needle
  const rotation = (percentage * 180) - 90;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-16 overflow-hidden">
        {/* Background Arc */}
        <svg className="w-24 h-24 -rotate-180" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="#E5E7EB"
            strokeWidth="8"
            strokeDasharray={`${halfCircumference} ${circumference}`}
          />
          {/* Value Arc */}
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={`${halfCircumference} ${circumference}`}
            initial={{ strokeDashoffset: halfCircumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        
        {/* Needle */}
        <motion.div 
          className="absolute bottom-0 left-1/2 w-0.5 h-10 bg-slate-800 origin-bottom -translate-x-1/2"
          animate={{ rotate: rotation }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-slate-800 rounded-full -translate-x-1/2 translate-y-1/2" />
      </div>
      
      <div className="mt-1 text-center">
        <div className="text-lg font-bold text-slate-900">
          {value}<span className="text-[10px] ml-0.5 uppercase">{unit}</span>
        </div>
        <div className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">
          {label}
        </div>
      </div>
    </div>
  );
};
