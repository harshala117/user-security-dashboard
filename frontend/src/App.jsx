import { useEffect, useState } from "react";
import { Alert, CircularProgress, Container, Typography } from "@mui/material";
import UserTable from "./components/UserTable";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        User Security Dashboard
      </Typography>
      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && users.length === 0 && (
        <Alert severity="info">No users found</Alert>
      )}
      {users.length > 0 && <UserTable users={users} />}
    </Container>
  );
}