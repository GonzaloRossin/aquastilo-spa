import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import AppBar from '@mui/material/AppBar';

export default function AppBarComponent() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6">Aquastilo</Typography>
      </Toolbar>
    </AppBar>
  )
}
