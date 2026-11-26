
import React from 'react'

const Sidebar = ({ setPage }) => {
  return (
    <div className="bg-white w-56 min-h-screen p-5 shadow">

      <h2 className="text-lg font-bold mb-5">
        Menu
      </h2>

      <ul className="space-y-4">

        <li>
          <button
            onClick={() => setPage('Dashboard')}
            className="p-3 w-full text-left hover:bg-purple-100 rounded"
          >
            Dashboard
          </button>
        </li>

        <li>
          <button
            onClick={() => setPage('Learning Paths')}
            className="p-3 w-full text-left hover:bg-purple-100 rounded"
          >
            Learning Paths
          </button>
        </li>

        <li>
          <button
            onClick={() => setPage('My Quests')}
            className="p-3 w-full text-left hover:bg-purple-100 rounded"
          >
            My Quests
          </button>
        </li>

        <li>
          <button
            onClick={() => setPage('Achievements')}
            className="p-3 w-full text-left hover:bg-purple-100 rounded"
          >
            Achievements
          </button>
        </li>

        <li>
          <button
            onClick={() => setPage('Leaderboard')}
            className="p-3 w-full text-left hover:bg-purple-100 rounded"
          >
            Leaderboard
          </button>
        </li>

      </ul>

    </div>
  )
}

export default Sidebar
