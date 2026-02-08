import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Signup from './pages/SignUp'
import SignIn from './pages/signin'
import Dashboard from './pages/Dashboard'
import SendMoney from './pages/SendMoney'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
function App() {
  return ( 
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/signup" element={<Signup/>} />
      <Route path="/signin" element={<SignIn/>} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/send-money" element={<SendMoney/>} /> 
    </Routes>
    </BrowserRouter>
    </>
  )
} 

export default App
