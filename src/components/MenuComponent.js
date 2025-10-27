import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {Add, DeleteOutline, Download, ImportExport, UploadFile} from '@mui/icons-material';
import {Stack, Button, IconButton} from '@mui/material';
import AddMenuOptionDialog from './AddMenuOptionDialog';
import {useDispatch, useSelector} from 'react-redux';
import MenuAccordion from './MenuAccordion';
import JsonToBinaryTranslator from "../translators/JsonToBinaryTranslator";
import BinaryToJsonTranslator from "../translators/BinaryToJsonTranslator";
import {setMenuOptions} from "../slices/menuSlice";

const MenuComponent = () => {
    const [expanded, setExpanded] = React.useState("");
    const [createMenuOptionDialogState, setCreateMenuOptionDialogState] = React.useState(false);

    const dispatch = useDispatch();
    const menuItems = useSelector((state) => state.menu.menuOptions)
    const downloadButtonRef = React.useRef(null);
    const uploadInputRef = React.useRef(null);

    const buildExportFile = () => {
        downloadButtonRef.current.href = JsonToBinaryTranslator(menuItems);
        downloadButtonRef.current.click();
    }

    const handleFileUpload = (event) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            const binData = new Uint8Array(e.target.result);
            const result = BinaryToJsonTranslator(binData);
            dispatch(setMenuOptions(result));
        };
        reader.readAsArrayBuffer(event.target.files[0]);
    }

    const handleUploadClick = () => {
        if (uploadInputRef.current) {
            uploadInputRef.current.click();
        }
    }

    return (
        <div style={{width: '100%'}}>
            <AddMenuOptionDialog isDialogOpened={createMenuOptionDialogState}
                                 onDialogClose={() => setCreateMenuOptionDialogState(false)}/>
            <Stack spacing={2} direction="row" alignContent={'end'}>
                <Button variant="contained"
                        onClick={() => setCreateMenuOptionDialogState(true)}
                        startIcon={<Add></Add>}>Menu</Button>
                <Button variant="contained"
                        startIcon={<Download/>}
                        onClick={buildExportFile}>
                    Save
                </Button>
                <Button variant="contained"
                        startIcon={<UploadFile/>}
                        onClick={handleUploadClick}>
                    Open
                </Button>
                <a style={{display: "none"}} ref={downloadButtonRef} download="macros.kik">download</a>
                <input style={{display: "none"}} ref={uploadInputRef} id="file" type="file"
                       onChange={handleFileUpload}/>
            </Stack>
            <br></br>
            {
                menuItems.map((menuItem) =>
                    <MenuAccordion key={menuItem.id}
                                   menuOption={menuItem}
                                   isOpen={expanded === menuItem.id}
                                   onMenuOpen={setExpanded}/>
                )
            }
        </div>
    );
}

export default MenuComponent;