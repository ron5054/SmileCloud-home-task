import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Triangle } from './Triangle';
import type { Point } from '../types/geometry';
import { getTriangleAngles } from '../utils/geometry';

export const CanvasPage: React.FC = () => {
  const navigate = useNavigate();
  const [clickedPoints, setClickedPoints] = useState<Point[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const getCoordinatesFromEvent = (event: React.MouseEvent<SVGElement> | React.TouchEvent<SVGElement>) => {
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();
    
    // Get the actual displayed size of the SVG
    const svgWidth = rect.width;
    const svgHeight = rect.height;
    
    let clientX: number, clientY: number;
    
    if ('touches' in event && event.touches.length > 0) {
      // Touch event
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    } else if ('clientX' in event) {
      // Mouse event
      clientX = event.clientX;
      clientY = event.clientY;
    } else {
      return null;
    }
    
    // Calculate the click/touch position relative to the SVG
    const clickX = clientX - rect.left;
    const clickY = clientY - rect.top;
    
    // Convert from displayed coordinates to SVG viewBox coordinates (800x800)
    const x = (clickX / svgWidth) * 800;
    const y = (clickY / svgHeight) * 800;
    
    return { x, y };
  };

  const handleCanvasClick = (event: React.MouseEvent<SVGElement>) => {
    if (isComplete) return;
    
    const coords = getCoordinatesFromEvent(event);
    if (!coords) return;

    const newPoint: Point = coords;
    const newPoints = [...clickedPoints, newPoint];
    
    setClickedPoints(newPoints);

    if (newPoints.length === 3) {
      setIsComplete(true);
    }
  };

  const handleCanvasTouch = (event: React.TouchEvent<SVGElement>) => {
    if (isComplete) return;
    
    // Prevent default to avoid scrolling
    event.preventDefault();
    
    const coords = getCoordinatesFromEvent(event);
    if (!coords) return;

    const newPoint: Point = coords;
    const newPoints = [...clickedPoints, newPoint];
    
    setClickedPoints(newPoints);

    if (newPoints.length === 3) {
      setIsComplete(true);
    }
  };

  const handleReset = () => {
    setClickedPoints([]);
    setIsComplete(false);
  };

  const handleBackToInput = () => {
    navigate('/');
  };

  // Calculate angles if we have 3 points
  const angles = isComplete ? getTriangleAngles(clickedPoints as [Point, Point, Point]) : [0, 0, 0];

  // Create angle arc paths (similar to Triangle component)
  const getAngleArc = (vertex: Point, adjacent1: Point, adjacent2: Point, radius: number = 20): string => {
    // Calculate vectors from vertex to adjacent points
    const v1x = adjacent1.x - vertex.x;
    const v1y = adjacent1.y - vertex.y;
    const v2x = adjacent2.x - vertex.x;
    const v2y = adjacent2.y - vertex.y;
    
    // Normalize vectors
    const len1 = Math.sqrt(v1x * v1x + v1y * v1y);
    const len2 = Math.sqrt(v2x * v2x + v2y * v2y);
    
    const u1x = v1x / len1;
    const u1y = v1y / len1;
    const u2x = v2x / len2;
    const u2y = v2y / len2;
    
    // Points on the arc
    const startX = vertex.x + u1x * radius;
    const startY = vertex.y + u1y * radius;
    const endX = vertex.x + u2x * radius;
    const endY = vertex.y + u2y * radius;
    
    // Calculate if we need the large arc flag
    const cross = u1x * u2y - u1y * u2x;
    const sweepFlag = cross > 0 ? 1 : 0;
    
    return `M ${startX} ${startY} A ${radius} ${radius} 0 0 ${sweepFlag} ${endX} ${endY}`;
  };

  // Calculate positions for angle labels (slightly inside the triangle)
  const getAngleLabelPosition = (vertex: Point, adjacent1: Point, adjacent2: Point): Point => {
    // Calculate centroid direction
    if (clickedPoints.length < 3) return { x: 0, y: 0 };
    
    const centroidX = (clickedPoints[0].x + clickedPoints[1].x + clickedPoints[2].x) / 3;
    const centroidY = (clickedPoints[0].y + clickedPoints[1].y + clickedPoints[2].y) / 3;
    
    // Move towards centroid
    const offset = 35;
    const dirX = centroidX - vertex.x;
    const dirY = centroidY - vertex.y;
    const length = Math.sqrt(dirX * dirX + dirY * dirY);
    
    return {
      x: vertex.x + (dirX / length) * offset,
      y: vertex.y + (dirY / length) * offset
    };
  };

  // Calculate positions for vertex labels (always outside the triangle)
  const getVertexLabelPosition = (vertex: Point): Point => {
    if (clickedPoints.length < 3) return { x: vertex.x, y: vertex.y - 20 };
    
    const centroidX = (clickedPoints[0].x + clickedPoints[1].x + clickedPoints[2].x) / 3;
    const centroidY = (clickedPoints[0].y + clickedPoints[1].y + clickedPoints[2].y) / 3;
    
    // Move away from centroid (opposite direction)
    const offset = 30;
    const dirX = vertex.x - centroidX;
    const dirY = vertex.y - centroidY;
    const length = Math.sqrt(dirX * dirX + dirY * dirY);
    
    return {
      x: vertex.x + (dirX / length) * offset,
      y: vertex.y + (dirY / length) * offset
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-100 py-4 md:py-8 relative overflow-hidden" dir="rtl">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxwYXR0ZXJuIGlkPSJkb3QiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjEuNSIgZmlsbD0icmdiYSgxMzksIDkyLCAyNDYsIDAuMTUpIi8+CjwvcGF0dGVybj4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2RvdCkiIC8+CjwvdHM+PjwvZz48L3N2Zz4=')] opacity-50"></div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl mb-4 shadow-lg ring-4 ring-violet-100">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-800 to-violet-700 bg-clip-text text-transparent mb-3">
            מהדורת קנבס
          </h1>
          <p className="text-slate-600 text-base md:text-lg max-w-md mx-auto">
            לחץ או גע 3 פעמים בתוך האזור ליצירת משולש
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          {/* Canvas Area */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-4 md:p-6 border border-white/50">
            <div className="mb-4 text-center">
              <span className="text-sm font-semibold text-gray-600">
                נקודות שנבחרו: {clickedPoints.length}/3
              </span>
            </div>
            
            <div className="relative">
              <svg
                width="800"
                height="800"
                viewBox="0 0 800 800"
                className="border-2 border-dashed border-gray-300 rounded-xl cursor-crosshair bg-gradient-to-br from-gray-50 to-white w-full h-auto max-w-[800px] touch-none"
                onClick={handleCanvasClick}
                onTouchStart={handleCanvasTouch}
              >
                {/* Grid pattern */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(156, 163, 175, 0.3)" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                
                {/* Clicked points */}
                {clickedPoints.map((point, index) => {
                  const vertexLabelPos = getVertexLabelPosition(point);
                  return (
                    <g key={index}>
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r="8"
                        fill="rgba(147, 51, 234, 0.2)"
                      />
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r="5"
                        fill="rgb(147, 51, 234)"
                      />
                      <circle
                        cx={vertexLabelPos.x}
                        cy={vertexLabelPos.y}
                        r="14"
                        fill="rgba(147, 51, 234, 0.9)"
                        stroke="rgba(147, 51, 234, 1)"
                        strokeWidth="2"
                      />
                      <text
                        x={vertexLabelPos.x}
                        y={vertexLabelPos.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="text-sm font-bold fill-white"
                      >
                        {String.fromCharCode(65 + index)}
                      </text>
                    </g>
                  );
                })}
                
                {/* Triangle if complete */}
                {isComplete && clickedPoints.length === 3 && (() => {
                  const [p1, p2, p3] = clickedPoints;
                  const labelPos1 = getAngleLabelPosition(p1, p2, p3);
                  const labelPos2 = getAngleLabelPosition(p2, p1, p3);
                  const labelPos3 = getAngleLabelPosition(p3, p1, p2);
                  
                  return (
                    <>
                      {/* Triangle path */}
                      <path
                        d={`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Z`}
                        fill="rgba(147, 51, 234, 0.1)"
                        stroke="rgb(147, 51, 234)"
                        strokeWidth="3"
                      />
                      
                      {/* Angle arcs */}
                      <path
                        d={getAngleArc(p1, p2, p3)}
                        fill="none"
                        stroke="rgb(244, 63, 94)"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <path
                        d={getAngleArc(p2, p1, p3)}
                        fill="none"
                        stroke="rgb(16, 185, 129)"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <path
                        d={getAngleArc(p3, p1, p2)}
                        fill="none"
                        stroke="rgb(139, 92, 246)"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      
                      {/* Angle labels with backgrounds */}
                      <circle cx={labelPos1.x} cy={labelPos1.y} r="18" fill="rgba(244, 63, 94, 0.1)" stroke="rgb(244, 63, 94)" strokeWidth="1"/>
                      <text
                        x={labelPos1.x}
                        y={labelPos1.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="text-sm font-bold fill-rose-600"
                      >
                        {angles[0].toFixed(1)}°
                      </text>
                      
                      <circle cx={labelPos2.x} cy={labelPos2.y} r="18" fill="rgba(16, 185, 129, 0.1)" stroke="rgb(16, 185, 129)" strokeWidth="1"/>
                      <text
                        x={labelPos2.x}
                        y={labelPos2.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="text-sm font-bold fill-emerald-600"
                      >
                        {angles[1].toFixed(1)}°
                      </text>
                      
                      <circle cx={labelPos3.x} cy={labelPos3.y} r="18" fill="rgba(139, 92, 246, 0.1)" stroke="rgb(139, 92, 246)" strokeWidth="1"/>
                      <text
                        x={labelPos3.x}
                        y={labelPos3.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="text-sm font-bold fill-violet-600"
                      >
                        {angles[2].toFixed(1)}°
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleReset}
              className="group relative inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-red-500 to-pink-500 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-300 focus:ring-offset-2"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-red-600 to-pink-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <svg className="w-4 h-4 ml-2 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="relative z-10">איפוס</span>
            </button>
            
            <button
              onClick={handleBackToInput}
              className="group relative inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-300 focus:ring-offset-2"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-gray-600 to-gray-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <svg className="w-4 h-4 ml-2 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="relative z-10">חזור להזנה</span>
            </button>
          </div>

          {/* Angle summary when complete */}
          {isComplete && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-lg mx-4 border border-white/50">
              <div className="flex items-center justify-center mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-800">
                  תוצאות המשולש
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-xl">
                  <span className="font-bold text-red-700 flex items-center">
                    <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                    זווית A:
                  </span>
                  <span className="text-xl font-bold text-red-800">{angles[0].toFixed(1)}°</span>
                </div>
                <div className="flex justify-between items-center bg-gradient-to-r from-emerald-50 to-emerald-100 p-4 rounded-xl">
                  <span className="font-bold text-emerald-700 flex items-center">
                    <span className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></span>
                    זווית B:
                  </span>
                  <span className="text-xl font-bold text-emerald-800">{angles[1].toFixed(1)}°</span>
                </div>
                <div className="flex justify-between items-center bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-xl">
                  <span className="font-bold text-purple-700 flex items-center">
                    <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
                    זווית C:
                  </span>
                  <span className="text-xl font-bold text-purple-800">{angles[2].toFixed(1)}°</span>
                </div>
                <hr className="my-4 border-gray-200" />
                <div className="flex justify-between items-center bg-gradient-to-r from-purple-50 to-pink-100 p-4 rounded-xl border-2 border-purple-200">
                  <span className="text-lg font-bold text-purple-700">סכום כולל:</span>
                  <span className="text-2xl font-bold text-purple-800">{(angles[0] + angles[1] + angles[2]).toFixed(1)}°</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
