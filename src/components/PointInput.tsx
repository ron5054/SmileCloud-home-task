import React from 'react';
import type { Point } from '../types/geometry';

interface PointInputProps {
  label: string;
  point: Point;
  onChange: (point: Point) => void;
}

export const PointInput: React.FC<PointInputProps> = ({ label, point, onChange }) => {
  return (
        <div className="group bg-white/90 backdrop-blur-sm p-4 md:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-sky-300 transform hover:-translate-y-1 ring-1 ring-slate-100">
       <div className="flex items-center mb-4">
         <h3 className="text-lg md:text-xl font-bold text-slate-800">{label}</h3>
         <div className="w-3 h-3 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full ml-3 shadow-sm"></div>
       </div>
      <div className="grid grid-cols-2 gap-4">
                 <div>
           <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center justify-end">
             קואורדינטה
             <span className="bg-sky-100 text-sky-700 px-2 py-1 rounded-lg text-xs ml-2 shadow-sm">X</span>
           </label>
           <input
             type="number"
             value={point.x}
             onChange={(e) => onChange({ ...point, x: parseFloat(e.target.value) || 0 })}
             className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 text-base transition-all duration-200 bg-slate-50/70 focus:bg-white text-right shadow-sm"
             placeholder="0"
             dir="ltr"
           />
         </div>
         <div>
           <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center justify-end">
             קואורדינטה
             <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg text-xs ml-2 shadow-sm">Y</span>
           </label>
           <input
             type="number"
             value={point.y}
             onChange={(e) => onChange({ ...point, y: parseFloat(e.target.value) || 0 })}
             className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 text-base transition-all duration-200 bg-slate-50/70 focus:bg-white text-right shadow-sm"
             placeholder="0"
             dir="ltr"
           />
        </div>
      </div>
    </div>
  );
};
