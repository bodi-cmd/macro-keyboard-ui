
import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid';
import { keys } from '../constants/hardwareConstants';

export const getEmptyMacroObject = (key) => ({
  key,
  name: "",
  content: ""
})

const initialMacros1 = {};
Object.keys(keys).forEach((label) =>
  initialMacros1[label] = getEmptyMacroObject(keys[label].key)

);

export const menuSlice = createSlice({
  name: 'menuSlice',
  initialState: {
    menuOptions: []
  },
  reducers: {
    setMenuOptions: (state, action) => {
      state.menuOptions = action.payload;
    },
    addMenuOption: (state, action) => {
      const initialMacros = {};
      Object.keys(keys).forEach((label) =>
        initialMacros[label] = getEmptyMacroObject(keys[label].key)
      );
      state.menuOptions.push({
        id: uuidv4(),
        name: action.payload,
        macros: initialMacros
      })
    },
    deleteMenuOptionById: (state, action) => {
      const index = state.menuOptions.findIndex((x) => x.id === action.payload);
      if (index > -1) {
        state.menuOptions.splice(index, 1);
      }
    },
    updateMenuOptionName: (state, action) => {
      const { id, name } = action.payload;
      const index = state.menuOptions.findIndex((x) => x.id === id);
      if (index > -1) {
        state.menuOptions[index].name = name;
      }
    },
    updateMacroOption: (state, action) => {
      const { menuId, key, name, content } = action.payload;
      const menuOption = state.menuOptions.find((x) => x.id === menuId);
      if (menuOption && menuOption.macros[key]) {
        Object.assign(menuOption.macros[key], { name, content });
      }
    },
    clearMacroOption: (state, action) => {
      const { menuId, key } = action.payload;
      const menuOption = state.menuOptions.find((x) => x.id === menuId);
      if (menuOption) {
        menuOption.macros[key] = getEmptyMacroObject(keys[key].key);
      }
    },
  },
})

export const getMenuOptionById = (id) => (state) => state.menuOptions.find(x => x.id === id);

// Action creators are generated for each case reducer function
export const { addMenuOption,setMenuOptions, deleteMenuOptionById, updateMenuOptionName, updateMacroOption, clearMacroOption } = menuSlice.actions

export default menuSlice.reducer