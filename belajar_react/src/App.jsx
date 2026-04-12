import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function Header({nama}){
  return(
    <>
      <h1>Selamat Datang {nama ? nama : 'Rifki Alkatiri'}</h1>
    </>    
    ); 
}



function App() {
  return(
    <>
      <Header/>
      <Header nama="Sandika Galih"/>
    </>
    )
}

export default App
