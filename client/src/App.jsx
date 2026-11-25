
import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

const App = () => {

  const [xp, setXp] = useState(1200)
  const [completed, setCompleted] = useState(0)

  return (
    <>
      <Navbar />

      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-6 bg-gray-100 min-h-screen">

          <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-600 mb-6">Welcome to Questify! Start your learning journey.</p>

          <div className="grid grid-cols-3 gap-5">
            <div className="bg-white p-5 rounded-lg shadow">
              <h2>Total XP</h2>
              <h1 className="text-3xl font-bold text-purple-600">{xp}</h1>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <h2>Completed Quests</h2>
              <h1 className="text-3xl font-bold text-green-500">{completed}</h1>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <h2>Current Level</h2>
              <h1 className="text-3xl font-bold text-blue-500">{Math.floor(xp / 500)}</h1>
            </div>
          </div>

          <div className="bg-white p-6 mt-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Daily Quests ⚔️</h2>

            <h3 className="font-bold">JavaScript Basics</h3>
            <p className="text-gray-600 mb-3">Learn variables and functions.</p>
            <p className="text-purple-600 mb-3">100 XP</p>

            <button
              onClick={() => {
                setXp(xp + 100)
                setCompleted(completed + 1)
              }}
              className="bg-purple-600 text-white px-4 py-2 rounded"
            >
              Complete Quest
            </button>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
