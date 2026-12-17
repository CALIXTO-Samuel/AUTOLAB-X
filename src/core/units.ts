import type { UnitSystem } from "./model";
const METERS: Record<UnitSystem, number> = { mm: 0.001, cm: 0.01, m: 1, in: 0.0254 };
export function convertLength(value: number, from: UnitSystem, to: UnitSystem): number {
  if (!Number.isFinite(value)) throw new Error("A dimensão precisa ser um número finito.");
  return value * METERS[from] / METERS[to];
}
export function formatLength(value: number, unit: UnitSystem): string {
  return `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 3 }).format(value)} ${unit}`;
}
export function parsePositiveLength(raw: string): number | null {
  const value = Number(raw.replace(",", "."));
  return Number.isFinite(value) && value > 0 ? value : null;
}
