
import React, { useState, useEffect } from 'react'
import QuestCard from '../components/QuestCard'

const Dashboard = () => {

  const [xp, setXp] = useState(Number(localStorage.getItem('questifyXP')) || 1200)

  const [completed, setCompleted] = useState(
    JSON.parse(localStorage.getItem('questifyCompleted') || '[]')
  )

  const quests = [
    {
      id: 1,
      title: 'JavaScript Basics',
      description: 'Learn variables and functions.',
      xp: 100
    },
    {
      id: 2,
      title: 'HTML and CSS',
      description: 'Create your first webpage.',
      xp: 150
    },
    {
      id: 3,
      title: 'Python Challenge',
      description: 'Solve basic Python problems.',
      xp: 200
    }
  ]

  useEffect(() => {
    localStorage.setItem('questifyXP', xp)
    localStorage.setItem('questifyCompleted', JSON.stringify(completed))
  }, [xp, completed])

  const completeQuest = (quest) => {
    if (completed.includes(quest.id)) {
      return
    }

    setXp(xp + quest.xp)
    setCompleted([...completed, quest.id])
  }

  return (
    <div>

      <h1 className="text-2xl font-bold mb-2">
        Dashboard
      </h1>

      <p className="text-gray-600 mb-6">
        Welcome to Questify! Start your learning journey.
      </p>

      {/* Statistics */}

      <div className="grid grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-lg shadow">
          <h2>Total XP</h2>
          <h1 className="text-3xl font-bold text-purple-600">{xp}</h1>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2>Completed Quests</h2>
          <h1 className="text-3xl font-bold text-green-500">{completed.length}</h1>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2>Current Level</h2>
          <h1 className="text-3xl font-bold text-blue-500">{Math.floor(xp / 500)}</h1>
        </div>

      </div>

      {/* Learning Progress */}

      <div className="bg-white p-6 mt-6 rounded-lg shadow">

        <h2 className="text-xl font-bold mb-4">
          My Learning Progress
        </h2>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-purple-600 h-3 rounded-full"
            style={{ width: `${Math.min(completed.length / quests.length * 100, 100)}%` }}
          ></div>
        </div>

        <p className="text-gray-500 mt-2">
          {completed.length} of {quests.length} quests completed
        </p>

      </div>

      {/* Daily Quests */}

      <div className="mt-6">

        <h2 className="text-xl font-bold mb-4">
          Daily Quests ⚔️
        </h2>

        <div className="grid grid-cols-3 gap-5">

          {quests.map((quest) => (
            <QuestCard
              key={quest.id}
              title={quest.title}
              description={quest.description}
              xp={quest.xp}
              completed={completed.includes(quest.id)}
              onComplete={() => completeQuest(quest)}
            />
          ))}

        </div>

      </div>

    </div>
  )
}

export default Dashboard
