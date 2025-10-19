import React from 'react'

function Navheader() {
  return (
    <header className="text-center">
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-300 via-green-400 to-pink-500 text-transparent bg-clip-text shadow-lg inline-block" style={{
            filter: 'drop-shadow(0 0 10px rgba(235, 200, 50, 0,7))'}}>TRONDOLO | PREDICT YOUR FACE</h1>
        <p className="text-gray-300">Ramal Wajah berdasarkan foto selfie</p>
    </header>
  )
}

export default Navheader