import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Todo from './pages/Todo'

function App() {
  
  return ( 
    <>
      <div data-theme="coffee" className="min-h-screen font-rubik coffee-bg-autumn">
        <Navbar />
        <div className="px-28 py-16">
          <div className="text-center pb-4 animate__animated animate__fadeInUp animate__slow">
            <div className="text-6xl font-titan leading-12">Cookie</div>
            <p className="font-delicious-handrawn text-2xl pl-2">To Do & Notes</p>
          </div>
            <Todo />
        </div>
      </div>
    </>
  )
}

export default App
