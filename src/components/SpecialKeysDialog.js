import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Button } from "@mui/material";
import { specialKeys } from "../constants/hardwareConstants";

const SpecialKeysDialog = ({ open, onClose }) => {
  return (
    <Dialog
      open={open}
      onClose={() => onClose(null)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <DialogTitle>Select a special key</DialogTitle>
      <DialogContent>
        <DialogContentText>
          The keys selected from this list will remain pressed until you
          explicitly release all using the special key.
        </DialogContentText>
        {Object.keys(specialKeys).map((specialKey) => (
          <Button
            variant="outlined"
            sx={{ margin: 0.25 }}
            onClick={() => onClose(specialKey)}
          >
            {specialKeys[specialKey].name}
          </Button>
        ))}
      </DialogContent>
      <DialogActions>
        <Button onClick={() => onClose(null)}>Cancel</Button>
      </DialogActions>
    </Dialog>
  );
};

export default SpecialKeysDialog;
