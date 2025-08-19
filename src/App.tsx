import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { InputPage } from './components/InputPage';
import { DisplayPage } from './components/DisplayPage';
import { CanvasPage } from './components/CanvasPage';
import type { Point } from './types/geometry';

const App: React.FC = () => {
  const [trianglePoints, setTrianglePoints] = useState<[Point, Point, Point]>([
    { x: 100, y: 100 },
    { x: 300, y: 100 },
    { x: 200, y: 300 }
  ]);

  const handleTriangleData = (points: [Point, Point, Point]) => {
    setTrianglePoints(points);
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={<InputPage onTriangleData={handleTriangleData} />} 
        />
        <Route 
          path="/display" 
          element={<DisplayPage points={trianglePoints} />} 
        />
        <Route 
          path="/canvas" 
          element={<CanvasPage />} 
        />
      </Routes>
    </Router>
  );
};

export default App;
