import { describe, expect, it } from "vitest";
import { mergeUnique, splitColumns, totalPages } from "../src/utils/paging";

describe("paging helpers", () => {
  it("calculates total pages", () => {
    expect(totalPages(21, 10)).toBe(3);
    expect(totalPages(0, 10)).toBe(0);
  });

  it("merges without duplicate ids", () => {
    const result = mergeUnique(
      [{ id: 1 }],
      [{ id: 1 }, { id: 2 }],
      (item) => item.id,
    );
    expect(result).toEqual([{ id: 1 }, { id: 2 }]);
  });

  it("splits a gallery into balanced columns", () => {
    expect(splitColumns([1, 2, 3, 4, 5])).toEqual({
      left: [1, 3, 5],
      right: [2, 4],
    });
  });
});
