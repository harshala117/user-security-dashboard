export const PASSWORD_LIMIT = 365;
export const ACCESS_LIMIT = 90;
const VERY_OLD_PASSWORD = 1000;

const RISK_ORDER = { Critical: 0, High: 1, Medium: 2, Low: 3 };

export function getRisk(user) {
  const oldPassword = user.daysSinceChange > PASSWORD_LIMIT;
  const inactive = user.daysSinceAccess >= ACCESS_LIMIT;

  if (!user.mfa && oldPassword) return "Critical";
  if (!user.mfa || user.daysSinceChange > VERY_OLD_PASSWORD) return "High";
  if (oldPassword || inactive) return "Medium";
  return "Low";
}

// Dates look like "2025-04-08", so comparing them as text works.
export function getDataIssues(user) {
  const issues = [];
  if (user.passwordChangedDate < user.createDate) {
    issues.push("Password changed before account was created");
  }
  if (user.lastAccessDate < user.createDate) {
    issues.push("Last access before account was created");
  }
  if (user.daysSinceChange < 0 || user.daysSinceAccess < 0) {
    issues.push("Date is in the future");
  }
  return issues;
}

export function filterByMfa(users, filter) {
  if (filter === "yes") return users.filter((user) => user.mfa);
  if (filter === "no") return users.filter((user) => !user.mfa);
  return users;
}

export function sortByRisk(users) {
  return [...users].sort(
    (a, b) =>
      RISK_ORDER[getRisk(a)] - RISK_ORDER[getRisk(b)] ||
      b.daysSinceChange - a.daysSinceChange
  );
}