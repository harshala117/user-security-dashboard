import {
  Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow,
} from "@mui/material";

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
  });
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
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.name}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{formatDate(user.createDate)}</TableCell>
              <TableCell>{formatDate(user.passwordChangedDate)}</TableCell>
              <TableCell>{user.daysSinceChange}</TableCell>
              <TableCell>{formatDate(user.lastAccessDate)}</TableCell>
              <TableCell>{user.daysSinceAccess}</TableCell>
              <TableCell>{user.mfa ? "Yes" : "No"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}