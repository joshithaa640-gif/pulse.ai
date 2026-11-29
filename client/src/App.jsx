
import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'

import Dashboard from './pages/Dashboard'
import LearningPaths from './pages/LearningPaths'
import MyQuests from './pages/MyQuests'
import Achievements from './pages/Achievements'
import Leaderboard from './pages/Leaderboard'

import ErrorBoundary from './components/ErrorBoundary'
import Crash from './pages/Crash'

import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <div className="flex-1 bg-gray-100 p-6">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/learning-paths" element={<LearningPaths />} />
              <Route path="/my-quests" element={<MyQuests />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/crash" element={<Crash />} />
            </Routes>
          </ErrorBoundary>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App
