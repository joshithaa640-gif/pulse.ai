
import React from 'react'

const LearningPaths = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">
        Learning Paths
      </h1>

      <p className="text-gray-600 mb-6">
        Choose a skill and start learning.
      </p>

      <div className="grid grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold text-lg">JavaScript</h2>
          <p className="text-gray-600 mt-2">
            Learn web development.
          </p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold text-lg">Python</h2>
          <p className="text-gray-600 mt-2">
            Learn Python programming.
          </p>
        </div>

        <div className="bg-white p-5 rounded-lg shadow">
          <h2 className="font-bold text-lg">React</h2>
          <p className="text-gray-600 mt-2">
            Build interactive websites.
          </p>
        </div>

      </div>
    </div>
  )
}

export default LearningPaths
