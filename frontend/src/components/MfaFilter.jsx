import { MenuItem, TextField } from "@mui/material";

export default function MfaFilter({ value, onChange }) {
  return (
    <TextField
      select
      size="small"
      label="MFA status"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      sx={{ minWidth: 160, my: 2 }}
    >
      <MenuItem value="all">All users</MenuItem>
      <MenuItem value="yes">MFA: Yes</MenuItem>
      <MenuItem value="no">MFA: No</MenuItem>
    </TextField>
  );
}