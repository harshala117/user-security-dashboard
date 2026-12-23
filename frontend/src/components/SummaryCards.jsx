import { Box, Paper, Typography } from "@mui/material";
import { getDataIssues, getRisk } from "../utils/risk";

export default function SummaryCards({ users }) {
  const cards = [
    { label: "Total users", value: users.length, color: "primary.main" },
    {
      label: "Critical risk",
      value: users.filter((user) => getRisk(user) === "Critical").length,
      color: "error.main",
    },
    {
      label: "MFA disabled",
      value: users.filter((user) => !user.mfa).length,
      color: "warning.dark",
    },
    {
      label: "Data issues",
      value: users.filter((user) => getDataIssues(user).length > 0).length,
      color: "info.dark",
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
      }}
    >
      {cards.map((card) => (
        <Paper key={card.label} variant="outlined" sx={{ p: 2.5 }}>
          <Typography color="text.secondary">{card.label}</Typography>
          <Typography
            variant="h4"
            component="p"
            sx={{ color: card.color, fontWeight: 700 }}
          >
            {card.value}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}