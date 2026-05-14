import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Dashboard from './pages/Dashboard.jsx'
import {
  Outlet,ScrollRestoration
} from "react-router-dom";


function App() {

  return (
    <> 
    <ScrollRestoration />
      <Outlet />
    </> 
  )
}

export default App;
