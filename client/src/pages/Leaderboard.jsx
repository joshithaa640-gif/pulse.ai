
import React from 'react'

const Leaderboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Leaderboard</h1>
      <p className="text-gray-600 mb-6">See how learners are performing.</p>

      <div className="bg-white p-6 rounded-lg shadow">

        <h2 className="text-xl font-bold mb-4">Top Learners</h2>

        <div className="flex justify-between border-b p-3">
          <p>🥇 Alex</p>
          <p>2500 XP</p>
        </div>

        <div className="flex justify-between border-b p-3">
          <p>🥈 Sam</p>
          <p>2000 XP</p>
        </div>

        <div className="flex justify-between p-3">
          <p>🥉 Jordan</p>
          <p>1500 XP</p>
        </div>

      </div>
    </div>
  )
}

export default Leaderboard
