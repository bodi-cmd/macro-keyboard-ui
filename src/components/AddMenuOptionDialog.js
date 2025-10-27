import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useDispatch } from 'react-redux';
import { addMenuOption } from '../slices/menuSlice';
import {MENU_TITLE_LENGTH} from "../constants/hardwareConstants";

const AddMenuOptionDialog = ({ isDialogOpened = true, onDialogClose = () => { } }) => {
    const [text, setText] = React.useState("")
    const dispatch = useDispatch();

    const handleClose = () => {
        onDialogClose();
        setText("");
    }

    const handleConfirm = () => {
        onDialogClose();
        dispatch(addMenuOption(text))
        setText("");
    }

    return (
        <Dialog
            open={isDialogOpened}
            onClose={handleClose}
        >
            <DialogTitle>Menu title</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    Every menu neeeds a title. This is will be used on your KIKI device to identify different macro profiles.
                </DialogContentText>
                <br></br>
                <TextField
                    autoFocus
                    margin="dense"
                    label="Menu Title"
                    type="text"
                    fullWidth
                    variant="outlined"
                    onChange={(e) => setText(e.target.value)}
                    value={text}
                    slotProps={{ htmlInput: { maxLength: MENU_TITLE_LENGTH - 1 } }}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Cancel</Button>
                <Button disabled={!text.length} onClick={handleConfirm} type="submit" variant='contained'>Create</Button>
            </DialogActions>
        </Dialog>
    );
}

export default AddMenuOptionDialog