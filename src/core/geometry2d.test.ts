import { describe, expect, it } from "vitest";
import { convertLength, parsePositiveLength } from "./units";
import { isValidShape, normalizeRect, distance } from "./geometry2d";
import type { CadShape } from "./model";
import { createEmptyDocument } from "./model";
import { exportDocumentSvg } from "./svgExport";

describe("unit conversions", () => {
  it("converts millimeters to meters", () => expect(convertLength(1000, "mm", "m")).toBeCloseTo(1));
  it("converts inches to millimeters", () => expect(convertLength(1, "in", "mm")).toBeCloseTo(25.4));
  it("rejects invalid positive dimensions", () => {
    expect(parsePositiveLength("12,5")).toBe(12.5);
    expect(parsePositiveLength("0")).toBeNull();
    expect(parsePositiveLength("-3")).toBeNull();
    expect(parsePositiveLength("abc")).toBeNull();
  });
});

describe("2D geometry", () => {
  it("normalizes a rectangle drawn in reverse direction", () => {
    expect(normalizeRect({x:80,y:60},{x:20,y:10})).toEqual({x:20,y:10,width:60,height:50});
  });
  it("calculates Euclidean distance", () => expect(distance({x:0,y:0},{x:3,y:4})).toBe(5));
  it("validates a positive rectangle", () => {
    const shape: CadShape = {id:"r1",kind:"rectangle",x:0,y:0,width:10,height:20,stroke:"#000000",strokeWidth:1};
    expect(isValidShape(shape)).toBe(true);
    expect(isValidShape({...shape,width:0})).toBe(false);
  });
  it("validates a circle radius", () => {
    const shape: CadShape = {id:"c1",kind:"circle",x:5,y:5,width:0,height:0,radius:4,stroke:"#000000",strokeWidth:1};
    expect(isValidShape(shape)).toBe(true);
    expect(isValidShape({...shape,radius:0})).toBe(false);
  });
});

describe("SVG export", () => {
  it("exports document dimensions and vector entities", () => {
    const document = {...createEmptyDocument(), shapes:[{id:"l1",kind:"line" as const,x:0,y:0,width:10,height:10,stroke:"#123456",strokeWidth:1}]};
    const svg = exportDocumentSvg(document);
    expect(svg).toContain('width="420mm"');
    expect(svg).toContain('<line x1="0" y1="0" x2="10" y2="10"');
  });
});
