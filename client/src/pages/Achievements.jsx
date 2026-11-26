
import React from 'react'

const Achievements = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Achievements</h1>
      <p className="text-gray-600 mb-6">Your badges and rewards.</p>

      <div className="grid grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-2xl">🏆</h2>
          <h3 className="font-bold mt-2">First Quest</h3>
          <p className="text-gray-500">Complete your first quest.</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-2xl">🔥</h2>
          <h3 className="font-bold mt-2">Learning Streak</h3>
          <p className="text-gray-500">Learn for 7 days.</p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="text-2xl">⭐</h2>
          <h3 className="font-bold mt-2">Skill Master</h3>
          <p className="text-gray-500">Complete a learning path.</p>
        </div>

      </div>
    </div>
  )
}

export default Achievements
