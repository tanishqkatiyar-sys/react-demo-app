import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Mains from "./pages/Main";
import Detail from "./pages/Detail";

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
