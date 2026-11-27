
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import questSchema from '../lib/questSchema'

const QuestForm = ({ addQuest }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(questSchema)
  })

  const [message, setMessage] = useState("")

  const submit = (data) => {
    addQuest(data)
    setMessage("Quest created successfully!")
    reset()
  }

  return (
    <div className="mt-6 rounded bg-white p-5 shadow">
      <h2 className="mb-4 text-xl font-bold">Create New Quest</h2>

      <form onSubmit={handleSubmit(submit)}>

        <input
          {...register("title")}
          placeholder="Enter Quest Title"
          className="mb-2 w-full rounded border p-2"
        />
        <p className="text-red-500">{errors.title?.message}</p>

        <textarea
          {...register("description")}
          placeholder="Enter Quest Description"
          className="mb-2 w-full rounded border p-2"
        />
        <p className="text-red-500">{errors.description?.message}</p>

        <select
          {...register("category")}
          className="mb-2 w-full rounded border p-2"
        >
          <option value="">Select Category</option>
          <option value="JavaScript">JavaScript</option>
          <option value="Python">Python</option>
          <option value="React">React</option>
        </select>
        <p className="text-red-500">{errors.category?.message}</p>

        <select
          {...register("difficulty")}
          className="mb-2 w-full rounded border p-2"
        >
          <option value="">Select Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <p className="text-red-500">{errors.difficulty?.message}</p>

        <input
          type="number"
          {...register("xp", { valueAsNumber: true })}
          placeholder="Enter XP points"
          className="mb-2 w-full rounded border p-2"
        />
        <p className="text-red-500">{errors.xp?.message}</p>

        <button
          type="submit"
          className="mt-3 rounded bg-purple-600 p-2 text-white"
        >
          Create Quest
        </button>

        <p className="mt-3 text-green-600">{message}</p>
      </form>
    </div>
  )
}

export default QuestForm
