import { describe, it, expect } from "vitest";
import {
  assertCapacity,
  assertVehicleAvailable,
  assertCompatibleSchool,
  attendanceSummary,
  documentStatus,
} from "../lib/rules";
describe("transport business rules", () => {
  it("allows the last seat but blocks an over-capacity assignment", () => {
    expect(() => assertCapacity(10, 9)).not.toThrow();
    expect(() => assertCapacity(10, 10)).toThrow(/maximum capacity/);
  });
  it("does not double-count the assignment being edited", () => {
    expect(() => assertCapacity(10, 10, true)).not.toThrow();
  });
  it("rejects zero and fractional capacities", () => {
    expect(() => assertCapacity(0, 0)).toThrow(/greater than zero/);
    expect(() => assertCapacity(2.5, 0)).toThrow(/greater than zero/);
  });
  it("blocks unavailable vehicles", () => {
    expect(() => assertVehicleAvailable("Active")).not.toThrow();
    expect(() => assertVehicleAvailable("Out of Service")).toThrow(
      /unavailable/,
    );
    expect(() => assertVehicleAvailable("Under Maintenance")).toThrow(
      /unavailable/,
    );
  });
  it("requires student, route and vehicle to share a school", () => {
    expect(() => assertCompatibleSchool("a", "a", "a")).not.toThrow();
    expect(() => assertCompatibleSchool("a", "b", "a")).toThrow(/same school/);
  });
  it("does not count unmarked attendance as absent", () => {
    expect(
      attendanceSummary(["Present", "Absent", "Unmarked", "Present"]),
    ).toEqual({ present: 2, absent: 1, unmarked: 1 });
  });
  it("identifies expired and soon-to-expire documents", () => {
    const now = new Date("2026-10-23T12:00:00Z");
    expect(documentStatus(new Date("2026-10-20T00:00:00Z"), now)).toBe(
      "Expired",
    );
    expect(documentStatus(new Date("2026-11-01T00:00:00Z"), now)).toBe(
      "Expiring soon",
    );
    expect(documentStatus(new Date("2027-05-01T00:00:00Z"), now)).toBe("Valid");
  });
});
