import React from 'react'
import style from './App.module.scss'
import keypadImg from './assets/images/keypad3_no_bg.png'
import MenuAccordion from './components/MenuAccordion'
import { ThemeProvider } from '@emotion/react'
import { createTheme } from '@mui/material'
import MenuComponent from './components/MenuComponent'

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: "#ff963b"
    }
  },
});

const App = () => {
  return (
    <ThemeProvider theme={darkTheme}>
    <div className={style.mainContainer}>
      <div className={style.imgContainer}>
        <img src={keypadImg}></img>
      </div>
      <div className={style.content}>
        <MenuComponent></MenuComponent>
      </div>
    </div>
    </ThemeProvider>
  )
}

export default App