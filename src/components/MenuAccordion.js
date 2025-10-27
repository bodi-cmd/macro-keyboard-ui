import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Cancel, DeleteOutline, Keyboard, Save } from "@mui/icons-material";
import { IconButton, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { deleteMenuOptionById, updateMacroOption } from "../slices/menuSlice";
import { keys, MENU_TITLE_LENGTH } from "../constants/hardwareConstants";
import { useEffect } from "react";
import TextField from "@mui/material/TextField";
import SpecialKeysDialog from "./SpecialKeysDialog";

const MenuAccordion = ({ menuOption, isOpen, onMenuOpen }) => {
  const [textAreaValue, setTextAreaValue] = React.useState("");
  const [macroName, setMacroName] = React.useState("");
  const [originalMacro, setOriginalMacro] = React.useState({});
  const [isKeyboardDialogOpen, setKeyboardDialogOpenState] =
    React.useState(false);

  const [selectedKey, setSelectedKey] = React.useState("");

  const dispatch = useDispatch();

  useEffect(() => {
    console.log(menuOption);
  }, [menuOption]);

  const onMacroKeySelect = (key) => {
    setSelectedKey(key);
    const macro = menuOption.macros[key.key];
    setOriginalMacro(macro);
    setTextAreaValue(macro.content);
    setMacroName(macro.name);
  };

  const undoChanges = () => {
    setTextAreaValue(originalMacro.content);
  };

  const isCurrentMacroChanged = () => {
    return (
      selectedKey &&
      (originalMacro.content !== textAreaValue ||
        originalMacro.name !== macroName)
    );
  };

  const isMacroSet = (key) => {
    return !!menuOption.macros[key.key].content;
  };

  const updateMenuOption = () => {
    dispatch(
      updateMacroOption({
        menuId: menuOption.id,
        key: selectedKey.key,
        name: macroName,
        content: textAreaValue,
      })
    );
    setOriginalMacro({
      ...originalMacro,
      content: textAreaValue,
      name: macroName,
    });
  };

  const handleSpecialKey = (key) => {
    setKeyboardDialogOpenState(false);
    if (key) {
      setTextAreaValue(`${textAreaValue}[${key}]`);
    }
  };

  return (
    <>
      <Accordion expanded={isOpen} onChange={() => onMenuOpen(menuOption.id)}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1bh-content"
          id="panel1bh-header"
        >
          <Typography sx={{ width: "calc(100% - 50px)", margin: "auto" }}>
            {menuOption.name}
          </Typography>
          <IconButton
            onClick={() => dispatch(deleteMenuOptionById(menuOption.id))}
          >
            <DeleteOutline />
          </IconButton>
        </AccordionSummary>
        <AccordionDetails>
          <TextField
            autoFocus
            margin="dense"
            label="Macro Name"
            type="text"
            fullWidth
            variant="outlined"
            onChange={(e) => setMacroName(e.target.value)}
            value={macroName}
            slotProps={{ htmlInput: { maxLength: MENU_TITLE_LENGTH - 1 } }}
            disabled={!selectedKey}
          />
          <Typography style={{ padding: 8 }}>
            For each macro key, you can assign a custom combination of commands.
          </Typography>
          <div style={{ display: "flex", gap: "8px", padding: "8px" }}>
            <div
              style={{ display: "grid", gridTemplateColumns: "70px 70px 70px" }}
            >
              {Object.values(keys).map((key) => (
                <Button
                  variant={isMacroSet(key) ? "contained" : "outlined"}
                  sx={{
                    width: "40px",
                    height: "40px",
                    marginBottom: "2px",
                    border:
                      selectedKey.key === key.key
                        ? "3px dashed #ff963b"
                        : undefined,
                  }}
                  key={`${menuOption.id}${key.key}`}
                  onClick={() => onMacroKeySelect(key)}
                  disabled={isCurrentMacroChanged()}
                >
                  {key.name}
                </Button>
              ))}
            </div>
            {selectedKey && (
              <>
                <textarea
                  style={{
                    width: "100%",
                    height: "auto",
                    resize: "none",
                    background: "none",
                    color: "inherit",
                    border: "1px solid #ff963b",
                  }}
                  value={textAreaValue}
                  onChange={(e) => setTextAreaValue(e.target.value)}
                />
                <div>
                  <IconButton
                    disabled={!isCurrentMacroChanged()}
                    color="primary"
                    onClick={undoChanges}
                  >
                    <Cancel />
                  </IconButton>
                  <IconButton
                    disabled={!isCurrentMacroChanged() || !macroName}
                    color="primary"
                    onClick={updateMenuOption}
                  >
                    <Save />
                  </IconButton>
                  <IconButton
                    color="primary"
                    onClick={() => setKeyboardDialogOpenState(true)}
                  >
                    <Keyboard />
                  </IconButton>
                </div>
              </>
            )}
          </div>
        </AccordionDetails>
      </Accordion>
      <SpecialKeysDialog
        open={isKeyboardDialogOpen}
        onClose={handleSpecialKey}
      />
    </>
  );
};

export default MenuAccordion;
