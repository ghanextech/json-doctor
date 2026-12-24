import { describe, expect, it } from "vitest";
import {
  formatJson,
  minifyJson,
  sortObjectKeys,
  validateJson,
} from "../src/parser/jsonDoctor";

describe("JSON Doctor parser", () => {
  it("validates valid JSON and computes stats", () => {
    const res = validateJson('{"b": 2, "a": {"nested": [1, 2, 3]}}');
    expect(res.valid).toBe(true);
    if (res.valid) {
      expect(res.stats.keys).toBe(3);
      expect(res.stats.maxDepth).toBe(3);
      expect(res.stats.rootType).toContain("object");
    }
  });

  it("formats JSON with 2 spaces and optional key sorting", () => {
    const res = formatJson('{"z":1,"a":2}', { indent: 2, sortKeys: true });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.output).toBe('{\n  "a": 2,\n  "z": 1\n}');
    }
  });

  it("minifies JSON accurately", () => {
    const res = minifyJson('{\n  "hello": "world",\n  "count": 42\n}');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.output).toBe('{"hello":"world","count":42}');
    }
  });

  it("reports line, column, and hint for trailing commas", () => {
    const broken = '{\n  "name": "Ghanex",\n}';
    const res = validateJson(broken);
    expect(res.valid).toBe(false);
    if (!res.valid) {
      expect(res.error.line).toBe(3);
      expect(res.error.column).toBeGreaterThanOrEqual(1);
      expect(res.error.hint.toLowerCase()).toContain("trailing comma");
      expect(res.error.snippet).toContain("^");
    }
  });

  it("points to the first syntax issue when the runtime omits an error position", () => {
    const broken = `{
  "users": [
    {
      "skills": [
        "React",
        "JavaScript",
        "Python",]
        "MongoDB"
      ]
    }
  ]
}`;

    const validation = validateJson(broken);
    expect(validation.valid).toBe(false);
    if (!validation.valid) {
      expect(validation.error.line).toBe(7);
      expect(validation.error.hint.toLowerCase()).toContain("trailing comma");
      expect(validation.error.snippet).toContain('Python",]');
    }

    const formatted = formatJson(broken);
    expect(formatted.ok).toBe(false);
    if (!formatted.ok) {
      expect(formatted.error.line).toBe(7);
    }
  });

  it("rejects empty input gracefully", () => {
    const res = validateJson("   ");
    expect(res.valid).toBe(false);
    if (!res.valid) {
      expect(res.error.message).toContain("empty");
    }
  });

  it.each([
    ["object", "{}", "object (0 keys)"],
    ["array", "[]", "array (0 items)"],
    ["string", '"hello"', "string"],
    ["number", "42", "number"],
    ["true", "true", "boolean"],
    ["false", "false", "boolean"],
    ["null", "null", "null"],
  ])("validates the %s JSON root type", (_name, input, rootType) => {
    const result = validateJson(input);
    expect(result.valid).toBe(true);
    if (result.valid) {
      expect(result.value).toEqual(JSON.parse(input));
      expect(result.stats.rootType).toBe(rootType);
      expect(result.stats.totalValues).toBe(1);
    }
  });

  it.each(["", " \t\r\n ", "{", "[1,]", '{"a": tru}', '{"a":"\\q"}'])(
    "rejects malformed or empty input without returning statistics: %j",
    (input) => {
      const result = validateJson(input);
      expect(result.valid).toBe(false);
      if (!result.valid) {
        expect(result.error.message).toBeTruthy();
        expect(result.error.hint).toBeTruthy();
        expect("stats" in result).toBe(false);
      }
    },
  );

  it("returns a usable location for malformed input without asserting parser wording", () => {
    const input = '{"a": 1,\n "b": @}';
    const result = validateJson(input);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.error.line).toBeGreaterThanOrEqual(1);
      expect(result.error.column).toBeGreaterThanOrEqual(1);
      expect(result.error.offset).toBeGreaterThanOrEqual(0);
      expect(result.error.offset).toBeLessThanOrEqual(input.length);
      expect(result.error.snippet).toContain("^");
    }
  });

  it("counts LF as one line break in reliable fallback locations", () => {
    const input = "[\n}";
    const result = validateJson(input);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.error.line).toBe(2);
      expect(result.error.column).toBe(1);
      expect(result.error.offset).toBe(input.indexOf("}"));
    }
  });

  it("counts CRLF as one line break in reliable fallback locations", () => {
    const input = "[\r\n}";
    const result = validateJson(input);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.error.line).toBe(2);
      expect(result.error.column).toBe(1);
      expect(result.error.offset).toBe(input.indexOf("}"));
    }
  });

  it("uses UTF-16 offsets and counts tabs as one column", () => {
    const input = '[\t"🌿"}';
    const result = validateJson(input);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.error.offset).toBe(input.indexOf("}"));
      expect(result.error.column).toBe(input.indexOf("}") + 1);
      expect(result.error.snippet).toContain('[ "🌿"}');
      expect(result.error.snippet).toContain(`     | ${" ".repeat(input.indexOf("}"))}^`);
    }
  });

  it.each([
    [2, '{\n  "a": {\n    "b": 1\n  }\n}'],
    [4, '{\n    "a": {\n        "b": 1\n    }\n}'],
    ["tab", '{\n\t"a": {\n\t\t"b": 1\n\t}\n}'],
  ] as const)("formats JSON with %s indentation", (indent, expected) => {
    const input = '{"a":{"b":1}}';
    const result = formatJson(input, { indent });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.output).toBe(expected);
    expect(input).toBe('{"a":{"b":1}}');
  });

  it("sorts keys recursively, including objects inside arrays", () => {
    const input = '{"z":[{"y":2,"a":1},[{"d":4,"b":3}]],"a":0}';
    const result = formatJson(input, { indent: 2, sortKeys: true });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.output).toBe(
        '{\n  "a": 0,\n  "z": [\n    {\n      "a": 1,\n      "y": 2\n    },\n    [\n      {\n        "b": 3,\n        "d": 4\n      }\n    ]\n  ]\n}',
      );
    }
  });

  it("preserves escaped and Unicode string values while formatting", () => {
    const input = '{"text":" keep \\"quoted\\" and \\\\ slash ","unicode":"雪🌿"}';
    const result = formatJson(input, { indent: 2 });
    expect(result.ok).toBe(true);
    if (result.ok) expect(JSON.parse(result.output)).toEqual(JSON.parse(input));
    expect(input).toBe('{"text":" keep \\"quoted\\" and \\\\ slash ","unicode":"雪🌿"}');
  });

  it("preserves an own __proto__ key when sorting JSON objects", () => {
    const input = '{"__proto__":{"safe":true},"other":1}';
    const result = formatJson(input, { indent: 2, sortKeys: true });
    expect(result.ok).toBe(true);
    if (result.ok) {
      const parsed = JSON.parse(result.output) as Record<string, unknown>;
      expect(Object.hasOwn(parsed, "__proto__")).toBe(true);
      expect(parsed["__proto__"]).toEqual({ safe: true });
    }
  });

  it("sorts deeply nested values without exhausting the call stack", () => {
    const depth = 6000;
    let value: unknown = { z: 1, a: 2 };
    for (let index = 0; index < depth; index++) value = [value];

    let sorted = sortObjectKeys(value);
    for (let index = 0; index < depth; index++) {
      expect(Array.isArray(sorted)).toBe(true);
      sorted = (sorted as unknown[])[0];
    }
    expect(Object.keys(sorted as Record<string, unknown>)).toEqual(["a", "z"]);
  });

  it("minifies escaped and Unicode strings without changing their values", () => {
    const input = '{ "text": " keep \\"quoted\\" and \\\\ slash ", "unicode": "雪🌿" }';
    const result = minifyJson(input);
    expect(result.ok).toBe(true);
    if (result.ok) {
      const expected = JSON.parse(input);
      expect(JSON.parse(result.output)).toEqual(expected);
      expect(result.output).toBe(JSON.stringify(expected));
      expect(result.output).toContain(" keep ");
    }
  });

  it.each(["{}", "[]", '"text"', "0", "true", "false", "null"])(
    "minifies valid root value %s",
    (input) => {
      const result = minifyJson(input);
      expect(result.ok).toBe(true);
      if (result.ok) expect(JSON.parse(result.output)).toEqual(JSON.parse(input));
    },
  );

  it("returns an error for invalid formatting and minification input", () => {
    expect(formatJson("{", { indent: 2 }).ok).toBe(false);
    expect(minifyJson("{ ").ok).toBe(false);
  });

  it("counts all structural statistics and UTF-8 sizes consistently", () => {
    const input = '{"arr":[1,{"x":"雪"},[],null],"ok":true}';
    const result = validateJson(input);
    expect(result.valid).toBe(true);
    if (result.valid) {
      const rawBytes = new TextEncoder().encode(input).length;
      const minifiedBytes = new TextEncoder()
        .encode(JSON.stringify(result.value))
        .length;
      expect(result.stats).toMatchObject({
        rawBytes,
        minifiedBytes,
        savingsPercent: Math.max(
          0,
          Math.round(((rawBytes - minifiedBytes) / rawBytes) * 100),
        ),
        keys: 3,
        maxDepth: 3,
        rootType: "object (2 keys)",
        totalValues: 8,
        objectCount: 2,
        arrayCount: 2,
        stringCount: 1,
        numberCount: 1,
        booleanCount: 1,
        nullCount: 1,
        maxArrayLength: 4,
        maxObjectSize: 2,
        emptyContainers: 1,
      });
    }
  });

  it("keeps max container sizes at zero when root primitives have no containers", () => {
    const result = validateJson("null");
    expect(result.valid).toBe(true);
    if (result.valid) {
      expect(result.stats).toMatchObject({
        totalValues: 1,
        objectCount: 0,
        arrayCount: 0,
        maxArrayLength: 0,
        maxObjectSize: 0,
        emptyContainers: 0,
        maxDepth: 0,
      });
    }
  });

  it("counts empty objects and arrays as empty containers", () => {
    const result = validateJson('{"object":{},"array":[]}');
    expect(result.valid).toBe(true);
    if (result.valid) {
      expect(result.stats).toMatchObject({
        objectCount: 2,
        arrayCount: 1,
        emptyContainers: 2,
        maxArrayLength: 0,
        maxObjectSize: 2,
      });
    }
  });

  it("does not recommend commas for invalid string escapes or literals", () => {
    for (const input of ['{"a":"\\q"}', '{"a": tru}']) {
      const result = validateJson(input);
      expect(result.valid).toBe(false);
      if (!result.valid) {
        expect(result.error.hint.toLowerCase()).not.toContain("comma");
      }
    }
  });
});
