
import React, { useState } from 'react'
import QuestForm from '../components/QuestForm'

const MyQuests = () => {
  const [quests, setQuests] = useState([])

  const addQuest = (quest) => {
    setQuests([...quests, quest])
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">My Quests</h1>

      <p className="mt-2">Total Quests: {quests.length}</p>

      <QuestForm addQuest={addQuest} />

      <div className="mt-6">
        {quests.map((q, index) => (
          <div key={index} className="mt-3 rounded bg-white p-4 shadow">
            <h2 className="font-bold">{q.title}</h2>
            <p>{q.description}</p>
            <p>Category: {q.category}</p>
            <p>Difficulty: {q.difficulty}</p>
            <p>XP: {q.xp}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyQuests
