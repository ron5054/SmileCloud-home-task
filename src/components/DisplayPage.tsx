import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Triangle } from './Triangle';
import type { Point } from '../types/geometry';
import { getTriangleAngles, transformPointsForDisplay } from '../utils/geometry';

interface DisplayPageProps {
  points: [Point, Point, Point];
}

export const DisplayPage: React.FC<DisplayPageProps> = ({ points }) => {
  const navigate = useNavigate();
  const [triangleSize, setTriangleSize] = useState({ width: 800, height: 800 });
  
  // Update triangle size based on screen size
  useEffect(() => {
    const updateSize = () => {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      
      // Calculate optimal size based on screen dimensions
      const isMobile = screenWidth < 768;
      const padding = isMobile ? 32 : 64; // Smaller padding on mobile
      const headerSpace = isMobile ? 250 : 300; // Less space needed on mobile
      
      const maxWidth = Math.min(screenWidth - padding, 800);
      const maxHeight = Math.min(screenHeight - headerSpace, 800);
      
      // Ensure minimum size for readability
      const minSize = isMobile ? 300 : 400;
      const size = Math.max(Math.min(maxWidth, maxHeight), minSize);
      
      setTriangleSize({ width: size, height: size });
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);
  
  // Transform points to fit in responsive display area
  const displayPoints = transformPointsForDisplay(points, triangleSize.width, triangleSize.height);
  
  // Calculate angles
  const angles = getTriangleAngles(displayPoints);
  
  const handleBackToInput = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-100 py-4 md:py-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxwYXR0ZXJuIGlkPSJkb3QiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjEuNSIgZmlsbD0icmdiYSgxNCwgMTY1LCAxNjQsIDAuMTUpIi8+CjwvcGF0dGVybj4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2RvdCkiIC8+CjwvdHM+PjwvZz48L3N2Zz4=')] opacity-50"></div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl mb-4 shadow-lg ring-4 ring-teal-100">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-800 to-teal-700 bg-clip-text text-transparent mb-3">
            תוצאות המשולש
          </h1>
          <p className="text-slate-600 text-base md:text-lg max-w-md mx-auto">
            המשולש שלך עם חישוב זוויות מדויק וסימון ויזואלי
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 md:gap-6">
          {/* Triangle visualization */}
          <div className="w-full flex justify-center overflow-hidden">
            <Triangle
              points={displayPoints}
              angles={angles}
              width={triangleSize.width}
              height={triangleSize.height}
            />
          </div>
          
          {/* Angle summary */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-lg mx-4 border border-slate-200 ring-1 ring-slate-100">
            <div className="flex items-center justify-center mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center mr-3 shadow-md">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-slate-800">
                סיכום זוויות
              </h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-gradient-to-r from-rose-50 to-pink-100 p-4 rounded-xl shadow-sm">
                <span className="font-bold text-rose-700 flex items-center">
                  <span className="w-3 h-3 bg-rose-500 rounded-full mr-2 shadow-sm"></span>
                  זווית A:
                </span>
                <span className="text-xl font-bold text-rose-800">{angles[0].toFixed(1)}°</span>
              </div>
              <div className="flex justify-between items-center bg-gradient-to-r from-emerald-50 to-teal-100 p-4 rounded-xl shadow-sm">
                <span className="font-bold text-emerald-700 flex items-center">
                  <span className="w-3 h-3 bg-emerald-500 rounded-full mr-2 shadow-sm"></span>
                  זווית B:
                </span>
                <span className="text-xl font-bold text-emerald-800">{angles[1].toFixed(1)}°</span>
              </div>
              <div className="flex justify-between items-center bg-gradient-to-r from-violet-50 to-purple-100 p-4 rounded-xl shadow-sm">
                <span className="font-bold text-violet-700 flex items-center">
                  <span className="w-3 h-3 bg-violet-500 rounded-full mr-2 shadow-sm"></span>
                  זווית C:
                </span>
                <span className="text-xl font-bold text-violet-800">{angles[2].toFixed(1)}°</span>
              </div>
              <hr className="my-4 border-slate-200" />
              <div className="flex justify-between items-center bg-gradient-to-r from-teal-50 to-cyan-100 p-4 rounded-xl border-2 border-teal-200 shadow-sm">
                <span className="text-lg font-bold text-teal-700">סכום כולל:</span>
                <span className="text-2xl font-bold text-teal-800">{(angles[0] + angles[1] + angles[2]).toFixed(1)}°</span>
              </div>
            </div>
          </div>

          {/* Navigation button */}
          <button
            onClick={handleBackToInput}
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl shadow-xl hover:shadow-2xl transform transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-200 focus:ring-offset-2"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-teal-600 to-cyan-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <svg className="w-5 h-5 mr-2 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="relative z-10">חזור להזנת נקודות</span>
          </button>
        </div>
      </div>
    </div>
  );
};
