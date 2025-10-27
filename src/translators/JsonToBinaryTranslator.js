import {keys, MACRO_NAME_LENGTH, MENU_TITLE_LENGTH, specialKeys} from "../constants/hardwareConstants";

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
 * macroOptionName_N_12    16B
 * macroOptionAdr_N_12     2B
 * ......................
 * macroCommands_1_1_size  2B
 * macroCommands_1_1       macroCommands_1_1_size B
 * ....
 ************************************************************/

const estimateFileSize = (menuOptions, tolerance = 0.25) => {
    let fileSize = 0;
    fileSize += 1; // add menu count
    fileSize += menuOptions.length * MENU_TITLE_LENGTH; // add menu titles length
    fileSize += menuOptions.length * Object.keys(keys).length * MACRO_NAME_LENGTH; // add macro titles length
    fileSize += menuOptions.length * Object.keys(keys).length * 2; // add macro addresses length

    fileSize += menuOptions.reduce((result, menuOption) => {
        return result + Object.values(menuOption.macros).reduce((tempResult, macro) => tempResult + macro.content.length + 1, 0)
    }, 0);
    return Math.floor(fileSize * (1 + tolerance));
}

const writeBytes = (target, address, sourceStr, replaceSpecialKeys = false) => {
    const str = replaceSpecialKeys ? 
        Object.keys(specialKeys).reduce(
            (acc, current) => acc.replaceAll(`[${current}]`, String.fromCharCode(specialKeys[current].value)), 
            sourceStr) 
        : sourceStr;
    for (let charIndex = 0; charIndex < str.length; charIndex++) {
        target[address + charIndex] = str.charCodeAt(charIndex);
    }
}

const write16BitInteger = (target, address, number) => {
    const lsb = number & 0xff;
    const msb = (number >> 8) & 0xff;
    target[address] = lsb;
    target[address + 1] = msb;
    return target;
}

const JsonToBinaryTranslator = (menuOptions) => {

    const data = new Uint8Array(estimateFileSize(menuOptions));
    let dataCurrentOffset = 0;

    data[dataCurrentOffset++] = menuOptions.length & (255);

    // add menu titles in the file
    menuOptions.forEach((menuOption) => {
        writeBytes(data, dataCurrentOffset, menuOption.name.substring(0, MENU_TITLE_LENGTH - 1));
        dataCurrentOffset += MENU_TITLE_LENGTH;
    })

    //add macro names for each menu option
    menuOptions.forEach((menuOption) => {
        Object.values(menuOption.macros).forEach((macro) => {
            writeBytes(data, dataCurrentOffset, macro.name.substring(0, MACRO_NAME_LENGTH - 1));
            dataCurrentOffset += MACRO_NAME_LENGTH;
        })
    })

    let macroOffset = menuOptions.reduce((acc, curr) => acc + (Object.keys(curr.macros).length * 2), dataCurrentOffset);

    // add the addresses of each macro
    menuOptions.forEach((menuOption) => {
        Object.values(menuOption.macros).forEach((macro) => {
            const macroContentSize = macro.content.length + 1 + 2; // adding 1 for the ending \0 char and 2 for the content size (2B)
            write16BitInteger(data, dataCurrentOffset, macroOffset);
            dataCurrentOffset += 2;
            macroOffset += macroContentSize;
        });
    })

    // add the macro contents
    menuOptions.forEach((menuOption) => {
        Object.values(menuOption.macros).forEach((macro) => {
            const macroContentSize = macro.content.length + 1; // adding 1 for the ending \0 char
            write16BitInteger(data, dataCurrentOffset, macroContentSize);
            dataCurrentOffset += 2;
            writeBytes(data, dataCurrentOffset, macro.content, true);
            dataCurrentOffset += macroContentSize;
        });
    });

    return window.URL.createObjectURL(new Blob([data], {type: "application/octet-stream"}));
}

export default JsonToBinaryTranslator;