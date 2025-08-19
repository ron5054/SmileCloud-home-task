import React from 'react';
import type { Point } from '../types/geometry';

interface TriangleProps {
  points: [Point, Point, Point];
  angles: [number, number, number];
  width: number;
  height: number;
}

export const Triangle: React.FC<TriangleProps> = ({ points, angles, width, height }) => {
  const [p1, p2, p3] = points;
  
  // Create path for triangle
  const trianglePath = `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Z`;
  
  // Calculate positions for angle labels (slightly inside the triangle)
  const getAngleLabelPosition = (vertex: Point, _adjacent1: Point, _adjacent2: Point): Point => {
    // Calculate centroid direction
    const centroidX = (p1.x + p2.x + p3.x) / 3;
    const centroidY = (p1.y + p2.y + p3.y) / 3;
    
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
    const centroidX = (p1.x + p2.x + p3.x) / 3;
    const centroidY = (p1.y + p2.y + p3.y) / 3;
    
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
  
  // Create angle arc paths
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

  const labelPos1 = getAngleLabelPosition(p1, p2, p3);
  const labelPos2 = getAngleLabelPosition(p2, p1, p3);
  const labelPos3 = getAngleLabelPosition(p3, p1, p2);

  const vertexLabelPos1 = getVertexLabelPosition(p1);
  const vertexLabelPos2 = getVertexLabelPosition(p2);
  const vertexLabelPos3 = getVertexLabelPosition(p3);

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-4 md:p-6 max-w-full border border-gray-100 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgo8cGF0aCBkPSJNIDIwIDAgTCAwIDAgMCAyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDIwMywgMjEzLCAyMjUsIDAuNSkiIHN0cm9rZS13aWR0aD0iMC41Ii8+CjwvcGF0dGVybj4KPC9kZWZzPgo8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIiAvPgo8L3N2Zz4=')] opacity-40"></div>
      
      <svg 
        width={width} 
        height={height} 
        viewBox={`0 0 ${width} ${height}`}
        className="relative z-10 w-full h-auto max-w-full rounded-xl"
      >
        {/* Shadow/depth effect */}
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="3" dy="3" stdDeviation="3" floodOpacity="0.1"/>
          </filter>
          <linearGradient id="triangleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: 'rgba(59, 130, 246, 0.2)', stopOpacity: 1}} />
            <stop offset="100%" style={{stopColor: 'rgba(147, 51, 234, 0.1)', stopOpacity: 1}} />
          </linearGradient>
        </defs>
        {/* Triangle */}
        <path
          d={trianglePath}
          fill="url(#triangleGradient)"
          stroke="rgb(59, 130, 246)"
          strokeWidth="3"
          filter="url(#shadow)"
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
        
        {/* Vertices with glow effect */}
        <circle cx={p1.x} cy={p1.y} r="8" fill="rgba(59, 130, 246, 0.2)" />
        <circle cx={p1.x} cy={p1.y} r="5" fill="rgb(59, 130, 246)" />
        <circle cx={p2.x} cy={p2.y} r="8" fill="rgba(59, 130, 246, 0.2)" />
        <circle cx={p2.x} cy={p2.y} r="5" fill="rgb(59, 130, 246)" />
        <circle cx={p3.x} cy={p3.y} r="8" fill="rgba(59, 130, 246, 0.2)" />
        <circle cx={p3.x} cy={p3.y} r="5" fill="rgb(59, 130, 246)" />
        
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
        
        {/* Vertex labels with backgrounds - positioned outside triangle */}
        <circle cx={vertexLabelPos1.x} cy={vertexLabelPos1.y} r="14" fill="rgba(59, 130, 246, 0.9)" stroke="rgba(59, 130, 246, 1)" strokeWidth="2"/>
        <text
          x={vertexLabelPos1.x}
          y={vertexLabelPos1.y}
          textAnchor="middle"
          dominantBaseline="central"
          className="text-sm font-bold fill-white"
        >
          A
        </text>
        
        <circle cx={vertexLabelPos2.x} cy={vertexLabelPos2.y} r="14" fill="rgba(59, 130, 246, 0.9)" stroke="rgba(59, 130, 246, 1)" strokeWidth="2"/>
        <text
          x={vertexLabelPos2.x}
          y={vertexLabelPos2.y}
          textAnchor="middle"
          dominantBaseline="central"
          className="text-sm font-bold fill-white"
        >
          B
        </text>
        
        <circle cx={vertexLabelPos3.x} cy={vertexLabelPos3.y} r="14" fill="rgba(59, 130, 246, 0.9)" stroke="rgba(59, 130, 246, 1)" strokeWidth="2"/>
        <text
          x={vertexLabelPos3.x}
          y={vertexLabelPos3.y}
          textAnchor="middle"
          dominantBaseline="central"
          className="text-sm font-bold fill-white"
        >
          C
        </text>
      </svg>
    </div>
  );
};
