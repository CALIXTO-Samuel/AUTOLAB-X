export type UnitSystem = "mm" | "cm" | "m" | "in";
export type ShapeKind = "line" | "rectangle" | "circle";
export type Point2D = { x: number; y: number };
export type CadShape = {
  id: string;
  kind: ShapeKind;
  x: number;
  y: number;
  width: number;
  height: number;
  radius?: number;
  stroke: string;
  strokeWidth: number;
};
export type CadDocument = {
  schemaVersion: 1;
  unit: UnitSystem;
  width: number;
  height: number;
  shapes: CadShape[];
  updatedAt: string;
};
export type Project = {
  id: string;
  name: string;
  kind: string;
  createdAt: string;
  updatedAt: string;
  document: CadDocument;
};
export const createEmptyDocument = (): CadDocument => ({
  schemaVersion: 1, unit: "mm", width: 420, height: 297, shapes: [], updatedAt: new Date().toISOString()
});
export const createProjectModel = (name: string, kind: string): Project => {
  const now = new Date().toISOString();
  return { id: crypto.randomUUID(), name: name.trim(), kind, createdAt: now, updatedAt: now, document: createEmptyDocument() };
};
