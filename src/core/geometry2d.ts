import type { CadShape, Point2D } from "./model";
export function normalizeRect(a: Point2D, b: Point2D): Pick<CadShape, "x" | "y" | "width" | "height"> {
  return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), width: Math.abs(b.x - a.x), height: Math.abs(b.y - a.y) };
}
export function distance(a: Point2D, b: Point2D): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}
export function shapeBounds(shape: CadShape) {
  if (shape.kind === "circle") {
    const r = shape.radius ?? 0;
    return { x: shape.x - r, y: shape.y - r, width: r * 2, height: r * 2 };
  }
  return { x: shape.x, y: shape.y, width: shape.width, height: shape.height };
}
export function isValidShape(shape: CadShape): boolean {
  const values = [shape.x, shape.y, shape.width, shape.height, shape.strokeWidth];
  if (!values.every(Number.isFinite) || shape.strokeWidth <= 0) return false;
  if (shape.kind === "circle") return Number.isFinite(shape.radius) && (shape.radius ?? 0) > 0;
  return shape.width > 0 && shape.height > 0;
}
