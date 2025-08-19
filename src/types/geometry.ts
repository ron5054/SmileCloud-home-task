export interface Point {
  x: number;
  y: number;
}

export interface Triangle {
  points: [Point, Point, Point];
  angles: [number, number, number]; // angles in degrees
}

export interface TriangleData {
  point1: Point;
  point2: Point;
  point3: Point;
}
