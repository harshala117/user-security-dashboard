import { useEffect, useState } from "react";
import { Alert, Box, CircularProgress, Container, Typography } from "@mui/material";
import MfaFilter from "./components/MfaFilter";
import SummaryCards from "./components/SummaryCards";
import UserTable from "./components/UserTable";
import { filterByMfa, sortByRisk } from "./utils/risk";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/api/users")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load users");
        return response.json();
      })
      .then(setUsers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const visibleUsers = sortByRisk(filterByMfa(users, filter));

  return (
    <>
      <Box component="header" sx={{ bgcolor: "primary.main", color: "white", py: 3 }}>
        <Container>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
            User Security Dashboard
          </Typography>
          <Typography sx={{ opacity: 0.85 }}>
            Password age, account activity and MFA status
          </Typography>
        </Container>
      </Box>

      <Container component="main" sx={{ py: 3 }}>
        {loading && <CircularProgress />}
        {error && <Alert severity="error">{error}</Alert>}
        {!loading && !error && users.length === 0 && (
          <Alert severity="info">No users found</Alert>
        )}
        {users.length > 0 && (
          <>
            <SummaryCards users={users} />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mt: 2,
              }}
            >
              <Typography variant="h6" component="h2">
                Showing {visibleUsers.length} of {users.length} users
              </Typography>
              <MfaFilter value={filter} onChange={setFilter} />
            </Box>
            <UserTable users={visibleUsers} />
          </>
        )}
      </Container>
    </>
  );
}