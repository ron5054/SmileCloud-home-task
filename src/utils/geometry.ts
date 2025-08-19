import type { Point, Triangle } from '../types/geometry';

// Calculate distance between two points
export const getDistance = (p1: Point, p2: Point): number => {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
};

// Calculate angle at vertex B in triangle ABC using law of cosines
export const getAngle = (a: Point, b: Point, c: Point): number => {
  const sideA = getDistance(b, c); // side opposite to angle at A
  const sideB = getDistance(a, c); // side opposite to angle at B  
  const sideC = getDistance(a, b); // side opposite to angle at C
  
  // Law of cosines: cos(B) = (a² + c² - b²) / (2ac)
  const cosB = (sideA * sideA + sideC * sideC - sideB * sideB) / (2 * sideA * sideC);
  
  // Convert from radians to degrees
  return Math.acos(Math.max(-1, Math.min(1, cosB))) * (180 / Math.PI);
};

// Calculate all three angles of triangle
export const getTriangleAngles = (points: [Point, Point, Point]): [number, number, number] => {
  const [p1, p2, p3] = points;
  
  const angle1 = getAngle(p2, p1, p3); // angle at p1
  const angle2 = getAngle(p1, p2, p3); // angle at p2
  const angle3 = getAngle(p1, p3, p2); // angle at p3
  
  return [angle1, angle2, angle3];
};

// Transform points to fit within display area while maintaining aspect ratio
export const transformPointsForDisplay = (points: [Point, Point, Point], displayWidth: number, displayHeight: number): [Point, Point, Point] => {
  // Find bounding box
  const xs = points.map(p => p.x);
  const ys = points.map(p => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  
  const width = maxX - minX;
  const height = maxY - minY;
  
  // Add padding (10% of display area)
  const padding = Math.min(displayWidth, displayHeight) * 0.1;
  const availableWidth = displayWidth - 2 * padding;
  const availableHeight = displayHeight - 2 * padding;
  
  // Calculate scale to fit within available area
  const scaleX = width > 0 ? availableWidth / width : 1;
  const scaleY = height > 0 ? availableHeight / height : 1;
  const scale = Math.min(scaleX, scaleY);
  
  // Transform points
  return points.map(point => ({
    x: padding + (point.x - minX) * scale,
    y: padding + (point.y - minY) * scale
  })) as [Point, Point, Point];
};
