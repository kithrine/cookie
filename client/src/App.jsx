import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import TodoList from './pages/TodoList'
import { Toaster } from "react-hot-toast"

function App() {
  
  return ( 
    <>
    <Toaster />
      <div data-theme="coffee" className="min-h-screen font-rubik coffee-bg-autumn">
        <Navbar />
        <div className="px-5 py-6 md:px-14 md:py-8 lg:px-36 lg:py-12 xl:px-46">
          <div className="text-center pb-4 animate__animated animate__fadeInUp animate__slow">
            <div className="text-6xl font-titan leading-12">Cookie</div>
            <p className="font-delicious-handrawn text-2xl pl-2">To Do & Notes</p>
          </div>
            <TodoList />
        </div>
      </div>
    </>
  )
}

export default App
