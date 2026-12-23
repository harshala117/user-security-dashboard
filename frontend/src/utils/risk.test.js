import { describe, expect, test } from "vitest";
import { filterByMfa, getDataIssues, getRisk, sortByRisk } from "./risk";

const safeUser = {
  name: "Safe",
  createDate: "2024-01-01",
  passwordChangedDate: "2025-01-01",
  lastAccessDate: "2025-01-01",
  daysSinceChange: 10,
  daysSinceAccess: 10,
  mfa: true,
};

describe("getRisk", () => {
  test.each([
    ["Low", {}],
    ["Low", { daysSinceChange: 365 }],
    ["Medium", { daysSinceChange: 366 }],
    ["Low", { daysSinceAccess: 89 }],
    ["Medium", { daysSinceAccess: 90 }],
    ["High", { mfa: false }],
    ["High", { daysSinceChange: 1001 }],
    ["Critical", { mfa: false, daysSinceChange: 366 }],
  ])("returns %s for %o", (expected, changes) => {
    expect(getRisk({ ...safeUser, ...changes })).toBe(expected);
  });
});

describe("getDataIssues", () => {
  test("finds nothing wrong with normal dates", () => {
    expect(getDataIssues(safeUser)).toEqual([]);
  });

  test("finds a password change before the account existed", () => {
    const user = { ...safeUser, passwordChangedDate: "2023-12-31" };
    expect(getDataIssues(user)).toHaveLength(1);
  });

  test("finds a last access before the account existed", () => {
    const user = { ...safeUser, lastAccessDate: "2023-12-31" };
    expect(getDataIssues(user)).toHaveLength(1);
  });
});

test("filterByMfa returns the matching users", () => {
  const noMfa = { ...safeUser, mfa: false };
  const users = [safeUser, noMfa];

  expect(filterByMfa(users, "all")).toEqual(users);
  expect(filterByMfa(users, "yes")).toEqual([safeUser]);
  expect(filterByMfa(users, "no")).toEqual([noMfa]);
});

test("sortByRisk puts the riskiest user first", () => {
  const critical = { ...safeUser, mfa: false, daysSinceChange: 2000 };
  expect(sortByRisk([safeUser, critical])[0]).toBe(critical);
});