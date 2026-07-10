import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes, Route } from "react-router-dom";

import Login from "./Pages/Login";
import Main from "./Pages/Main";
import Detail from "./Pages/Detail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/main" element={<Mains />} />
      <Route path="/detail/:id" element={<Detail />} />
    </Routes>
  );
}

export default App;
