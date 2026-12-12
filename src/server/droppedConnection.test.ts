import { describe, expect, it } from "vitest";

import { isDroppedConnection } from "./droppedConnection";

function socketError(message: string) {
  const e = new Error(message);
  e.name = "SocketError";
  return e;
}

describe("isDroppedConnection", () => {
  it("spots a fetch whose socket was closed", () => {
    expect(isDroppedConnection(new TypeError("fetch failed", { cause: socketError("other side closed") }))).toBe(true);
    expect(isDroppedConnection(new TypeError("fetch failed", { cause: Object.assign(new Error("read"), { code: "ECONNRESET" }) }))).toBe(true);
    expect(isDroppedConnection(new TypeError("fetch failed"))).toBe(true);
  });

  it("leaves real errors alone", () => {
    expect(isDroppedConnection(new Error("SQLITE_ERROR: no such table"))).toBe(false);
    expect(isDroppedConnection(new TypeError("Cannot read properties of undefined (reading 'id')"))).toBe(false);
    expect(isDroppedConnection(new TypeError("fetch failed", { cause: new Error("certificate has expired") }))).toBe(false);
    expect(isDroppedConnection("fetch failed")).toBe(false);
    expect(isDroppedConnection(null)).toBe(false);
  });
});
