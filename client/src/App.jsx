
import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import LearningPaths from './pages/LearningPaths'
import MyQuests from './pages/MyQuests'
import Achievements from './pages/Achievements'
import Leaderboard from './pages/Leaderboard'
import Footer from './components/Footer'

const App = () => {

  const [page, setPage] = useState('Dashboard')

  return (
    <div>
      <Navbar />

      <div className="flex">
        <Sidebar setPage={setPage} />

        <div className="flex-1 p-6 bg-gray-100 min-h-screen">

          {page === 'Dashboard' && <Dashboard />}
          {page === 'Learning Paths' && <LearningPaths />}
          {page === 'My Quests' && <MyQuests />}
          {page === 'Achievements' && <Achievements />}
          {page === 'Leaderboard' && <Leaderboard />}

        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App
