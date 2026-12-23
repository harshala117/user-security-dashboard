import {
  Chip, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Typography,
} from "@mui/material";
import {
  ACCESS_LIMIT, PASSWORD_LIMIT, getDataIssues, getRisk,
} from "../utils/risk";

const RISK_COLORS = {
  Critical: "error", High: "warning", Medium: "info", Low: "success",
};
const RED = { bgcolor: "#fdecea", fontWeight: 600 };
const ORANGE = { bgcolor: "#fff4e5", fontWeight: 600 };

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
  });
}

function UserRow({ user }) {
  const risk = getRisk(user);
  const issues = getDataIssues(user);

  return (
    <TableRow>
      <TableCell>
        {user.name}
        {issues.length > 0 && (
          <>
            {" "}
            <Chip label="Data issue" size="small" variant="outlined" color="error" />
            <Typography variant="caption" component="div">
              {issues.join("; ")}
            </Typography>
          </>
        )}
      </TableCell>
      <TableCell>{formatDate(user.createDate)}</TableCell>
      <TableCell>{formatDate(user.passwordChangedDate)}</TableCell>
      <TableCell sx={user.daysSinceChange > PASSWORD_LIMIT ? RED : {}}>
        {user.daysSinceChange}
      </TableCell>
      <TableCell>{formatDate(user.lastAccessDate)}</TableCell>
      <TableCell sx={user.daysSinceAccess >= ACCESS_LIMIT ? ORANGE : {}}>
        {user.daysSinceAccess}
      </TableCell>
      <TableCell>{user.mfa ? "Yes" : "No"}</TableCell>
      <TableCell>
        <Chip label={risk} size="small" color={RISK_COLORS[risk]} />
      </TableCell>
    </TableRow>
  );
}

export default function UserTable({ users }) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Human User</TableCell>
            <TableCell>Create Date</TableCell>
            <TableCell>Password Changed Date</TableCell>
            <TableCell>Days since change</TableCell>
            <TableCell>Last Access Date</TableCell>
            <TableCell>Days since access</TableCell>
            <TableCell>MFA</TableCell>
            <TableCell>Risk</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => (
            <UserRow key={user.name} user={user} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}