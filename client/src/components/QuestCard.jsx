
import React from 'react'

const QuestCard = ({ title, description, xp, completed, onComplete }) => {
  return (
    <div className="bg-white p-5 rounded-lg shadow">

      <h2 className="text-lg font-bold mb-2">
        {title}
      </h2>

      <p className="text-gray-600 mb-3">
        {description}
      </p>

      <h3 className="text-purple-600 mb-3">
        {xp} XP
      </h3>

      <button
        onClick={onComplete}
        disabled={completed}
        className="bg-purple-600 text-white px-4 py-2 rounded disabled:bg-green-500"
      >
        {completed ? 'Completed' : 'Complete Quest'}
      </button>

    </div>
  )
}

export default QuestCard
