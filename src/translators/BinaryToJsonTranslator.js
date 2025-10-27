import {
  keys,
  MACRO_NAME_LENGTH,
  MENU_TITLE_LENGTH,
  specialKeys,
} from "../constants/hardwareConstants";
import { v4 as uuidv4 } from "uuid";
import { getEmptyMacroObject } from "../slices/menuSlice";

/*********************************************************
 *
 * N (number of options)  1B
 * menuOption1            16B
 * menuOption2            16B
 * .....
 * menuOptionN            16B
 * macroOptionName_1_1    16B
 * macroOptionName_1_2    16B
 * ................
 * macroOptionName_1_12    16B
 * macroOptionAdr_1_1     2B
 * macroOptionAdr_1_2     2B
 * ................
 * macroOptionAdr_1_12     2B
 * ......................
 * macroOptionAdr_N_12     2B
 * ......................
 * macroCommands_1_1_size  2B
 * macroCommands_1_1       macroCommands_1_1_size B
 * ....
 ************************************************************/

const readBytes = (source, address, length) => {
  let result = "";
  for (let charIndex = 0; charIndex < length; charIndex++) {
    const charCode = source[address + charIndex];
    if (charCode === 0) {
      return result;
    }
    debugger
    result += charCode >= 0x80 ? `[${Object.keys(specialKeys).find((specialKey) => specialKeys[specialKey].value === charCode)}]` : String.fromCharCode(charCode);
  }
  return result;
};

const read16BitInteger = (source, address) => {
  const msb = source[address + 1];
  const lsb = source[address];

  return ((msb & 0xff) << 8) | (lsb & 0xff);
};

const BinaryToJsonTranslator = (binaryData) => {
  debugger;
  let dataCurrentOffset = 0;
  const result = [];
  const numberOfOptions = binaryData[0] & 255;
  dataCurrentOffset++;

  for (let menuIndex = 0; menuIndex < numberOfOptions; menuIndex++) {
    const macros = {};
    Object.keys(keys).forEach((label, macroIndex) => {
      macros[label] = getEmptyMacroObject(keys[label].key);
      const macroNameAddress =
        dataCurrentOffset +
        numberOfOptions * MENU_TITLE_LENGTH +
        menuIndex * Object.keys(keys).length * MACRO_NAME_LENGTH +
        macroIndex * MACRO_NAME_LENGTH;
      const macroContentPointerAddress =
        dataCurrentOffset +
        numberOfOptions * MENU_TITLE_LENGTH +
        numberOfOptions * Object.keys(keys).length * MACRO_NAME_LENGTH +
        menuIndex * Object.keys(keys).length * 2 +
        macroIndex * 2;

      const macroContentAddress = read16BitInteger(
        binaryData,
        macroContentPointerAddress
      );
      const macroContentSize = read16BitInteger(
        binaryData,
        macroContentAddress
      );
      macros[label].name = readBytes(
        binaryData,
        macroNameAddress,
        MACRO_NAME_LENGTH
      );
      macros[label].content = readBytes(
        binaryData,
        macroContentAddress + 2,
        macroContentSize
      );
    });
    const menu = {
      id: uuidv4(),
      name: readBytes(
        binaryData,
        dataCurrentOffset + menuIndex * MENU_TITLE_LENGTH,
        MENU_TITLE_LENGTH
      ),
      macros,
    };
    result.push(menu);
  }

  return result;
};

export default BinaryToJsonTranslator;
