
import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="flex flex-col w-48 bg-gray-200 p-5">
      <h2 className="font-bold text-purple-900">Menu</h2>

      <Link to="/" className="mt-3 font-bold text-purple-900">
        Dashboard
      </Link>

      <Link to="/learning-paths" className="mt-3 font-bold text-purple-900">
        Learning Paths
      </Link>

      <Link to="/my-quests" className="mt-3 font-bold text-purple-900">
        My Quests
      </Link>

      <Link to="/achievements" className="mt-3 font-bold text-purple-900">
        Achievements
      </Link>

      <Link to="/leaderboard" className="mt-3 font-bold text-purple-900">
        Leaderboard
      </Link>
    </div>
  )
}

export default Sidebar
