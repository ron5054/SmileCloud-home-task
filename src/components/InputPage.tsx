import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PointInput } from './PointInput';
import type { Point } from '../types/geometry';

interface InputPageProps {
  onTriangleData: (points: [Point, Point, Point]) => void;
}

export const InputPage: React.FC<InputPageProps> = ({ onTriangleData }) => {
  const navigate = useNavigate();
  
  const [point1, setPoint1] = useState<Point>({ x: 100, y: 100 });
  const [point2, setPoint2] = useState<Point>({ x: 300, y: 100 });
  const [point3, setPoint3] = useState<Point>({ x: 200, y: 300 });

  const handleShowTriangle = () => {
    onTriangleData([point1, point2, point3]);
    navigate('/display');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-indigo-100 py-4 md:py-8 relative overflow-hidden" dir="rtl">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgo8cGF0aCBkPSJNIDYwIDAgTCAwIDAgMCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDU5LCAxMzAsIDI0NiwgMC4wOCkiIHN0cm9rZS13aWR0aD0iMSIvPgo8L3BhdHRlcm4+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIgLz4KPHN2Zz4=')] opacity-40"></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl mb-4 shadow-lg ring-4 ring-sky-100">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent mb-3">
            מחשבון משולש
          </h1>
          <p className="text-slate-600 text-base md:text-lg max-w-md mx-auto">
            הזן שלוש נקודות וצפה במשולש עם חישוב זוויות מדויק
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
          <PointInput
            label="נקודה ראשונה"
            point={point1}
            onChange={setPoint1}
          />
          <PointInput
            label="נקודה שנייה"
            point={point2}
            onChange={setPoint2}
          />
          <PointInput
            label="נקודה שלישית"
            point={point3}
            onChange={setPoint3}
          />
        </div>

        <div className="text-center space-y-4">
          <button
            onClick={handleShowTriangle}
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl shadow-xl hover:shadow-2xl transform transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-sky-200 focus:ring-offset-2"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-sky-600 to-blue-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <svg className="w-5 h-5 ml-2 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="relative z-10">הצג משולש</span>
          </button>
          
          <div className="text-slate-400 text-sm">או</div>
          
          <button
            onClick={() => navigate('/canvas')}
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-violet-500 to-purple-600 rounded-xl shadow-xl hover:shadow-2xl transform transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-violet-200 focus:ring-offset-2"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-violet-600 to-purple-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <svg className="w-5 h-5 ml-2 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            <span className="relative z-10">מהדורת קנבס</span>
          </button>
        </div>
      </div>
    </div>
  );
};
