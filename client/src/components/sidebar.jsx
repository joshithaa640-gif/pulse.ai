
import React from 'react'

const Sidebar = () => {
  return (
    <div className="bg-white w-56 min-h-screen p-5 shadow">

      <h2 className="text-lg font-bold mb-5">
        Menu
      </h2>

      <ul className="space-y-4">

        <li className="bg-purple-600 text-white p-3 rounded cursor-pointer">
          Dashboard
        </li>

        <li className="p-3 hover:bg-gray-100 rounded cursor-pointer">
          Learning Paths
        </li>

        <li className="p-3 hover:bg-gray-100 rounded cursor-pointer">
          My Quests
        </li>

        <li className="p-3 hover:bg-gray-100 rounded cursor-pointer">
          Achievements
        </li>

        <li className="p-3 hover:bg-gray-100 rounded cursor-pointer">
          Leaderboard
        </li>

      </ul>

    </div>
  )
}

export default Sidebar
