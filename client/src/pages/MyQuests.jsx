
import React from 'react'

const MyQuests = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">My Quests</h1>
      <p className="text-gray-600 mb-6">Complete challenges and earn XP.</p>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-bold">Available Quests</h2>
        <p className="mt-3">JavaScript Basics - 100 XP</p>
        <p className="mt-3">HTML and CSS - 150 XP</p>
        <p className="mt-3">Python Challenge - 200 XP</p>
      </div>
    </div>
  )
}

export default MyQuests
