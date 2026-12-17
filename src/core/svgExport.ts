import type { CadDocument, CadShape } from "./model";
function shapeMarkup(shape: CadShape): string {
  const common = `fill="none" stroke="${shape.stroke}" stroke-width="${shape.strokeWidth}"`;
  if (shape.kind === "line") return `<line x1="${shape.x}" y1="${shape.y}" x2="${shape.x + shape.width}" y2="${shape.y + shape.height}" ${common}/>`;
  if (shape.kind === "circle") return `<circle cx="${shape.x}" cy="${shape.y}" r="${shape.radius ?? 0}" ${common}/>`;
  return `<rect x="${shape.x}" y="${shape.y}" width="${shape.width}" height="${shape.height}" ${common}/>`;
}
export function exportDocumentSvg(document: CadDocument): string {
  const body = document.shapes.map(shapeMarkup).join("\n  ");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${document.width}${document.unit}" height="${document.height}${document.unit}" viewBox="0 0 ${document.width} ${document.height}">
  <title>AUTOLAB X — desenho técnico</title>
  ${body}
</svg>
`;
}
