
import React, { useState } from 'react'
import axios from 'axios'
import QuestForm from '../components/QuestForm'

const allowedDomain = "https://jsonplaceholder.typicode.com"

const api = axios.create({
  baseURL: allowedDomain
})

// Domain Whitelisting

api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL)

  if (url.origin !== allowedDomain) {
    throw new Error("Request unallowed domain")
  }

  return config
})

const MyQuests = () => {
  const [quests, setQuests] = useState([])
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  // Get Quests

  const getQuests = async () => {
    try {
      const response = await api.get("/posts")
      setQuests(response.data)
    } catch (error) {
      console.error("Error Fetching quests: ", error)
    }
  }

  // Add Quests

  const addQuests = async () => {
    try {
      const response = await api.post("/posts", {
        title: title,
        body: description,
        userId: 1
      })

      setQuests([...quests, response.data])
      setTitle("")
      setDescription("")
    } catch (error) {
      console.error("Error adding quest: ", error)
    }
  }

  // Update Quests

  const updateQuests = async (id) => {
    try {
      const response = await api.put(`/posts/${id}`, {
        title: title,
        body: description,
        userId: 1
      })

      setQuests(quests.map((q) =>
        q.id === id ? response.data : q
      ))

    } catch (error) {
      console.error("Error updating quest: ", error)
    }
  }

  const addQuest = (quest) => {
    setQuests([...quests, quest])
  }

  return (
    <div className="flex flex-col border-2 border-purple-900 p-4 m-4">

      <h1 className="text-2xl font-bold">My Quests</h1>

      <p className="mt-2">Total Quests: {quests.length}</p>

      <button
        className="m-4 rounded bg-purple-600 p-2 text-white"
        onClick={getQuests}
      >
        Get Quests Details
      </button>

      <QuestForm addQuest={addQuest} />

      <br />

      <input
        className="ml-3 rounded border p-2"
        type="text"
        placeholder="Enter Quest Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="ml-3 mt-2 rounded border p-2"
        type="text"
        placeholder="Enter Quest Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        className="m-4 rounded bg-purple-600 p-3 text-white"
        onClick={addQuests}
      >
        Add Quest
      </button>

      <div className="mt-6">
        {quests.map((q, index) => (
          <div
            key={q.id || index}
            className="mt-3 rounded bg-white p-4 shadow"
          >
            <h2 className="font-bold">{q.title}</h2>
            <p>{q.body || q.description}</p>

            {q.id && (
              <>
                <button
                  className="m-2 rounded bg-red-600 p-2 text-white"
                  onClick={() => {
                    setTitle(q.title)
                    setDescription(q.body || q.description)
                  }}
                >
                  Edit
                </button>

                <button
                  className="m-2 rounded bg-green-600 p-2 text-white"
                  onClick={() => updateQuests(q.id)}
                >
                  Update Quest
                </button>
              </>
            )}
          </div>
        ))}
      </div>

    </div>
  )
}

export default MyQuests
