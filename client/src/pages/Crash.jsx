
import React from 'react'

const Crash = () => {
  throw new Error("This is a test error")

  return (
    <div>
      <h1>Crash Page</h1>
    </div>
  )
}

export default Crash
