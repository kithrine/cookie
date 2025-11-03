import { useState, useEffect } from 'react'
import { Routes, Route } from "react-router"
import { Toaster } from "react-hot-toast"
import './App.css'
import Navbar from './components/Navbar'
import HomePage from "./pages/Homepage"
import TodoList from './pages/TodoList'
import NoteList from './pages/NoteList'

function App() {
  
  return ( 
    <>
    <Toaster />
      <div data-theme="coffee" className="min-h-screen font-rubik coffee-bg-autumn">
        <Navbar />
        <Routes>
          <Route path='/' element={<HomePage />}/>
          <Route path='/todo' element={<TodoList />}/>
          <Route path='/notes' element={<NoteList />}/>
        </Routes>
      </div>
    </>
  )
}

export default App
